/**
 * Retratos oficiales de los personajes de cada vínculo (camp/bustup y bustup del juego, ver scripts/p4g-extract).
 * Si un vínculo no tiene retrato, se muestra la Persona que se desbloquea al máximo.
 */
const IMAGES = import.meta.glob('../../p4g/assets/links/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
/** Imágenes propias de Revival: reemplazan a las de Golden con el mismo nombre. */
const OWN = import.meta.glob('../assets/links/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;

const find = (set: Record<string, string>, id: string) => Object.entries(set).find(([p]) => p.endsWith(`/${id}.webp`))?.[1];
export const linkImage = (id: string): string | undefined => find(OWN, id) ?? find(IMAGES, id);

/** Ilustraciones de cuerpo entero con fondo (no recortes): se muestran llenando el marco. */
export const isFullArt = (id: string) => id === 'judgement';
