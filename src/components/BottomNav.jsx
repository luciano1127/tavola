import { NavLink } from "react-router-dom";

// Phone-style tab bar fixed to the bottom of the screen.
export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      <NavLink to="/" end>🍽️<span>Discover</span></NavLink>
      <NavLink to="/map">🗺️<span>Map</span></NavLink>
    </nav>
  );
}
