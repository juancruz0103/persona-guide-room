import { Suspense, lazy } from 'react';
import { useSessionState } from '../../../shared/hooks/useSessionState';
import { CalcHeader } from '../components/CalcHeader';
import { ARCANAS } from '../data/arcana';
import type { ArcanaId } from '../types';
import { DEFAULT_FILTERS, type CatalogFilters } from '../services/catalogFilters';
import styles from '../../p5r/pages/Catalog.module.css';
import { L } from '../../../i18n';

const CatalogResults = lazy(() => import('./CatalogResults'));

export default function Catalog() {
  const [f, setF] = useSessionState<CatalogFilters>('p5s.catalog.filters', DEFAULT_FILTERS);
  const set = <K extends keyof CatalogFilters>(k: K, v: CatalogFilters[K]) => setF((p) => ({ ...p, [k]: v }));
  const toggleArcana = (id: ArcanaId) => set('arcanas', f.arcanas.includes(id) ? f.arcanas.filter((a) => a !== id) : [...f.arcanas, id]);
  const clamp = (v: string) => Math.min(99, Math.max(1, Number(v) || 1));
  const KINDS = [
    ['all', L('Todas', 'All')], ['normal', L('Solo Personas', 'Personas only')],
    ['party', L('Solo compañeros', 'Party only')],
  ] as const;

  return (
    <>
      <CalcHeader />
      <div className={`container ${styles.layout}`}>
        <aside className={styles.filters} aria-label={L('Filtros', 'Filters')}>
          <div className={styles.group}>
            <label htmlFor="q" className="label label-accent">{L('Buscar por nombre', 'Search by name')}</label>
            <input id="q" type="search" placeholder={L('Ej: Arsène o Pixie', 'E.g.: Arsene or Pixie')} value={f.query}
              onChange={(e) => set('query', e.target.value)} className={styles.input} />
          </div>
          <fieldset className={styles.group}>
            <legend className="label label-accent">Arcana</legend>
            <div className={styles.chips}>
              {ARCANAS.map((a) => (
                <button key={a.id} type="button" aria-pressed={f.arcanas.includes(a.id)} onClick={() => toggleArcana(a.id)}
                  className={`${styles.chip} ${f.arcanas.includes(a.id) ? styles.chipOn : ''}`}>{a.name}</button>
              ))}
            </div>
            {f.arcanas.length > 0 && (
              <button type="button" className={styles.clear} onClick={() => set('arcanas', [])}>{L('Quitar filtro de Arcana', 'Clear Arcana filter')}</button>
            )}
          </fieldset>
          <fieldset className={styles.group}>
            <legend className="label label-accent">{L('Nivel', 'Level')}</legend>
            <div className={styles.levels}>
              <label htmlFor="lmin">{L('de', 'from')}</label>
              <input id="lmin" type="number" min={1} max={99} value={f.minLevel} onChange={(e) => set('minLevel', clamp(e.target.value))} className={styles.input} />
              <label htmlFor="lmax">{L('a', 'to')}</label>
              <input id="lmax" type="number" min={1} max={99} value={f.maxLevel} onChange={(e) => set('maxLevel', clamp(e.target.value))} className={styles.input} />
            </div>
          </fieldset>
          <fieldset className={`${styles.group} ${styles.options}`}>
            <legend className="label label-accent">{L('Mostrar', 'Show')}</legend>
            {KINDS.map(([v, label]) => (
              <label key={v} className={styles.check}>
                <input type="radio" name="kind" checked={f.kind === v} onChange={() => set('kind', v)} />
                {label}
              </label>
            ))}
            <label className={styles.check}>
              <input type="checkbox" checked={!!f.evolved} onChange={(e) => set('evolved', e.target.checked)} />
              {L('Mostrar evoluciones · contiene spoilers', 'Show evolutions · contains spoilers')}
            </label>
          </fieldset>
        </aside>
        <Suspense
          fallback={
            <section className={styles.results} aria-busy="true">
              <div className={styles.toolbar}>
                <span>{L('Cargando Personas…', 'Loading Personas…')}</span>
              </div>
              <div style={{ minHeight: '100vh' }} />
            </section>
          }
        >
          <CatalogResults f={f} set={set} />
        </Suspense>
      </div>
    </>
  );
}
