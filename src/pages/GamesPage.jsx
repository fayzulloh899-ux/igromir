import { useState } from "react";
import { Search, PlusCircle } from "lucide-react";
import GameGrid from "../components/GameGrid";

const emptyForm = {
  title: "",
  genre: "Экшен-РПГ",
  rating: 9.0,
  year: 2026,
  developer: "",
  platforms: "ПК",
  emoji: "🎮",
  lastUpdated: "18 декабря 2026",
  description: "",
};

export default function GamesPage({
  games,
  t,
  favorites,
  onToggleFav,
  onAddGame,
  onUpdateGame,
  onDeleteGame,
}) {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("ALL");
  const [sortBy, setSortBy] = useState("rating");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const genres = ["ALL", ...new Set(games.map((g) => g.genre))];

  const filtered = games
    .filter((g) => g.title.toLowerCase().includes(search.toLowerCase()))
    .filter((g) => genre === "ALL" || g.genre === genre)
    .sort((a, b) =>
      sortBy === "rating" ? b.rating - a.rating : b.year - a.year,
    );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    if (editingId) {
      onUpdateGame({
        ...form,
        id: editingId,
        rating: Number(form.rating),
        year: Number(form.year),
      });
      setEditingId(null);
    } else {
      onAddGame({
        ...form,
        id: Date.now(),
        rating: Number(form.rating),
        year: Number(form.year),
      });
    }
    setForm(emptyForm);
  };

  const handleEdit = (game) => {
    setEditingId(game.id);
    setForm(game);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="games-page">
      <div className="games-toolbar">
        <h1>{t.gamesPage.gridTitle}</h1>
        <div className="toolbar-row">
          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder={t.gamesPage.searchPlaceholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            className="select-box"
          >
            <option value="ALL">{t.gamesPage.allGenres}</option>
            {genres.slice(1).map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="select-box"
          >
            <option value="rating">{t.gamesPage.sortRating}</option>
            <option value="year">{t.gamesPage.sortYear}</option>
          </select>
        </div>
      </div>

      <form className="crud-form" onSubmit={handleSubmit}>
        <h3>
          <PlusCircle size={18} />{" "}
          {editingId ? t.gamesPage.editTitle : t.gamesPage.addTitle}
        </h3>
        <div className="crud-grid">
          <input
            placeholder="Название игры"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <input
            placeholder="Жанр"
            value={form.genre}
            onChange={(e) => setForm({ ...form, genre: e.target.value })}
          />
          <input
            type="number"
            step="0.1"
            min="1"
            max="10"
            placeholder="Рейтинг"
            value={form.rating}
            onChange={(e) => setForm({ ...form, rating: e.target.value })}
          />
          <input
            type="number"
            placeholder="Год"
            value={form.year}
            onChange={(e) => setForm({ ...form, year: e.target.value })}
          />
          <input
            placeholder="Разработчик"
            value={form.developer}
            onChange={(e) => setForm({ ...form, developer: e.target.value })}
          />
          <input
            placeholder="Эмодзи (например 🐉)"
            value={form.emoji}
            onChange={(e) => setForm({ ...form, emoji: e.target.value })}
          />
        </div>
        <textarea
          placeholder="Короткое описание игры..."
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          rows={2}
        />
        <div className="crud-buttons">
          <button type="submit" className="hero-btn">
            {editingId ? t.gamesPage.saveBtn : t.gamesPage.addBtn}
          </button>
          {editingId && (
            <button
              type="button"
              className="control-btn"
              onClick={() => {
                setEditingId(null);
                setForm(emptyForm);
              }}
            >
              {t.gamesPage.cancelBtn}
            </button>
          )}
        </div>
      </form>

      <GameGrid
        games={filtered}
        favorites={favorites}
        onToggleFav={onToggleFav}
        onEdit={handleEdit}
        onDelete={onDeleteGame}
      />
    </main>
  );
}
