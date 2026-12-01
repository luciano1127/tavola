import { CATEGORIES } from "../data/restaurants.js";

// Horizontal row of filter buttons. The parent owns the selected category.
export default function CategoryChips({ selected, onSelect }) {
  return (
    <div className="chips">
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          className={cat === selected ? "chip active" : "chip"}
          onClick={() => onSelect(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
