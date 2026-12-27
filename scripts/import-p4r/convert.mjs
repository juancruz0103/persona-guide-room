/**
 * Convierte los datos de aqiu384/megaten-fusion-tool al formato de la web (Persona 4 Revival).
 * No lee ni escribe archivos: recibe cómo leerlos, así se puede probar con datos inventados.
 *
 * Entiende los dos formatos que usa la fuente, porque no se sabe cuál va a usar para Revival:
 * - 'golden': archivos golden-* encima de los del P4 original.
 * - 'simple': un solo juego de archivos, como P3 Reload.
 *
 * @param {(file: string) => any} read  lee un JSON de la fuente
 * @param {(file: string) => boolean} has  dice si el archivo existe
 * @param {any} game  textos oficiales (game-text.json)
 */
export function convertSource(read, has, game) {
  const warnings = [];
  const errors = [];

  // Formato 'golden': archivos golden-* encima de los de P4. Formato 'simple': un solo juego (como P3 Reload).
  const format = has('golden-demon-data.json') ? 'golden' : 'simple';
  const pick = (f) => (format === 'golden' ? read(`golden-${f}`) : read(f));
  const demons = format === 'golden' ? { ...read('demon-data.json'), ...pick('demon-data.json') } : read('demon-data.json');
  const party = pick('party-data.json');
  const rawSkills = format === 'golden' ? { ...read('skill-data.json'), ...pick('skill-data.json') } : read('skill-data.json');
  const chart = pick('fusion-chart.json');
  const special = read('special-recipes.json');
  const unlocks = pick('demon-unlocks.json');
  const config = has('comp-config.json') ? read('comp-config.json') : {};

  /* ---------- Nombres oficiales del juego ---------- */
  const norm = (s) => s.toLowerCase().replace(/[^a-z]/g, '');
  const gamePersona = new Map();
  for (const p of game.personas) if (!gamePersona.has(norm(p.en))) gamePersona.set(norm(p.en), p);
  // La fuente y el juego escriben distinto algunos nombres.
  const PERSONA_ALIAS = {
    Andras: 'Andra', 'Hitokoto-Nushi': 'Hitokotonusi', 'Kushinada-Hime': 'Kushinada', Lakshmi: 'Laksmi',
    Okuninushi: 'Oukuninushi', Seiryu: 'Seiryuu', 'Yomotsu-Ikusa': 'Ikusa',
  };
  const officialPersona = (name) => gamePersona.get(norm(PERSONA_ALIAS[name] ?? name)) ?? null;
  const gameSkillById = new Map(game.skills.map((s) => [s.id, s]));
  const gameSkillByName = new Map();
  for (const s of game.skills) if (!gameSkillByName.has(norm(s.en))) gameSkillByName.set(norm(s.en), s);
  /**
   * El número de habilidad solo sirve si la fuente usa los mismos que el juego (pasa con Golden).
   * Si no, un número repetido le pondría a una habilidad el nombre de otra: se busca por nombre.
   */
  function officialSkill(id, name) {
    const byId = gameSkillById.get(+id);
    if (byId && (format === 'golden' || norm(byId.en) === norm(name))) return byId;
    return gameSkillByName.get(norm(name)) ?? null;
  }
  const cardNames = new Set(game.skillCards);

  /* ---------- Mapeos ---------- */
  const RESIST_ELEMS = ['phy', 'fir', 'ice', 'ele', 'win', 'lig', 'dar', 'alm'];
  const srcResists = config.resistElems ?? RESIST_ELEMS;
  if (srcResists.join() !== RESIST_ELEMS.join())
    errors.push(`Las afinidades de la fuente no son las 8 de Revival: ${srcResists.join(' ')}`);
  const RESIST_CODE = {
    w: 'weak', z: 'weak', Z: 'weak', '-': 'neutral', _: 'neutral', u: 'neutral', v: 'neutral', V: 'neutral',
    s: 'resist', S: 'resist', t: 'resist', T: 'resist', n: 'null', N: 'null', r: 'repel', d: 'drain',
  };
  const TARGET = {
    '1 foe': 'one', 'All foes': 'all', '1 ally': 'ally', 'All allies': 'party', Party: 'party', 'Rand allies': 'party', Universal: 'everyone', '-': 'self',
  };
  const AILMENTS = ['Panic', 'Poison', 'Fear', 'Rage', 'Dizzy', 'Exhaustion', 'Enervation', 'Mute', 'Confusion'];
  const PARTY = {
    Jiraiya: { owner: 'yosuke', forms: ['Susano-o', 'Takehaya Susano-o'] },
    Tomoe: { owner: 'chie', forms: ['Suzuka Gongen', 'Haraedo-no-Okami'] },
    'Konohana Sakuya': { owner: 'yukiko', forms: ['Amaterasu', 'Sumeo-Okami'] },
    'Take-Mikazuchi': { owner: 'kanji', forms: ['Rokuten Maoh', 'Takeji Zaiten'] },
    Himiko: { owner: 'rise', forms: ['Kanzeon', 'Kouzeon'] },
    'Kintoki-Douji': { owner: 'teddie', forms: ['Kamui', 'Kamui-Moshiri'] },
    'Sukuna-Hikona': { owner: 'naoto', forms: ['Yamato-Takeru', 'Yamato-Sumeragi'] },
  };

  const slug = (n) => n.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const arcanaId = (race) => {
    const id = race.replace(/ P$/, '').toLowerCase();
    return id === 'hang' ? 'hanged' : id; // la fuente lo escribe de las dos formas
  };

  /* ---------- Skills ---------- */
  const skills = {};
  // Las que usa alguna Persona se conservan siempre, aunque no se encuentre su nombre oficial.
  const used = new Set([...Object.values(demons), ...Object.values(party)].flatMap((d) => Object.keys(d.skills ?? {})));
  for (const [id, row] of Object.entries(rawSkills)) {
    const [name, elem, target] = row.a;
    const [rank, cost, power] = row.b;
    if (!used.has(name) && (/ [B-Z]$/.test(name) || (rank === 0 && !officialSkill(id, name)))) continue; // variantes de enemigos
    const g = officialSkill(id, name);
    const ailment = AILMENTS.find((a) => (row.c[0] ?? '').includes(a)) ?? null;
    skills[name] = {
      id: +id,
      name,
      nameEn: g?.en ?? name,
      nameEs: g?.es ?? null,
      element: elem === 'spe' ? 'sup' : elem,
      target: TARGET[target] ?? null,
      ailment: ailment ? ailment.toLowerCase() : null,
      cost: !cost ? null : cost < 1000 ? { type: 'hp', value: cost } : cost < 2000 ? { type: 'sp', value: cost - 1000 } : null,
      power: power || null,
      rank: rank || null,
      unique: rank > 89,
      card: cardNames.has(g?.en ?? name),
      cafe: null,
    };
    if (!g) warnings.push(`Skill sin nombre del juego: ${name} (${id})`);
  }

  /* ---------- Cafetería Chagall ----------
   * Si la Persona equipada tiene una habilidad marcada con carta y vas a la
   * Cafetería Chagall, te dan esa skill card. Cada Persona da una. */
  const cafeCard = {};
  for (const row of Object.values(rawSkills)) {
    const persona = row.c?.[2];
    // En otros juegos esta columna guarda otra cosa: solo vale si es el nombre de una Persona.
    if (persona && demons[persona]) {
      cafeCard[persona] = row.a[0];
      if (skills[row.a[0]]) skills[row.a[0]].cafe = persona;
    }
  }

  /* ---------- Desbloqueos ---------- */
  const unlockOf = {};
  for (const cat of unlocks) {
    for (const [p, cond] of Object.entries(cat.conditions)) {
      const m = cond.match(/^(\w+) Rank 10$/);
      unlockOf[p] = cat.category === 'Downloadable Content'
        ? { type: 'dlc', pack: cond }
        : m ? { type: 'link', arcana: arcanaId(m[1]) } : { type: 'story', detail: cond };
    }
  }

  /* ---------- Personas ---------- */
  function convert(name, d, resists, extra = {}) {
    const resistances = {};
    RESIST_ELEMS.forEach((el, i) => {
      if (!RESIST_CODE[resists[i]]) errors.push(`Afinidad desconocida en ${name}: "${resists[i]}" (${el})`);
      resistances[el] = RESIST_CODE[resists[i]] ?? 'neutral';
    });
    const sk = Object.entries(d.skills).map(([skill, lv]) => ({
      skill,
      level: lv < 1 ? null : lv >= 1000 ? null : lv,
      ...(lv >= 1000 ? { note: 'special' } : {}),
    }));
    for (const s of sk) if (!skills[s.skill]) warnings.push(`Skill desconocida en ${name}: ${s.skill}`);
    const [st, ma, en, ag, lu] = d.stats;
    const g = officialPersona(name);
    if (!g) warnings.push(`Persona sin nombre del juego: ${name}`);
    const unlock = unlockOf[name] ?? null;
    return {
      id: slug(name),
      gameId: g?.id ?? null,
      name,
      nameEn: g?.en ?? name,
      nameEs: g?.es ?? null,
      arcana: arcanaId(d.race),
      level: d.lvl,
      flags: { special: !!special[name], ...(unlock?.type === 'dlc' ? { dlc: true } : {}) },
      specialRecipe: special[name] ?? null,
      unlock,
      resistances,
      stats: { st, ma, en, ag, lu },
      skills: sk,
      inheritance: d.inherits ?? null,
      cafeCard: cafeCard[name] ?? null,
      ...extra,
    };
  }
  const STAGES = ['initial', 'evolved', 'ultimate'];
  const partyList = Object.entries(party).flatMap(([n, d]) => {
    const info = PARTY[n];
    if (!info) {
      errors.push(`Persona de compañero desconocida: ${n}. Agregarla en PARTY.`);
      return [];
    }
    const names = [n, ...info.forms];
    const resists = [d.resists, d.sesists, d.sfsists];
    const stages = [];
    names.forEach((name, i) => {
      if (!resists[i]) return void warnings.push(`${n}: la fuente no trae la forma ${name}`);
      stages.push(convert(name, d, resists[i], { party: { owner: info.owner, stage: STAGES[i] } }));
    });
    stages.forEach((p, i) => {
      if (stages[i - 1]) p.party.baseId = stages[i - 1].id;
      if (stages[i + 1]) p.party.evolvedId = stages[i + 1].id;
    });
    return stages;
  });
  const personas = [...Object.entries(demons).map(([n, d]) => convert(n, d, d.resists)), ...partyList].sort((a, b) =>
    a.name.localeCompare(b.name),
  );

  /* ---------- Fusión ---------- */
  const arcanaOrder = chart.races.map(arcanaId);
  const table = {};
  chart.races.forEach((ra, i) => {
    chart.table[i].forEach((res, j) => {
      if (res === '-' || i === j) return;
      const a = arcanaId(ra), b = arcanaId(chart.races[j]), r = arcanaId(res);
      (table[a] ??= {})[b] = r;
      (table[b] ??= {})[a] = r;
    });
  });
  // Tipos de herencia: qué elementos puede heredar (ratio > 0). Las pasivas siempre.
  const ELEM = { phy: 'phy', fir: 'fir', ice: 'ice', ele: 'ele', win: 'win', lig: 'lig', dar: 'dar', alm: 'alm', ail: 'ail', rec: 'rec', sup: 'sup', spe: 'sup' };
  // Golden trae los tipos en inheritance-types.json; P3 Reload, como máscaras de 0 y 1 en comp-config.json.
  let inheritTypes = {};
  const withPassives = (elems) => [...new Set([...elems.map((e) => ELEM[e] ?? e), 'pas'])];
  if (has('inheritance-types.json')) {
    const inherit = read('inheritance-types.json');
    inheritTypes = Object.fromEntries(
      inherit.inherits.map((type, i) => [type, withPassives(inherit.elems.filter((_, j) => inherit.ratios[i][j] > 0))]),
    );
  } else if (config.inheritTypes && config.inheritElems) {
    inheritTypes = Object.fromEntries(
      Object.entries(config.inheritTypes).map(([type, mask]) => [type, withPassives(config.inheritElems.filter((_, i) => mask[i] === '1'))]),
    );
  } else warnings.push('La fuente no trae tipos de herencia');

  /* ---------- Arcanas ---------- */
  const arcanaNames = {};
  for (const a of game.arcana) {
    const id = a.en.toLowerCase().replace(' man', '');
    if (arcanaOrder.includes(id) || id === 'world') arcanaNames[id] = { en: a.en, es: a.es };
  }

  /* ---------- Controles: si algo de esto falla no se escribe nada ---------- */
  const ids = new Map();
  for (const p of personas) {
    if (ids.has(p.id)) errors.push(`Dos Personas con el mismo id: ${ids.get(p.id)} y ${p.name}`);
    ids.set(p.id, p.name);
    if (!arcanaNames[p.arcana]) errors.push(`Arcana desconocida en ${p.name}: ${p.arcana}`);
    if (p.inheritance && !inheritTypes[p.inheritance]) warnings.push(`Tipo de herencia desconocido en ${p.name}: ${p.inheritance}`);
  }
  for (const [name, list] of Object.entries(special))
    for (const n of [name, ...list]) if (!demons[n]) errors.push(`Fusión especial de ${name}: no existe ${n}`);
  for (const row of Object.values(table))
    for (const r of Object.values(row)) if (!arcanaNames[r]) errors.push(`La tabla de fusión da una Arcana desconocida: ${r}`);

  return { format, personas, skills, fusion: { arcanaOrder, arcanaNames, chart: table, specialRecipes: special, inheritTypes }, warnings: [...new Set(warnings)], errors: [...new Set(errors)] };
}
