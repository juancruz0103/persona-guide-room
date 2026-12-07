import { useState } from 'react';
import { SpoilerCover } from '../../p5r/components/SpoilerCover';
import { linkImage, linkThumb } from '../data/linkImages';
import type { ArcanaId } from '../types';
import styles from './LinkPortrait.module.css';
import { L } from '../../../i18n';

/** Vínculos que suben solos con la historia y cuyo personaje es spoiler. */
const SPOILER_LINKS: ArcanaId[] = ['judgement'];

/**
 * Ilustración oficial del vínculo.
 * - Loco: arranca con el primer collage de S.E.E.S.; un botón en la esquina muestra el
 *   collage completo (spoiler: aparecen miembros que se suman más adelante).
 * - Juicio: tapado con spoiler.
 */
export function LinkPortrait({
  arcana,
  alt,
  className,
  compact,
  eager,
}: {
  arcana: ArcanaId;
  alt: string;
  className?: string;
  compact?: boolean;
  /** Las primeras de la lista se ven sin bajar: se piden enseguida */
  eager?: boolean;
}) {
  const [full, setFull] = useState(false);
  const src = arcana === 'fool' ? linkImage('fool', full ? 6 : 1) : linkImage(arcana);
  if (!src) return null;
  // En la lista (compact) se usa la miniatura cuando alcanza; la grande queda para pantallas densas y la ficha.
  const thumb = compact ? linkThumb(arcana) : undefined;
  const img = (
    <div className={`${styles.box} ${className ?? ''}`}>
      <img
        src={thumb ?? src}
        srcSet={thumb ? `${thumb} 400w, ${src} 800w` : undefined}
        sizes={thumb ? '(max-width: 600px) 50vw, 200px' : undefined}
        alt={alt}
        className={styles.img}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
      />
      {arcana === 'fool' && !compact && (
        <button type="button" className={styles.corner} onClick={() => setFull((f) => !f)} aria-pressed={full}>
          {full ? L('Ver primera versión', 'Show first version') : L('Ver completa · spoiler', 'Show full · spoiler')}
        </button>
      )}
    </div>
  );
  return SPOILER_LINKS.includes(arcana) ? (
    <SpoilerCover active className={className} label={L('Spoiler · tocá para ver', 'Spoiler · tap to see')}>
      {img}
    </SpoilerCover>
  ) : (
    img
  );
}
