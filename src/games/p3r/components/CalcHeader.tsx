import { useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from '../../p5r/components/CalculatorHeader.module.css';
import { L } from '../../../i18n';
import { useAigisMode } from '../services/aigisMode';

const TABS = () => [
  { id: 'catalog', label: L('Catálogo', 'Catalog'), to: '/p3r/calculadora' },
  { id: 'fuse', label: L('Fusionar', 'Fuse'), to: '/p3r/calculadora/fusionar' },
  { id: 'reverse', label: L('¿Cómo la consigo?', 'How do I get it?'), to: '/p3r/calculadora/fusionar?modo=inversa' },
  { id: 'special', label: L('Especiales', 'Special'), to: '/p3r/calculadora/especiales' },
  { id: 'hearts', label: L('Objetos de corazón', 'Heart items'), to: '/p3r/calculadora/corazones' },
];

// M4: el fondo de la pestaña activa se desliza desde la pestaña anterior a la nueva.
// La posición anterior se guarda fuera del componente porque cada pestaña es otra página.
type Box = { left: number; top: number; width: number; height: number };
let lastBox: Box | null = null;

export function CalcHeader() {
  const { pathname, search } = useLocation();
  const active = pathname.endsWith('/corazones')
    ? 'hearts'
    : pathname.endsWith('/especiales')
    ? 'special'
    : pathname.endsWith('/fusionar')
      ? new URLSearchParams(search).get('modo') === 'inversa' ? 'reverse' : 'fuse'
      : 'catalog';
  const [aigis, setAigis] = useAigisMode();
  const navRef = useRef<HTMLElement>(null);
  const [box, setBox] = useState<(Box & { moving: boolean }) | null>(null);
  useLayoutEffect(() => {
    const el = navRef.current?.querySelector<HTMLElement>('.is-active');
    if (!el) return;
    const next = { left: el.offsetLeft, top: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight };
    const from = lastBox;
    lastBox = next;
    if (!from) return setBox({ ...next, moving: false });
    setBox({ ...from, moving: false });
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setBox({ ...next, moving: true })));
    return () => cancelAnimationFrame(id);
  }, [active]);
  return (
    <>
    <section className={styles.band}>
      <div className={`container ${styles.inner}`}>
        <h1 className={styles.title}>{L('Calculadora de Personas', 'Persona Calculator')}</h1>
        <nav ref={navRef} className={`${styles.tabs} calc-tabs ${box ? 'has-slider' : ''}`} aria-label={L('Secciones de la calculadora', 'Calculator sections')}>
          {box && (
            <span
              aria-hidden="true"
              className={`tab-slider ${box.moving ? 'is-moving' : ''}`}
              style={{ left: box.left, top: box.top, width: box.width, height: box.height }}
            />
          )}
          {TABS().map((t) => (
            <Link key={t.id} to={t.to} aria-current={active === t.id ? 'page' : undefined}
              className={`btn ${active === t.id ? 'btn--dark is-active' : 'btn--light'} ${styles.tab} calc-tab`}>
              {t.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
    {aigis && (
      <div className={styles.aigis} role="status">
        <div className="container">
          <span>
            <strong>{L('Modo Episodio Aigis activo', 'Episode Aigis mode on')}</strong>
            {' · '}
            {L('No hay vínculos: las Personas con requisitos se liberan al avanzar en la historia.', 'No Social Links: Personas with requirements unlock as you progress through the story.')}
          </span>
          <button type="button" onClick={() => setAigis(false)}>{L('Desactivar', 'Turn off')}</button>
        </div>
      </div>
    )}
    </>
  );
}
