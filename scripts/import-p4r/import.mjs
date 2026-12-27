#!/usr/bin/env node
/**
 * Importa los datos de Persona 4 Revival desde aqiu384/megaten-fusion-tool
 * (Unlicense, dominio público) y les pone los nombres oficiales en español e
 * inglés sacados del juego (src/games/p4r/data/generated/game-text.json).
 *
 * Uso:
 *   git clone --depth 1 https://github.com/aqiu384/megaten-fusion-tool /tmp/aqiu
 *   node scripts/import-p4r/import.mjs /tmp/aqiu/src/app/<carpeta-de-p4r>/data $(git -C /tmp/aqiu rev-parse HEAD) --probar
 *
 * Con --probar solo muestra el resultado; sin eso, escribe los archivos.
 * Si encuentra datos que no entiende, avisa y no escribe nada.
 * Este script lee únicamente archivos JSON: no ejecuta código de la fuente.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { convertSource } from './convert.mjs';

const args = process.argv.slice(2);
const dryRun = args.includes('--probar');
const [srcDir, sourceCommit] = args.filter((a) => a !== '--probar');
if (!srcDir) {
  console.error('Falta la carpeta de datos. Ej: node import.mjs /tmp/aqiu/src/app/p4/data');
  process.exit(1);
}
const here = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(here, '../../src/games/p4r/data/generated');
const has = (f) => existsSync(join(srcDir, f));
const read = (f) => JSON.parse(readFileSync(join(srcDir, f), 'utf8'));
const game = JSON.parse(readFileSync(join(outDir, 'game-text.json'), 'utf8'));

const { format, personas, skills, fusion, warnings, errors } = convertSource(read, has, game);

const counts = {
  personas: personas.filter((p) => !p.party).length,
  party: personas.filter((p) => p.party).length,
  special: personas.filter((p) => p.flags.special).length,
  skills: Object.keys(skills).length,
};
console.log(`Formato: ${format} · Personas: ${personas.length} · Skills: ${counts.skills} · Avisos: ${warnings.length} · Errores: ${errors.length}`);
warnings.slice(0, 40).forEach((w) => console.log(' -', w));
if (errors.length) {
  console.error('\nNo se escribió nada. Hay que resolver esto primero:');
  errors.slice(0, 40).forEach((e) => console.error(' x', e));
  process.exit(1);
}
if (dryRun) {
  console.log('Prueba: no se escribió nada.');
  process.exit(0);
}

const write = (file, data) => writeFileSync(join(outDir, file), JSON.stringify(data, null, 1) + '\n');
write('personas.json', personas);
write('skills.json', skills);
write('fusion.json', fusion);
write('meta.json', {
  source: 'https://github.com/aqiu384/megaten-fusion-tool',
  license: 'Unlicense (dominio público)',
  officialNames: 'Persona 4 Revival (texto del juego en español e inglés)',
  sourceCommit: sourceCommit ?? null,
  importedAt: new Date().toISOString().slice(0, 10),
  counts,
  warnings,
});
