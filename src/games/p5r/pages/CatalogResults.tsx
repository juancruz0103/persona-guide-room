import { useMemo } from 'react';
import { PersonaCard } from '../components/PersonaCard';
import { filterPersonas, getCatalogPersonas, type CatalogFilters, type SortKey } from '../services/personas';
import styles from './Catalog.module.css';
import { L } from '../../../i18n';

/** Lista del catálogo. Va aparte porque es la que necesita todos los datos: la página se dibuja sin esperarla. */
export default function CatalogResults({ f, set }: { f: CatalogFilters; set: <K extends keyof CatalogFilters>(k: K, v: CatalogFilters[K]) => void }) {
  const list = useMemo(() => filterPersonas(getCatalogPersonas(), f), [f]);
  return (
    <section className={styles.results} aria-live="polite">
      <div className={styles.toolbar}>
        <span>
          {L('Mostrando', 'Showing')} <strong>{list.length}</strong> Personas
        </span>
        <label className={styles.sort}>
          {L('Ordenar por', 'Sort by')}
          <select value={f.sort} onChange={(e) => set('sort', e.target.value as SortKey)} className={styles.input}>
            <option value="level-asc">{L('Nivel (menor a mayor)', 'Level (low to high)')}</option>
            <option value="level-desc">{L('Nivel (mayor a menor)', 'Level (high to low)')}</option>
            <option value="name-asc">{L('Nombre (A–Z)', 'Name (A–Z)')}</option>
          </select>
        </label>
      </div>

      {list.length ? (
        <div className={styles.grid}>
          {list.map((p) => (
            <PersonaCard key={p.id} persona={p} />
          ))}
        </div>
      ) : (
        <p className="pending">
          {f.partyOnly && !f.partyInitial && !f.partyEvolved && !f.partyThird
            ? L(
                'Marcá al menos una forma (iniciales, evolucionadas o tercer semestre) para ver Personas de compañeros.',
                'Select at least one form (initial, evolved or third semester) to see party Personas.',
              )
            : L('No hay Personas con esos filtros.', 'No Personas match those filters.')}
        </p>
      )}
    </section>
  );
}
