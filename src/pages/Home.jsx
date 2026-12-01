import { useState } from "react";
import CategoryChips from "../components/CategoryChips.jsx";
import RestaurantCard from "../components/RestaurantCard.jsx";
import { restaurants } from "../data/restaurants.js";

export default function Home() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  // Filter by the selected category, then by the search text.
  const visible = restaurants.filter((r) => {
    const inCategory = category === "All" || r.categories.includes(category);
    const text = `${r.name} ${r.town} ${r.cuisine}`.toLowerCase();
    return inCategory && text.includes(search.toLowerCase());
  });

  return (
    <section>
      <h2 className="page-title">Where are we eating tonight?</h2>
      <input
        className="search"
        type="search"
        placeholder="Search restaurants or towns…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <CategoryChips selected={category} onSelect={setCategory} />
      <div className="list">
        {visible.map((r) => (
          <RestaurantCard key={r.id} restaurant={r} />
        ))}
        {visible.length === 0 && <p className="muted center">No spots match yet. Try another category.</p>}
      </div>
    </section>
  );
}
