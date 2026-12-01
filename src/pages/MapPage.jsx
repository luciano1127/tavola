import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { Link } from "react-router-dom";
import { restaurants } from "../data/restaurants.js";

// Custom pin made from HTML, so no image files are needed.
const pin = (r) =>
  L.divIcon({
    className: "pin",
    html: `<div style="background:${r.color}">${r.emoji}</div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
  });

export default function MapPage() {
  return (
    <section className="map-page">
      <MapContainer center={[40.692, -73.348]} zoom={13} className="map">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {restaurants.map((r) => (
          <Marker key={r.id} position={r.position} icon={pin(r)}>
            <Popup>
              <strong>{r.name}</strong>
              <br />
              {r.deals[0]?.title}
              <br />
              <Link to={`/restaurant/${r.id}`}>View spot →</Link>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </section>
  );
}
