const API_URL = "https://www.freetogame.com/api/games";
const PROXY_URL = `https://api.allorigins.win/raw?url=${encodeURIComponent(API_URL)}`;

const GENRE_EMOJI = {
  Shooter: "🔫",
  MMORPG: "⚔️",
  Strategy: "♟️",
  MOBA: "🛡️",
  Racing: "🏎️",
  Sports: "⚽",
  Action: "💥",
  Fighting: "🥊",
  Card: "🃏",
  Fantasy: "🧙",
  "Battle Royale": "🏆",
  "Action RPG": "🗡️",
};

function mapGame(item) {
  const genre = item.genre || "Action";
  const releaseDate = item.release_date || "";

  return {
    id: item.id,
    title: item.title,
    genre,
    emoji: GENRE_EMOJI[genre] || "🎮",
    rating: "4.5",
    description: item.short_description || "",
    image: item.thumbnail || "",
    year: releaseDate ? releaseDate.slice(0, 4) : "—",
    developer: item.developer || "—",
    platforms: item.platform || "PC",
    updated: releaseDate || "2026-01-01",
    isFromApi: true,
  };
}

export async function fetchGames(limit = 20) {
  try {
    const directRes = await fetch(API_URL);
    if (directRes.ok) {
      const data = await directRes.json();
      if (Array.isArray(data) && data.length > 0) {
        return data.slice(0, limit).map(mapGame);
      }
    }
  } catch {
    // Ignoriruem oshibku CORS i idyom cherez proksi
  }

  const proxyRes = await fetch(PROXY_URL);
  if (!proxyRes.ok) {
    throw new Error(`API error: ${proxyRes.status}`);
  }

  const data = await proxyRes.json();
  return (Array.isArray(data) ? data : []).slice(0, limit).map(mapGame);
}
