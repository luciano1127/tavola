import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <Link to="/" className="logo">Tavola</Link>
      <p className="tagline">Dine • Discover • Experience</p>
    </header>
  );
}
