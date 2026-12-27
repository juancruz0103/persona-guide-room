/**
 * Imágenes de las Personas de Revival. Las capturas propias van en ../assets/personas con el id de la Persona
 * (izanagi.webp); mientras falten, se usa la ilustración de Golden con el mismo nombre.
 * Las miniaturas (sm/) se generan con scripts/make-thumbs.py.
 */
type Files = Record<string, string>;
const byId = (files: Files): Files => Object.fromEntries(Object.entries(files).map(([p, url]) => [p.split('/').pop()!.replace('.webp', ''), url]));

const OWN = byId(import.meta.glob('../assets/personas/*.webp', { eager: true, query: '?url', import: 'default' }) as Files);
const OWN_THUMBS = byId(import.meta.glob('../assets/personas/sm/*.webp', { eager: true, query: '?url', import: 'default' }) as Files);
const GOLDEN = byId(import.meta.glob('../../p4g/assets/personas/*.webp', { eager: true, query: '?url', import: 'default' }) as Files);
const GOLDEN_THUMBS = byId(import.meta.glob('../../p4g/assets/personas/sm/*.webp', { eager: true, query: '?url', import: 'default' }) as Files);

/** Elige imagen y miniatura del mismo juego: una captura de Revival nunca se mezcla con la miniatura de Golden. */
export function pickImage(id: string, own: Files, ownThumbs: Files, golden: Files, goldenThumbs: Files): { src?: string; thumb?: string } {
  return own[id] ? { src: own[id], thumb: ownThumbs[id] } : { src: golden[id], thumb: goldenThumbs[id] };
}
const pick = (id: string) => pickImage(id, OWN, OWN_THUMBS, GOLDEN, GOLDEN_THUMBS);

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const personaImage = (id: string, _view?: string): string | undefined => pick(id).src;
/** Miniatura para tarjetas. */
export const personaThumb = (id: string): string | undefined => pick(id).thumb;
/** Encuadre de la ilustración en recortes (las de Revival se muestran enteras: arriba al centro). */
export const personaCardFocus = (_id?: string): string => '50% 15%';
