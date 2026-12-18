import { Link } from "react-router-dom";
import { CalendarClock, ArrowRight } from "lucide-react";

export default function UpdatesPage({ games, t }) {
  return (
    <main className="page-container">
      <h1>{t.updates.title}</h1>
      <p className="muted-text">{t.updates.subtitle}</p>
      <div className="updates-list">
        {games.map((game) => (
          <div key={game.id} className="update-card">
            <div>
              <div className="update-date">
                <CalendarClock size={14} /> {game.lastUpdated || "Декабрь 2026"}
              </div>
              <h3>
                {game.emoji} {game.title}
              </h3>
              <p>
                {game.updateNote ||
                  "Обновление стабильности и игрового баланса."}
              </p>
            </div>
            <Link to={`/game/${game.id}`} className="control-btn">
              Открыть <ArrowRight size={14} />
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
