import { Link } from "react-router-dom";

export default function RestaurantCard({ restaurant }) {
  const topDeal = restaurant.deals[0];
  return (
    <Link to={`/restaurant/${restaurant.id}`} className="card">
      <div className="card-art" style={{ background: restaurant.color }}>
        <span>{restaurant.emoji}</span>
      </div>
      <div className="card-body">
        <h3>{restaurant.name}</h3>
        <p className="muted">{restaurant.cuisine} · {restaurant.town}</p>
        {topDeal && (
          <p className="deal-pill">🔥 {topDeal.title} <span>· {topDeal.when}</span></p>
        )}
      </div>
    </Link>
  );
}
