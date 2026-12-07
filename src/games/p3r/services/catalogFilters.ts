/** Filtros del catálogo: módulo liviano (sin datos), para que la página se dibuje antes de que lleguen las Personas. */
import type { ArcanaId } from '../types';

export interface CatalogFilters {
  query: string;
  arcanas: ArcanaId[];
  minLevel: number;
  maxLevel: number;
  includeDlc: boolean;
  party: 'all' | 'only' | 'none';
  /** Mostrar las evoluciones de los compañeros (spoiler) */
  evolved: boolean;
  /** Solo Personas que dan objeto de corazón */
  heartOnly?: boolean;
  sort: 'level-asc' | 'level-desc' | 'name-asc' | 'arcana';
}
export const DEFAULT_FILTERS: CatalogFilters = {
  query: '',
  arcanas: [],
  minLevel: 1,
  maxLevel: 99,
  includeDlc: true,
  party: 'all',
  evolved: false,
  sort: 'arcana',
};
