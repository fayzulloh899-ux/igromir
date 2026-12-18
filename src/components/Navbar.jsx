import { useState } from "react";
import { Link } from "react-router-dom";
import { Gamepad2, Heart, Sun, Moon, Globe, Menu, X } from "lucide-react";

export default function Navbar({
  t,
  lang,
  setLang,
  theme,
  setTheme,
  favCount,
}) {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar">
      <Link to="/" className="logo" onClick={closeMenu}>
        <span className="logo-icon">
          <Gamepad2 size={22} />
        </span>
        <span className="logo-text">{t.brand}</span>
      </Link>

      <ul className={`nav-links ${isOpen ? "open" : ""}`}>
        <li>
          <Link to="/" onClick={closeMenu}>
            {t.nav.home}
          </Link>
        </li>
        <li>
          <Link to="/games" onClick={closeMenu}>
            {t.nav.games}
          </Link>
        </li>
        <li>
          <Link to="/favorites" className="nav-fav" onClick={closeMenu}>
            <Heart size={15} /> {t.nav.favorites}
            {favCount > 0 && <span className="fav-badge">{favCount}</span>}
          </Link>
        </li>
        <li>
          <Link to="/updates" onClick={closeMenu}>
            {t.nav.updates}
          </Link>
        </li>
        <li>
          <Link to="/about" onClick={closeMenu}>
            {t.nav.about}
          </Link>
        </li>
        <li>
          <Link to="/contacts" onClick={closeMenu}>
            {t.nav.contacts}
          </Link>
        </li>
      </ul>

      <div className="nav-controls">
        <button
          className="control-btn"
          onClick={() => setLang(lang === "ru" ? "en" : "ru")}
          title="Smenit yazik"
        >
          <Globe size={15} /> {lang === "ru" ? "EN" : "RU"}
        </button>
        <button
          className="control-btn"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          title="Smenit temu"
        >
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        <button
          className="burger-btn"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </nav>
  );
}
