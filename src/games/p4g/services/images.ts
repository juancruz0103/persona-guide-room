/**
 * Ilustraciones oficiales de las Personas, sacadas de los archivos del juego
 * (camp/persona/pst_XXX.tmx, ver scripts/p4g-extract). Hay una por Persona:
 * en el catálogo se muestra tal cual y en la ficha se espeja con CSS.
 */
const files = import.meta.glob('../assets/personas/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const PERSONAS = Object.fromEntries(Object.entries(files).map(([p, url]) => [p.split('/').pop()!.replace('.webp', ''), url]));
const thumbFiles = import.meta.glob('../assets/personas/sm/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const THUMBS = Object.fromEntries(Object.entries(thumbFiles).map(([p, url]) => [p.split('/').pop()!.replace('.webp', ''), url]));

/** Miniatura para tarjetas. */
export const personaThumb = (id: string): string | undefined => THUMBS[id];

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const personaImage = (id: string, _view?: string): string | undefined => PERSONAS[id];
/** Encuadre de la ilustración en recortes (las de Golden se muestran enteras: arriba al centro). */
export const personaCardFocus = (_id?: string): string => '50% 15%';
