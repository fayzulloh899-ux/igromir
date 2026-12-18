import { Link } from "react-router-dom";
import { Heart, Star, CalendarClock, Trash2, Pencil } from "lucide-react";

export default function OyinCard({
  game,
  isFav,
  onToggleFav,
  onDelete,
  onEdit,
}) {
  return (
    <article className="oyin-card">
      <button
        className={`fav-btn ${isFav ? "active" : ""}`}
        onClick={() => onToggleFav(game.id)}
        title="В избранное"
      >
        <Heart size={18} fill={isFav ? "currentColor" : "none"} />
      </button>

      <Link to={`/game/${game.id}`} className="oyin-card-link">
        <div className="oyin-emoji">{game.emoji}</div>
        <div className="oyin-info">
          <span className="oyin-genre">{game.genre}</span>
          <h3 className="oyin-title">{game.title}</h3>
          <div className="oyin-rating">
            <Star size={15} className="star-icon" /> {game.rating} / 10
          </div>
          {game.lastUpdated && (
            <div className="oyin-updated">
              <CalendarClock size={13} /> {game.lastUpdated}
            </div>
          )}
        </div>
      </Link>

      {(onDelete || onEdit) && (
        <div className="card-actions">
          {onEdit && (
            <button className="action-btn" onClick={() => onEdit(game)}>
              <Pencil size={14} /> Изменить
            </button>
          )}
          {onDelete && (
            <button
              className="action-btn danger"
              onClick={() => onDelete(game.id)}
            >
              <Trash2 size={14} /> Удалить
            </button>
          )}
        </div>
      )}
    </article>
  );
}
