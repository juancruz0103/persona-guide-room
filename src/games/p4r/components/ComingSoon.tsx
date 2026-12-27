import { Link } from 'react-router-dom';
import { SectionTitle } from '../../../shared/components/SectionTitle';
import home from '../../p5r/pages/Home.module.css';
import { p4rGame } from '../config';
import { daysToLaunch } from '../services/launch';
import styles from './ComingSoon.module.css';
import { L } from '../../../i18n';

const TEXTS: Record<string, [string, string]> = {
  calculadora: ['Fusiones, búsqueda inversa y fichas. Es la primera que se abre.', 'Fusions, reverse search and profiles. The first one to open.'],
  vinculos: ['Dónde encontrar a cada uno y qué responder, rango por rango.', 'Where to find each one and what to answer, rank by rank.'],
  clases: ['Preguntas de los profesores y exámenes, con el texto oficial.', 'Teacher questions and exams, with the official text.'],
  builds: ['Rutas de fusión paso a paso armadas por la comunidad.', 'Step-by-step fusion routes made by the community.'],
};

/**
 * Portada de Revival mientras haya secciones en preparación.
 * Usa las mismas clases de animación que la portada completa (hero-band = barras de colores del televisor).
 */
export function ComingSoon() {
  const days = daysToLaunch();
  const pending = p4rGame.tools.filter((t) => !t.ready).length;
  return (
    <>
      <section className={`${home.hero} hero-band`}>
        <div className={`halftone ${home.dots}`} aria-hidden="true" />
        <div className={home.slab} aria-hidden="true" />
        <div className={`container ${home.heroInner}`}>
          <div className={home.heroText}>
            <span className={home.kicker}>Persona 4 Revival</span>
            <h1 className={`${home.title} hero-title`}>
              <span className="hero-line hero-plain" style={{ ['--ln' as string]: 0 }}>{L('Muy', 'Coming')}</span><br /><span className="hero-line hero-plain" style={{ ['--ln' as string]: 1 }}>{L('pronto', 'soon')}</span>
            </h1>
            <p className={home.lead}>
              {days >= 0
                ? L('El juego sale el 18 de febrero de 2027.', 'The game launches on February 18, 2027.')
                : L('El juego salió el 18 de febrero de 2027.', 'The game launched on February 18, 2027.')}{' '}
              {L('Cada sección se abre cuando sus datos estén comprobados en Revival.', 'Each section opens once its data has been checked in Revival.')}
            </p>
            <div className={`${home.ctas} hero-ctas`}>
              <Link to="/p4g" className="btn btn--dark">{L('Ver la guía de P4 Golden →', 'See the P4 Golden guide →')}</Link>
            </div>
          </div>
          <ul className={home.stats} aria-label={L('Estado de la guía', 'Guide status')}>
            {days >= 0 && (
              <li className={`${home.stat} hero-stat`} style={{ ['--b' as string]: 'var(--c-accent)', ['--n' as string]: 'var(--c-accent)' }}>
                <strong>{days || L('Hoy', 'Today')}</strong>
                <span>{days === 0 ? L('es el estreno', 'is launch day') : days === 1 ? L('día para el estreno', 'day until launch') : L('días para el estreno', 'days until launch')}</span>
              </li>
            )}
            <li className={`${home.stat} hero-stat`} style={{ ['--b' as string]: 'var(--c-text)', ['--n' as string]: 'var(--c-text)' }}>
              <strong>{pending}</strong>
              <span>{pending === 1 ? L('sección en camino', 'section on the way') : L('secciones en camino', 'sections on the way')}</span>
            </li>
          </ul>
        </div>
      </section>
      <section className={`container ${home.tools}`}>
        <SectionTitle>{L('Qué va a tener', 'What it will have')}</SectionTitle>
        <div className={styles.grid}>
          {p4rGame.tools.map((t) => {
            const content = (
              <>
                <span className={`tag ${styles.state}`}>{t.ready ? L('Disponible', 'Available') : L('En preparación', 'In progress')}</span>
                <h3 className={styles.title}>{t.title}</h3>
                <p className={styles.text}>{L(...TEXTS[t.path])}</p>
                {t.ready && <span className={home.toolCta}>{L('Entrar →', 'Enter →')}</span>}
              </>
            );
            return t.ready ? (
              <Link key={t.id} to={t.path} className={`${styles.card} ${styles.open} home-tool`}>{content}</Link>
            ) : (
              <article key={t.id} className={styles.card}>{content}</article>
            );
          })}
        </div>
      </section>
    </>
  );
}
