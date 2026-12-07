import { Link, useLocation } from 'react-router-dom';
import styles from './CalculatorHeader.module.css';
import { L } from '../../../i18n';

const TABS = () =>
  [
    { id: 'catalog', label: L('Catálogo', 'Catalog'), to: '/p5r/calculadora' },
    { id: 'fuse', label: L('Fusionar', 'Fuse'), to: '/p5r/calculadora/fusionar' },
    { id: 'reverse', label: L('¿Cómo la consigo?', 'How do I get it?'), to: '/p5r/calculadora/fusionar?modo=inversa' },
    { id: 'cards', label: 'Skill cards', to: '/p5r/calculadora/skill-cards' },
  ] as const;

/** Banda roja con el título de la calculadora y sus pestañas. */
export function CalculatorHeader() {
  const { pathname, search } = useLocation();
  const active = pathname.endsWith('/skill-cards')
    ? 'cards'
    : pathname.endsWith('/fusionar')
      ? new URLSearchParams(search).get('modo') === 'inversa' ? 'reverse' : 'fuse'
      : 'catalog';

  return (
    <section className={styles.band}>
      <div className={`container ${styles.inner}`}>
        <h1 className={styles.title}>{L('Calculadora de Personas', 'Persona Calculator')}</h1>
        <nav className={`${styles.tabs} calc-tabs`} aria-label={L('Secciones de la calculadora', 'Calculator sections')}>
          {TABS().map((t) => (
            <Link
              key={t.id}
              to={t.to}
              aria-current={active === t.id ? 'page' : undefined}
              className={`btn ${active === t.id ? 'btn--dark is-active' : 'btn--light'} ${styles.tab} calc-tab`}
            >
              {t.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
