import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="page-container center-text">
      <h1 style={{ fontSize: "4rem", color: "#f27c4d" }}>404</h1>
      <p className="muted-text">Такой страницы не существует.</p>
      <Link to="/" className="hero-btn">
        На главную
      </Link>
    </main>
  );
}
