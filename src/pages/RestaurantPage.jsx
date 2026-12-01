import { useParams, Link } from "react-router-dom";
import { restaurants } from "../data/restaurants.js";

export default function RestaurantPage() {
  const { id } = useParams();
  const r = restaurants.find((item) => item.id === id);

  if (!r) {
    return <p className="center">Spot not found. <Link to="/">Back to Discover</Link></p>;
  }

  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(r.address)}`;

  return (
    <article className="detail">
      <Link to="/" className="back">← Back</Link>
      <div className="hero" style={{ background: r.color }}>
        <span>{r.emoji}</span>
      </div>
      <h2>{r.name}</h2>
      <p className="muted">{r.cuisine} · {r.town}</p>
      <div className="tags">
        {r.categories.map((c) => <span key={c} className="tag">{c}</span>)}
      </div>
      <p>{r.about}</p>

      <h3>Deals & specials</h3>
      {r.deals.map((d) => (
        <div key={d.title} className="deal">
          <strong>{d.title}</strong>
          <span className="when">{d.when}</span>
          <p className="muted">{d.details}</p>
        </div>
      ))}
      <p className="note">Deals change often. Confirm with the restaurant before you go.</p>

      <p className="address">📍 {r.address}</p>
      <a className="button" href={directions} target="_blank" rel="noreferrer">Get directions</a>
    </article>
  );
}
