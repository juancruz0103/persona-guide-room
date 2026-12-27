/**
 * Tipos compartidos entre juegos.
 * Cada juego puede extenderlos, pero no debe asumir que las mecánicas
 * de otro juego son iguales (ver docs/ETAPA-1-informe.md).
 */

/** Identificador de juego. Se usa en rutas (/p5r/...) y en el tema (data-game). */
export type GameId = 'p5r' | 'p3r' | 'p4g' | 'p4r' | 'p5' | 'p5s' | 'p5t';

export interface GameTool {
  id: string;
  /** Ruta relativa al juego, ej: "calculadora" → /p5r/calculadora */
  path: string;
  title: string;
  description: string;
  /** false = todavía en preparación: no sale en el menú y su ruta vuelve a la portada del juego */
  ready?: boolean;
}

export interface GameInfo {
  id: GameId;
  name: string;
  shortName: string;
  available: boolean;
  /** Color principal, se muestra en el menú de juegos */
  swatch: string;
  tools: GameTool[];
  /** Le falta abrir alguna sección: el menú de juegos muestra «Muy pronto» */
  soon?: boolean;
}
