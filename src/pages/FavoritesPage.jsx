import GameGrid from "../components/GameGrid";

export default function FavoritesPage({ games, t, favorites, onToggleFav }) {
  const favGames = games.filter((g) => favorites.includes(g.id));

  return (
    <main className="page-container">
      <h1>{t.favorites.title}</h1>
      {favGames.length === 0 ? (
        <p className="muted-text">{t.favorites.empty}</p>
      ) : (
        <GameGrid
          games={favGames}
          favorites={favorites}
          onToggleFav={onToggleFav}
        />
      )}
    </main>
  );
}
