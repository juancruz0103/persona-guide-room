import { personaImage as royalImage, personaCardFocus as royalFocus, personaThumb as royalThumb } from '../../p5r/services/images';

/** Fotos propias de Strikers (sacadas del juego por Juan); si no hay, se usa la de Royal. */
const files = import.meta.glob('../assets/personas/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const OWN = Object.fromEntries(Object.entries(files).map(([p, url]) => [p.split('/').pop()!.replace('.webp', ''), url]));

export const personaImage = (id: string, view: 'profile' | 'side' = 'side'): string | undefined =>
  OWN[`${id}-${view === 'profile' ? 'de' : 'iz'}`] ?? royalImage(id, view);

const thumbFiles = import.meta.glob('../assets/personas/sm/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const THUMBS = Object.fromEntries(Object.entries(thumbFiles).map(([p, url]) => [p.split('/').pop()!.replace('.webp', ''), url]));

/** Miniatura para tarjetas: la propia si hay foto propia; si no, la de Royal. */
export const personaThumb = (id: string): string | undefined => (OWN[`${id}-iz`] ? THUMBS[`${id}-iz`] : royalThumb(id));

export const personaCardFocus = (id: string): string => royalFocus(id);
