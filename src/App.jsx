import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import GamesPage from "./pages/GamesPage";
import GameDetailPage from "./pages/GameDetailPage";
import FavoritesPage from "./pages/FavoritesPage";
import UpdatesPage from "./pages/UpdatesPage";
import AboutPage from "./pages/AboutPage";
import ContactsPage from "./pages/ContactsPage";
import NotFoundPage from "./pages/NotFoundPage";
import { gamesData } from "./data/games";
import { translations } from "./data/translations";
import { fetchGames } from "./services/gamesApi";

function AnimatedRoutes({ children }) {
  const location = useLocation();

  return (
    <div key={location.pathname} className="page-transition">
      {children}
    </div>
  );
}

function AppShell() {
  const location = useLocation();

  const [lang, setLang] = useState("ru");
  const [theme, setTheme] = useState("dark");

  const [games, setGames] = useState(() => {
    const saved = localStorage.getItem("igromir_games");
    return saved ? JSON.parse(saved) : gamesData;
  });

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("igromir_favs");
    return saved ? JSON.parse(saved) : [];
  });

  const [recentIds, setRecentIds] = useState(() => {
    const saved = localStorage.getItem("igromir_recent");
    return saved ? JSON.parse(saved) : [];
  });

  const [reviews, setReviews] = useState(() => {
    const saved = localStorage.getItem("igromir_reviews");
    return saved ? JSON.parse(saved) : {};
  });

  // Загрузка игр из бесплатного API без ключей и регистрации
  useEffect(() => {
    let cancelled = false;

    fetchGames(20)
      .then((apiGames) => {
        if (cancelled || !apiGames.length) return;
        setGames((prev) => {
          const localOnly = prev.filter((g) => !g.isFromApi);
          const existingIds = new Set(localOnly.map((g) => g.id));
          const freshApiGames = apiGames.filter((g) => !existingIds.has(g.id));
          return [...localOnly, ...freshApiGames];
        });
      })
      .catch(() => {
        // Если API недоступен — спокойно остаёмся на локальных играх
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    localStorage.setItem("igromir_games", JSON.stringify(games));
  }, [games]);

  useEffect(() => {
    localStorage.setItem("igromir_favs", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("igromir_recent", JSON.stringify(recentIds));
  }, [recentIds]);

  useEffect(() => {
    localStorage.setItem("igromir_reviews", JSON.stringify(reviews));
  }, [reviews]);

  const toggleFav = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const addGame = (newGame) => setGames((prev) => [newGame, ...prev]);
  const updateGame = (updated) =>
    setGames((prev) => prev.map((g) => (g.id === updated.id ? updated : g)));
  const deleteGame = (id) =>
    setGames((prev) => prev.filter((g) => g.id !== id));

  const viewGame = (id) => {
    setRecentIds((prev) => [id, ...prev.filter((x) => x !== id)].slice(0, 4));
  };

  const addReview = (gameId, review) => {
    setReviews((prev) => ({
      ...prev,
      [gameId]: [review, ...(prev[gameId] || [])],
    }));
  };

  const recentGames = recentIds
    .map((id) => games.find((g) => g.id === id))
    .filter(Boolean);

  const t = translations[lang];

  return (
    <div className={`app ${theme}`}>
      <Navbar
        t={t}
        lang={lang}
        setLang={setLang}
        theme={theme}
        setTheme={setTheme}
        favCount={favorites.length}
      />
      <main>
        <AnimatedRoutes>
          <Routes location={location}>
            <Route
              path="/"
              element={
                <HomePage
                  games={games}
                  t={t}
                  favorites={favorites}
                  onToggleFav={toggleFav}
                  recentGames={recentGames}
                />
              }
            />
            <Route
              path="/games"
              element={
                <GamesPage
                  games={games}
                  t={t}
                  favorites={favorites}
                  onToggleFav={toggleFav}
                  onAddGame={addGame}
                  onUpdateGame={updateGame}
                  onDeleteGame={deleteGame}
                />
              }
            />
            <Route
              path="/game/:id"
              element={
                <GameDetailPage
                  games={games}
                  t={t}
                  favorites={favorites}
                  onToggleFav={toggleFav}
                  onViewGame={viewGame}
                  reviews={reviews}
                  onAddReview={addReview}
                />
              }
            />
            <Route
              path="/favorites"
              element={
                <FavoritesPage
                  games={games}
                  t={t}
                  favorites={favorites}
                  onToggleFav={toggleFav}
                />
              }
            />
            <Route
              path="/updates"
              element={<UpdatesPage games={games} t={t} />}
            />
            <Route path="/about" element={<AboutPage t={t} />} />
            <Route path="/contacts" element={<ContactsPage t={t} />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AnimatedRoutes>
      </main>
      <Footer t={t} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
