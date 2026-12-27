import { describe, expect, it } from 'vitest';
import { getGame, isSectionOpen } from '../../../core/games';
import { daysToLaunch } from './launch';

describe('estreno de Revival', () => {
  it('cuenta días enteros sin importar la hora', () => {
    expect(daysToLaunch(new Date(2026, 11, 27, 0, 1))).toBe(53);
    expect(daysToLaunch(new Date(2026, 11, 27, 23, 59))).toBe(53);
    expect(daysToLaunch(new Date(2027, 1, 18, 9))).toBe(0);
    expect(daysToLaunch(new Date(2027, 1, 19))).toBe(-1);
  });

  it('cierra solo las secciones en preparación', () => {
    const p4r = getGame('p4r')!;
    const game = { ...p4r, tools: p4r.tools.map((t) => ({ ...t, ready: t.path === 'calculadora' })) };
    expect(['calculadora', 'vinculos', 'perfil', undefined].map((s) => isSectionOpen(game, s))).toEqual([true, false, true, true]);
    for (const id of ['p5r', 'p3r', 'p4g']) expect(getGame(id)!.tools.every((t) => isSectionOpen(getGame(id)!, t.path))).toBe(true);
  });
});
