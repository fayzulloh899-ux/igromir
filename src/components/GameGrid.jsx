import OyinCard from "./OyinCard";

export default function GameGrid({
  games,
  title,
  favorites = [],
  onToggleFav,
  onDelete,
  onEdit,
}) {
  return (
    <section className="games-section">
      {title && <h2>{title}</h2>}
      <div className="games-grid">
        {games.map((game) => (
          <OyinCard
            key={game.id}
            game={game}
            isFav={favorites.includes(game.id)}
            onToggleFav={onToggleFav}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </div>
    </section>
  );
}
