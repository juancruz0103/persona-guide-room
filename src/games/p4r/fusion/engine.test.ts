import { describe, expect, it } from 'vitest';
import { getFusionEngine, P4R_PERSONAS } from '.';
import { FusionEngine, type FusionData } from './engine';
import fusionJson from '../data/generated/fusion.json';
import meta from '../data/generated/meta.json';

const engine = getFusionEngine();
const byName = (n: string) => P4R_PERSONAS.find((p) => p.name === n)!;

describe('P4R fusion engine', () => {
  it('tiene todas las Personas que contó el importador, sin ids repetidos', () => {
    expect(P4R_PERSONAS.filter((p) => !p.party)).toHaveLength(meta.counts.personas);
    expect(P4R_PERSONAS.filter((p) => p.party)).toHaveLength(meta.counts.party);
    expect(meta.counts.personas).toBeGreaterThan(150);
    expect(new Set(P4R_PERSONAS.map((p) => p.id)).size).toBe(P4R_PERSONAS.length);
  });

  it('puede dejar afuera las Personas DLC', () => {
    const list = P4R_PERSONAS.map((p) => (p.name === 'Pixie' ? { ...p, flags: { ...p.flags, dlc: true } } : p));
    const has = (includeDlc?: boolean) => new FusionEngine(list, fusionJson as unknown as FusionData, { includeDlc }).ingredients().some((p) => p.name === 'Pixie');
    expect([has(), has(true), has(false)]).toEqual([true, true, false]);
  });

  it('usa los nombres oficiales del juego', () => {
    expect(byName('Pyro Jack').nameEs).toBe('Piro Jack');
    expect(byName('Hell Biker').nameEs).toBe('Ángel del infierno');
  });

  it('resuelve fusiones especiales de dos Personas', () => {
    const r = engine.fuse(byName('Rangda'), byName('Barong'));
    expect(r?.result.name).toBe('Shiva');
    expect(r?.kind).toBe('special');
  });

  it('no da como resultado Personas especiales ni de compañeros', () => {
    const list = engine.ingredients();
    for (let i = 0; i < list.length; i += 7)
      for (let j = i + 1; j < list.length; j += 5) {
        const r = engine.fuse(list[i], list[j]);
        if (r && r.kind !== 'special') {
          expect(r.result.flags.special).toBe(false);
          expect(r.result.party).toBeUndefined();
        }
      }
  });

  it('toda Persona normal se puede conseguir por fusión', () => {
    const normal = engine.ingredients().filter((p) => !p.flags.special && p.level > 1);
    const missing = normal.filter((p) => engine.recipesFor(p).length === 0).map((p) => p.name);
    expect(missing).toEqual([]);
  });
});
