/**
 * Vista previa de secciones que todavía no se publican (por ahora, Persona 4 Revival).
 *
 * En la web publicada, Revival muestra la página «Muy pronto». Las secciones en preparación solo se ven
 * - mientras se desarrolla (npm run dev), o
 * - en un navegador donde se activó a mano, abriendo la web con `?preview=p4r`
 *   (se recuerda en ese navegador; `?preview=off` lo apaga).
 *
 * Para abrir una sección ya comprobada: sumarla a P4R_READY en src/games/p4r/config.ts.
 * Cuando estén todas abiertas, borrar este archivo.
 */
const KEY = 'pgr.preview';

function readFlag(): boolean {
  try {
    const q = new URLSearchParams(window.location.search).get('preview');
    if (q === 'p4r') localStorage.setItem(KEY, 'p4r');
    if (q === 'off') localStorage.removeItem(KEY);
    return localStorage.getItem(KEY) === 'p4r';
  } catch {
    return false;
  }
}

export const PREVIEW_P4R: boolean = import.meta.env.DEV || (typeof window !== 'undefined' && readFlag());
