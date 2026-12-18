import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, CalendarClock, MessageSquare } from "lucide-react";
import GameGrid from "../components/GameGrid";

export default function GameDetailPage({
  games,
  t,
  favorites,
  onToggleFav,
  onViewGame,
  reviews,
  onAddReview,
}) {
  const { id } = useParams();
  const game = games.find((item) => item.id === Number(id));
  const [author, setAuthor] = useState("");
  const [comment, setComment] = useState("");
  const [score, setScore] = useState(9);

  useEffect(() => {
    if (game) onViewGame(game.id);
  }, [game?.id]);

  if (!game) {
    return (
      <main className="detail-page">
        <h2>{t.detail.notFound}</h2>
        <Link to="/" className="back-btn">
          {t.detail.backHome}
        </Link>
      </main>
    );
  }

  const similar = games
    .filter((g) => g.genre === game.genre && g.id !== game.id)
    .slice(0, 3);
  const gameReviews = reviews[game.id] || [];

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    onAddReview(game.id, {
      id: Date.now(),
      author: author.trim() || "Игрок",
      score: Number(score),
      text: comment.trim(),
      date: "18 декабря 2026",
    });
    setAuthor("");
    setComment("");
  };

  return (
    <main className="detail-page">
      <Link to="/games" className="back-btn">
        {t.detail.backGames}
      </Link>
      <div className="detail-card">
        <div className="detail-emoji">{game.emoji}</div>
        <div className="detail-info">
          <span className="oyin-genre">{game.genre}</span>
          <h1>{game.title}</h1>
          <div className="detail-rating">
            <Star size={18} className="star-icon" /> {t.detail.rating}:{" "}
            {game.rating} / 10
          </div>
          <p className="detail-description">{game.description}</p>
          <ul className="detail-meta">
            <li>
              <strong>{t.detail.year}:</strong> {game.year}
            </li>
            <li>
              <strong>{t.detail.developer}:</strong> {game.developer}
            </li>
            <li>
              <strong>{t.detail.platforms}:</strong> {game.platforms}
            </li>
            {game.lastUpdated && (
              <li className="updated-line">
                <CalendarClock size={15} /> <strong>{t.detail.updated}:</strong>{" "}
                {game.lastUpdated}
              </li>
            )}
          </ul>
        </div>
      </div>

      <section className="reviews-section">
        <h3>
          <MessageSquare size={18} /> {t.detail.reviewsTitle}
        </h3>
        <form className="review-form" onSubmit={handleReviewSubmit}>
          <div className="review-row">
            <input
              placeholder="Ваше имя"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />
            <input
              type="number"
              min="1"
              max="10"
              value={score}
              onChange={(e) => setScore(e.target.value)}
            />
          </div>
          <textarea
            placeholder="Напишите отзыв об игре..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={2}
            required
          />
          <button type="submit" className="hero-btn">
            {t.detail.addReview}
          </button>
        </form>

        <div className="review-list">
          {gameReviews.length === 0 ? (
            <p className="muted-text">{t.detail.noReviews}</p>
          ) : (
            gameReviews.map((r) => (
              <div key={r.id} className="review-item">
                <div className="review-head">
                  <strong>{r.author}</strong>
                  <span>
                    ⭐ {r.score}/10 • {r.date}
                  </span>
                </div>
                <p>{r.text}</p>
              </div>
            ))
          )}
        </div>
      </section>

      {similar.length > 0 && (
        <GameGrid
          games={similar}
          title={t.detail.similar}
          favorites={favorites}
          onToggleFav={onToggleFav}
        />
      )}
    </main>
  );
}
