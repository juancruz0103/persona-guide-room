import { Suspense, useEffect } from 'react';
import { Navigate, Outlet, useLocation, useParams } from 'react-router-dom';
import { getGame, isSectionOpen } from '../core/games';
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
  const section = useLocation().pathname.split('/')[2];
  useEffect(() => {
    if (game) document.documentElement.dataset.game = game.id;
  }, [game]);

  if (!game || !game.available) return <Navigate to="/p5r" replace />;
  if (!isSectionOpen(game, section)) return <Navigate to={`/${game.id}`} replace />;

  return (
    <>
      <a href="#contenido" className="sr-only">{L('Saltar al contenido', 'Skip to content')}</a>
      <Header game={game} />
      <main id="contenido">
        {/* La carga de cada página queda dentro del layout: el header y el footer no desaparecen mientras baja. */}
        <Suspense fallback={<div className="container" style={{ padding: '64px 0', minHeight: '100vh' }}>{L('Cargando…', 'Loading…')}</div>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
