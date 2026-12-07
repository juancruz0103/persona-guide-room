import { Link } from 'react-router-dom';
import { SectionTitle } from '../../../shared/components/SectionTitle';
import { p5Game } from '../config';
import { NoSpanishNote } from '../components/NoSpanishNote';
import { HOME_STATS } from '../../../core/homeStats';
import styles from '../../p5r/pages/Home.module.css';
import { L } from '../../../i18n';
import { Letters } from '../../../shared/components/Letters';

export default function Home() {
  return (
    <>
      <section className={`${styles.hero} hero-band`}>
        <div className={`halftone ${styles.dots}`} aria-hidden="true" />
        <div className={styles.slab} aria-hidden="true" />
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroText}>
            <span className={styles.kicker}>{L('Guía interactiva · Persona 5', 'Interactive guide · Persona 5')}</span>
            <h1 className={`${styles.title} hero-title`}>
              <span className="hero-line hero-plain" style={{ ['--ln' as string]: 0 }}><Letters text={L('El original.', 'The original.')} /></span><br /><span className="hero-line hero-plain" style={{ ['--ln' as string]: 1 }}><Letters text={L('Fusioná.', 'Fuse.')} /></span><br /><span className="hero-line" style={{ ['--ln' as string]: 2 }}><Letters text={L('Robá corazones.', 'Steal hearts.')} /></span>
            </h1>
            <p className={styles.lead}>
              {L('La calculadora de Persona 5 original: solo las Personas, niveles y fusiones de ese juego, sin lo que se agregó en Royal.', "The original Persona 5's calculator: only that game's Personas, levels and fusions, without what Royal added.")}
            </p>
            <div className={`${styles.ctas} hero-ctas`}>
              <Link to="calculadora" className="btn btn--dark">{L('Abrir calculadora →', 'Open calculator →')}</Link>
              <Link to="confidentes" className="btn btn--light">{L('Ver confidentes', 'See confidants')}</Link>
            </div>
          </div>
          <ul className={styles.stats} aria-label={L('El proyecto en números', 'The project in numbers')}>
            <li className={`${styles.stat} hero-stat`} style={{ ['--b' as string]: 'var(--c-accent)', ['--n' as string]: 'var(--c-accent)' }}>
              <strong>{HOME_STATS.p5.personas}</strong><span>{L('Personas en el compendio', 'Personas in the compendium')}</span>
            </li>
            <li className={`${styles.stat} hero-stat`} style={{ ['--b' as string]: 'var(--c-text)', ['--n' as string]: 'var(--c-text)' }}>
              <strong>21</strong><span>{L('Arcanas', 'Arcana')}</span>
            </li>
            <li className={`${styles.stat} hero-stat`} style={{ ['--b' as string]: 'var(--c-primary)', ['--n' as string]: 'var(--c-primary-light)' }}>
              <strong>{HOME_STATS.p5.special}</strong><span>{L('Fusiones especiales', 'Special fusions')}</span>
            </li>
          </ul>
        </div>
      </section>
      <NoSpanishNote />
      <section className={`container ${styles.tools}`}>
        <SectionTitle>{L('Herramientas', 'Tools')}</SectionTitle>
        <div className={styles.toolGrid}>
          {p5Game.tools.map((t, i) => (
            <Link key={t.id} to={t.path} className={`${styles.tool} ${[styles.toolLight, styles.toolRed, styles.toolGold][i % 3]} home-tool`}>
              <span className={styles.toolNum}>{String(i + 1).padStart(2, '0')}</span>
              <span className={styles.toolTitle}>{t.title}</span>
              <span className={styles.toolDesc}>{t.description}</span>
              <span className={styles.toolCta}>{L('Entrar →', 'Enter →')}</span>
            </Link>
          ))}
        </div>
        <p style={{ color: 'var(--c-text-muted)' }}>{L(`También tiene la ficha de las ${HOME_STATS.p5.party} Personas de los Ladrones Fantasma.`, `It also has the profile of the Phantom Thieves' ${HOME_STATS.p5.party} Personas.`)}</p>
      </section>
    </>
  );
}
