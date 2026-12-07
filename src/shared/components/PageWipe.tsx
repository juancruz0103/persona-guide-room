import { useEffect, useState } from 'react';

/** Pide el barrido diagonal (S8). Solo lo usa el menú principal del header. */
export const requestWipe = () => window.dispatchEvent(new Event('pgr:wipe'));

/**
 * Barrido diagonal del color del juego al cambiar de sección principal.
 * Vive fuera de la carga de páginas: arranca con el clic, tapa mientras baja la página nueva
 * y no se repite cuando el contenido termina de cargar.
 */
export function PageWipe() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const on = () => setN((v) => v + 1);
    window.addEventListener('pgr:wipe', on);
    return () => window.removeEventListener('pgr:wipe', on);
  }, []);
  if (!n) return null;
  return <div key={n} className="page-wipe" aria-hidden="true" onAnimationEnd={() => setN(0)} />;
}
