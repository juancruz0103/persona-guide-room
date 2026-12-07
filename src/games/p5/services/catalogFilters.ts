/** Filtros del catálogo: módulo liviano (sin datos), para que la página se dibuje antes de que lleguen las Personas. */
import type { ArcanaId } from '../../p5r/types';

export type SortKey = 'level-asc' | 'level-desc' | 'name-asc';

export interface CatalogFilters {
  query: string;
  arcanas: ArcanaId[];
  minLevel: number;
  maxLevel: number;
  includeDlc: boolean;
  includeTreasure: boolean;
  /** Personas de compañeros, por forma */
  partyInitial: boolean;
  partyEvolved: boolean;
  partyThird: boolean;
  /** Mostrar solo las Personas de compañeros (respeta los tres filtros de forma) */
  partyOnly?: boolean;
  sort: SortKey;
}

export const DEFAULT_FILTERS: CatalogFilters = {
  query: '',
  arcanas: [],
  minLevel: 1,
  maxLevel: 99,
  includeDlc: true,
  includeTreasure: true,
  partyInitial: true,
  // Evolucionadas y tercer semestre son spoiler: se activan desde "Más filtros"
  partyEvolved: false,
  partyThird: false,
  partyOnly: false,
  sort: 'level-asc',
};
