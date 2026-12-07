import { useEffect, useRef, useState } from 'react';

/**
 * true cuando el elemento entra en pantalla (una sola vez). Lo usan las animaciones de «aparecer al llegar».
 * Sin IntersectionObserver (navegadores viejos) devuelve true enseguida: el contenido nunca queda oculto.
 */
export function useInView<T extends Element>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (typeof IntersectionObserver === 'undefined') return setSeen(true);
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        setSeen(true);
        io.disconnect();
      }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [seen, threshold]);
  return [ref, seen] as const;
}
