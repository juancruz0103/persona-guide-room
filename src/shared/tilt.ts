import type { PointerEvent } from 'react';

/**
 * R10: inclinación 3D que sigue al cursor (cartas de tarot de los confidentes).
 * Solo con mouse o lápiz: en pantallas táctiles no se inclina para no molestar al desplazarse.
 * Respeta «reducir movimiento».
 */
const still = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export const tiltHandlers = {
  onPointerMove(e: PointerEvent<HTMLElement>) {
    if (e.pointerType === 'touch' || still()) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--tx', `${(x * 16).toFixed(2)}deg`);
    el.style.setProperty('--ty', `${(-y * 16).toFixed(2)}deg`);
    el.style.setProperty('--sx', `${((x + 0.5) * 100).toFixed(0)}%`);
  },
  onPointerLeave(e: PointerEvent<HTMLElement>) {
    const el = e.currentTarget;
    el.style.removeProperty('--tx');
    el.style.removeProperty('--ty');
    el.style.removeProperty('--sx');
  },
};
