import { useEffect, useRef } from 'react';
import { Navigate, Outlet, useLocation, useParams } from 'react-router-dom';
import { getGame } from '../core/games';
import { Header } from '../shared/components/Header';
import { Footer } from '../shared/components/Footer';
import { L } from '../i18n';

/**
 * Layout de cada juego: aplica su tema (data-game) y muestra header y footer.
 * Si el juego no existe o todavía no está disponible, vuelve a P5R.
 */
export function GameLayout() {
  const { gameId } = useParams();
  const game = getGame(gameId);
  // S8: al cambiar de sección cruza un barrido en diagonal del color del juego.
  // No en la primera carga ni dentro de la misma sección (por ejemplo, entre pestañas de la calculadora),
  // para no tapar las animaciones propias de cada pestaña.
  const { pathname } = useLocation();
  const section = pathname.split('/').slice(0, 3).join('/');
  const firstSection = useRef(section);
  const wipe = section !== firstSection.current;

  useEffect(() => {
    if (game) document.documentElement.dataset.game = game.id;
  }, [game]);

  if (!game || !game.available) return <Navigate to="/p5r" replace />;

  return (
    <>
      <a href="#contenido" className="sr-only">{L('Saltar al contenido', 'Skip to content')}</a>
      <Header game={game} />
      <main id="contenido">
        <Outlet />
      </main>
      <Footer />
      {wipe && <div key={section} className="page-wipe" aria-hidden="true" />}
    </>
  );
}
