import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero({ t }) {
  return (
    <header className="hero">
      <div className="hero-content">
        <div className="hero-badge">
          <Sparkles size={14} /> Demo Day 4 • Live API + CRUD
        </div>
        <h1>{t.hero.title}</h1>
        <p>{t.hero.subtitle}</p>
        <Link to="/games" className="hero-btn">
          {t.hero.button} <ArrowRight size={18} />
        </Link>
      </div>
    </header>
  );
}
