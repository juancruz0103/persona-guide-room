import { Link, useLocation } from 'react-router-dom';
import styles from '../../p5r/components/CalculatorHeader.module.css';
import { L } from '../../../i18n';

const TABS = () => [
  { id: 'catalog', label: L('Catálogo', 'Catalog'), to: '/p5s/calculadora' },
  { id: 'reverse', label: L('¿Cómo la consigo?', 'How do I get it?'), to: '/p5s/calculadora/fusionar' },
];

export function CalcHeader() {
  const { pathname } = useLocation();
  const active = pathname.endsWith('/fusionar') ? 'reverse' : 'catalog';
  return (
    <section className={styles.band}>
      <div className={`container ${styles.inner}`}>
        <h1 className={styles.title}>{L('Calculadora de Personas', 'Persona Calculator')}</h1>
        <nav className={`${styles.tabs} calc-tabs`} aria-label={L('Secciones de la calculadora', 'Calculator sections')}>
          {TABS().map((t) => (
            <Link key={t.id} to={t.to} aria-current={active === t.id ? 'page' : undefined}
              className={`btn ${active === t.id ? 'btn--dark is-active' : 'btn--light'} ${styles.tab} calc-tab`}>{t.label}</Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
