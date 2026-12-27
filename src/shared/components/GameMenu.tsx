import { Link } from 'react-router-dom';
import { GAMES } from '../../core/games';
import type { GameId } from '../../core/types';
import { t } from '../../i18n/es';
import styles from './GameMenu.module.css';

interface Props {
  id: string;
  current: GameId;
  onClose: () => void;
}

/** Panel del menú hamburguesa para cambiar de juego. */
export function GameMenu({ id, current, onClose }: Props) {
  return (
    <div id={id} className={styles.panel}>
      <span className="label label-accent">{t().gameMenu.title}</span>
      <ul className={styles.list}>
        {GAMES.map((g, i) => {
          const isCurrent = g.id === current;
          const content = (
            <>
              <span className={styles.name}>
                <span className={styles.swatch} style={{ background: g.swatch }} aria-hidden="true" />
                {g.name}
              </span>
              {isCurrent && <span className={`tag ${styles.tagCurrent}`}>{t().gameMenu.current}</span>}
              {g.soon && !isCurrent && <span className={`tag tag--outline ${styles.tagSoon}`}>{t().gameMenu.verySoon}</span>}
              {!g.available && <span className="tag tag--outline">{t().gameMenu.soon}</span>}
            </>
          );
          return (
            // S4: cada juego entra un poco después del anterior y su color se usa al pasar el cursor
            <li key={g.id} style={{ ['--i' as string]: i, ['--sw' as string]: g.swatch }}>
              {g.available ? (
                <Link
                  to={`/${g.id}`}
                  className={`${styles.item} ${isCurrent ? styles.current : g.soon ? styles.soon : ''}`}
                  aria-current={isCurrent ? 'true' : undefined}
                  onClick={onClose}
                >
                  {content}
                </Link>
              ) : (
                <span className={`${styles.item} ${styles.disabled}`} aria-disabled="true">
                  {content}
                </span>
              )}
            </li>
          );
        })}
      </ul>
      <p className={styles.note}>{t().gameMenu.note}</p>
    </div>
  );
}
