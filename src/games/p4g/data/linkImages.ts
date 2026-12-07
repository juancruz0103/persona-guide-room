/**
 * Retratos oficiales de los personajes de cada vínculo (camp/bustup y bustup del juego, ver scripts/p4g-extract).
 * Si un vínculo no tiene retrato, se muestra la Persona que se desbloquea al máximo.
 */
const IMAGES = import.meta.glob('../assets/links/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;

export const linkImage = (id: string): string | undefined =>
  Object.entries(IMAGES).find(([p]) => p.endsWith(`/${id}.webp`))?.[1];

/** Ilustraciones de cuerpo entero con fondo (no recortes): se muestran llenando el marco. */
export const isFullArt = (id: string) => id === 'judgement';
