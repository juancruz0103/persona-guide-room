import { describe, expect, it } from 'vitest';
import { convertSource } from './convert.mjs';

// Datos inventados y mínimos, en los dos formatos de la fuente.
const game = {
  personas: [{ id: 1, en: 'Pixie', es: 'Pixie' }, { id: 2, en: 'Angel', es: 'Ángel' }, { id: 3, en: 'Berith', es: 'Berith' }],
  skills: [{ id: 1, en: 'Agi', es: 'Agi' }, { id: 2, en: 'Dia', es: 'Dia ES' }],
  skillCards: ['Agi'],
  arcana: [{ en: 'Magician', es: 'Mago' }, { en: 'Justice', es: 'Justicia' }, { en: 'Hanged Man', es: 'Colgado' }],
};
const persona = (race, lvl, resists = '-w-----s') => ({ race, lvl, resists, inherits: 'fire', skills: { Agi: 0.1 }, stats: [1, 2, 3, 4, 5] });
const base = {
  'demon-data.json': { Pixie: persona('Magician', 2), Angel: persona('Justice', 4), Berith: persona('Hanged', 9) },
  'party-data.json': {},
  'skill-data.json': { 2: { a: ['Agi', 'fir', '1 foe'], b: [1, 1004, 40], c: ['-', '-', 'Sword 2'] } },
  'fusion-chart.json': { races: ['Magician', 'Justice', 'Hanged'], table: [['-'], ['Hang', '-'], ['Justice', 'Magician', '-']] },
  'special-recipes.json': {},
  'demon-unlocks.json': [{ category: 'Downloadable Content', conditions: { Berith: 'Set 1' } }],
  'comp-config.json': { inheritElems: ['phy', 'fir', 'ice'], inheritTypes: { fire: '110' } },
};
const run = (files) => convertSource((f) => files[f], (f) => f in files, game);
const golden = () => {
  const { 'comp-config.json': _, ...rest } = base;
  const files = { ...rest, 'inheritance-types.json': { elems: ['phy', 'fir', 'ice'], inherits: ['fire'], ratios: [[10, 20, 0]] } };
  for (const f of ['demon-data', 'party-data', 'skill-data', 'fusion-chart', 'demon-unlocks']) files[`golden-${f}.json`] = base[`${f}.json`];
  return files;
};

describe('importador de P4 Revival', () => {
  it('da lo mismo en los dos formatos', () => {
    const a = run(base), b = run(golden());
    expect([a.format, b.format]).toEqual(['simple', 'golden']);
    expect([a.errors, b.errors]).toEqual([[], []]);
    expect(a.personas).toEqual(b.personas);
    expect(a.fusion).toEqual(b.fusion);
  });

  it('no le pone a una habilidad el nombre de otra si los números no coinciden', () => {
    expect(run(base).skills.Agi.nameEs).toBe('Agi');
  });

  it('marca las Personas DLC y entiende "Hang" como Colgado', () => {
    const r = run(base);
    expect(r.personas.find((p) => p.name === 'Berith').flags.dlc).toBe(true);
    expect(r.fusion.chart.magician.justice).toBe('hanged');
  });

  it('frena si aparece algo que no entiende', () => {
    const bad = { ...base, 'demon-data.json': { ...base['demon-data.json'], Pixie: persona('Magician', 2, '?-------') }, 'party-data.json': { Nueva: {} } };
    expect(run(bad).errors).toHaveLength(2);
    expect(run({ ...base, 'comp-config.json': { ...base['comp-config.json'], resistElems: ['sla', 'str'] } }).errors[0]).toContain('afinidades');
  });
});
