/** Día del estreno, en la fecha local de quien mira la web (18/2/2027). */
const LAUNCH = Date.UTC(2027, 1, 18);

/** Días que faltan para el estreno: 0 es el mismo día y negativo, ya salió. */
export function daysToLaunch(now = new Date()): number {
  return Math.round((LAUNCH - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 86_400_000);
}
