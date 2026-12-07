import { SpoilerCover } from '../../p5r/components/SpoilerCover';
import { isFullArt, linkImage } from '../data/linkImages';
import type { LinkMeta } from '../data/links';
import styles from './LinkPortrait.module.css';
import { L } from '../../../i18n';

/**
 * Imagen del vínculo: el retrato oficial del personaje.
 * Juicio va tapado con spoiler.
 */
export function LinkPortrait({ link, className, eager }: { link: LinkMeta; className?: string; eager?: boolean }) {
  // Todos los vínculos tienen retrato propio; sin él, el marco queda vacío (no se trae la tabla de Personas solo para esto).
  const own = linkImage(link.id);
  const src = own;
  const box = (
    <div className={`${styles.box} p4g-art ${className ?? ''}`}>
      {src && <img src={src} alt="" className={own ? (isFullArt(link.id) ? styles.full : styles.char) : styles.img} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" />}
    </div>
  );
  return link.spoiler ? (
    <SpoilerCover active className={className} label={L('Spoiler · tocá para ver', 'Spoiler · tap to see')}>{box}</SpoilerCover>
  ) : (
    box
  );
}
