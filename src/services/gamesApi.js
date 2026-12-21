const API_URL = "https://www.freetogame.com/api/games";
const PROXY_URL = `https://api.allorigins.win/raw?url=${encodeURIComponent(API_URL)}`;

function mapGame(item) {
  return {
    id: item.id,
    title: item.title,
    genre: item.genre || "Action",
    rating: "4.5",
    updated: item.release_date || "2026-01-01",
    image: item.thumbnail || "",
    description: item.short_description || "",
    isFromApi: true,
  };
}

export async function fetchGames(limit = 20) {
  try {
    // Сначала пробуем напрямую, если браузер/сеть позволяет
    const directRes = await fetch(API_URL);
    if (directRes.ok) {
      const data = await directRes.json();
      if (Array.isArray(data) && data.length > 0) {
        return data.slice(0, limit).map(mapGame);
      }
    }
  } catch {
    // Игнорируем ошибку CORS и идём через прокси
  }

  const proxyRes = await fetch(PROXY_URL);
  if (!proxyRes.ok) {
    throw new Error(`API error: ${proxyRes.status}`);
  }

  const data = await proxyRes.json();
  return (Array.isArray(data) ? data : []).slice(0, limit).map(mapGame);
}
