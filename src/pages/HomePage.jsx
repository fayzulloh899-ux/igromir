import Hero from "../components/Hero";
import GameGrid from "../components/GameGrid";

export default function HomePage({
  games,
  t,
  favorites,
  onToggleFav,
  recentGames,
}) {
  return (
    <main>
      <Hero t={t} />
      <GameGrid
        games={games.slice(0, 8)}
        title={t.home.gridTitle}
        favorites={favorites}
        onToggleFav={onToggleFav}
      />
      {recentGames.length > 0 && (
        <GameGrid
          games={recentGames}
          title={t.home.recentTitle}
          favorites={favorites}
          onToggleFav={onToggleFav}
        />
      )}
    </main>
  );
}
