import type { ReactNode } from 'react';
import styles from './GameTag.module.css';

/** Suma el nombre del juego al costado (Mi perfil mezcla builds de todos). Sin `tag` no cambia nada. */
export function GameTag({ tag, children }: { tag?: string; children: ReactNode }) {
  if (!tag) return <>{children}</>;
  return (
    <span className={styles.row}>
      {children}
      <span className={`tag ${styles.tag}`}>{tag}</span>
    </span>
  );
}
