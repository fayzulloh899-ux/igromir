import { Link } from "react-router-dom";
import { Gamepad2, Heart, Sun, Moon, Globe } from "lucide-react";

export default function Navbar({
  t,
  lang,
  setLang,
  theme,
  setTheme,
  favCount,
}) {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <span className="logo-icon">
          <Gamepad2 size={22} />
        </span>
        <span className="logo-text">{t.brand}</span>
      </Link>

      <ul className="nav-links">
        <li>
          <Link to="/">{t.nav.home}</Link>
        </li>
        <li>
          <Link to="/games">{t.nav.games}</Link>
        </li>
        <li>
          <Link to="/favorites" className="nav-fav">
            <Heart size={15} /> {t.nav.favorites}
            {favCount > 0 && <span className="fav-badge">{favCount}</span>}
          </Link>
        </li>
        <li>
          <Link to="/updates">{t.nav.updates}</Link>
        </li>
        <li>
          <Link to="/about">{t.nav.about}</Link>
        </li>
        <li>
          <Link to="/contacts">{t.nav.contacts}</Link>
        </li>
      </ul>

      <div className="nav-controls">
        <button
          className="control-btn"
          onClick={() => setLang(lang === "ru" ? "en" : "ru")}
          title="Сменить язык"
        >
          <Globe size={15} /> {lang === "ru" ? "EN" : "RU"}
        </button>
        <button
          className="control-btn"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          title="Сменить тему"
        >
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </nav>
  );
}
