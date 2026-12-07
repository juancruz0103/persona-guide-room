/**
 * Texto partido en letras para las animaciones letra por letra (O1, T1).
 * Las letras van agrupadas por palabra para que una palabra nunca se corte entre renglones.
 * Los lectores de pantalla leen el texto entero; las letras sueltas quedan ocultas para ellos.
 */
export function Letters({ text }: { text: string }) {
  let i = 0;
  const words = text.split(' ');
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="letters">
        {words.map((w, wi) => (
          <span key={wi}>
            <span className="word">
              {[...w].map((c) => (
                <span key={i} className="letter" style={{ ['--li' as string]: i++ }}>
                  {c}
                </span>
              ))}
            </span>
            {wi < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </span>
    </>
  );
}
