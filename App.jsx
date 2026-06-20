import React, { useState } from "react";

/*
=====================================================
 REAL ESTATE RENTAL & PROPERTY AGGREGATOR (DEMO)
 Single-file React App (App.js)
=====================================================
*/

const sampleProperties = [
  {
    id: 1,
    title: "2 BHK Modern Apartment",
    location: "Kakinada",
    price: 15000,
    type: "Apartment",
    image: "https://source.unsplash.com/600x400/?house",
    lat: 17.05,
    lng: 82.2,
  },
  {
    id: 2,
    title: "Luxury Villa with Pool",
    location: "Hyderabad",
    price: 55000,
    type: "Villa",
    image: "https://source.unsplash.com/600x400/?villa",
    lat: 17.38,
    lng: 78.48,
  },
  {
    id: 3,
    title: "Budget PG Room",
    location: "Vijayawada",
    price: 6000,
    type: "PG",
    image: "https://source.unsplash.com/600x400/?room",
    lat: 16.51,
    lng: 80.64,
  },
];

/* ================= NAVBAR ================= */
function Navbar() {
  return (
    <div style={styles.navbar}>
      <h2>🏠 Rentify</h2>
      <p>Real Estate Aggregator</p>
    </div>
  );
}

/* ================= SEARCH BAR ================= */
function SearchBar({ search, setSearch }) {
  return (
    <input
      style={styles.search}
      placeholder="Search location or property type..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}

/* ================= PROPERTY CARD ================= */
function PropertyCard({ data, onSelect, onFav, isFav }) {
  return (
    <div style={styles.card}>
      <img src={data.image} alt="" style={styles.image} />
      <h3>{data.title}</h3>
      <p>📍 {data.location}</p>
      <p>💰 ₹{data.price}/month</p>
      <p>🏷️ {data.type}</p>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button onClick={() => onSelect(data)} style={styles.btn}>
          View
        </button>
        <button
          onClick={() => onFav(data)}
          style={{
            ...styles.btn,
            background: isFav ? "red" : "green",
          }}
        >
          {isFav ? "♥ Saved" : "♡ Save"}
        </button>
      </div>
    </div>
  );
}

/* ================= PROPERTY MODAL ================= */
function PropertyModal({ property, onClose }) {
  if (!property) return null;

  return (
    <div style={styles.modalBg}>
      <div style={styles.modal}>
        <h2>{property.title}</h2>
        <img src={property.image} style={{ width: "100%" }} />
        <p>📍 {property.location}</p>
        <p>💰 ₹{property.price}</p>
        <p>🏷️ {property.type}</p>

        <button style={styles.closeBtn} onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

/* ================= MAP (STATIC PLACEHOLDER) ================= */
function MapView({ properties }) {
  return (
    <div style={styles.mapBox}>
      <h3>🗺️ Map View (Leaflet Ready)</h3>
      <p>Showing {properties.length} properties on map</p>

      {properties.map((p) => (
        <div key={p.id} style={styles.mapItem}>
          📍 {p.location} → {p.title}
        </div>
      ))}
    </div>
  );
}

/* ================= MAIN APP ================= */
export default function App() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [favorites, setFavorites] = useState([]);

  // FILTER LOGIC
  const filtered = sampleProperties.filter((p) =>
    (p.location + p.type + p.title)
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // FAVORITE HANDLER
  const toggleFav = (property) => {
    const exists = favorites.find((f) => f.id === property.id);
    if (exists) {
      setFavorites(favorites.filter((f) => f.id !== property.id));
    } else {
      setFavorites([...favorites, property]);
    }
  };

  return (
    <div>
      <Navbar />

      {/* SEARCH */}
      <div style={styles.container}>
        <SearchBar search={search} setSearch={setSearch} />

        {/* MAP */}
        <MapView properties={filtered} />

        {/* FAVORITES */}
        <h3>❤️ Favorites ({favorites.length})</h3>
        <div style={styles.row}>
          {favorites.map((f) => (
            <div key={f.id} style={styles.favBox}>
              {f.title}
            </div>
          ))}
        </div>

        {/* PROPERTY LIST */}
        <h3>🏘️ Properties</h3>
        <div style={styles.grid}>
          {filtered.map((property) => (
            <PropertyCard
              key={property.id}
              data={property}
              onSelect={setSelected}
              onFav={toggleFav}
              isFav={favorites.some((f) => f.id === property.id)}
            />
          ))}
        </div>
      </div>

      {/* MODAL */}
      <PropertyModal
        property={selected}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}

/* ================= STYLES ================= */
const styles = {
  navbar: {
    background: "#111",
    color: "white",
    padding: "15px",
    textAlign: "center",
  },

  container: {
    padding: "20px",
  },

  search: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },

  grid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "15px",
  },

  card: {
    width: "250px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "10px",
    boxShadow: "0 0 5px rgba(0,0,0,0.1)",
  },

  image: {
    width: "100%",
    borderRadius: "10px",
  },

  btn: {
    padding: "5px 10px",
    border: "none",
    cursor: "pointer",
    color: "white",
    background: "#333",
    borderRadius: "5px",
  },

  modalBg: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  modal: {
    background: "white",
    padding: "20px",
    width: "400px",
    borderRadius: "10px",
  },

  closeBtn: {
    marginTop: "10px",
    padding: "8px",
    background: "red",
    color: "white",
    border: "none",
    cursor: "pointer",
  },

  mapBox: {
    background: "#f2f2f2",
    padding: "10px",
    margin: "15px 0",
    borderRadius: "10px",
  },

  mapItem: {
    fontSize: "14px",
    padding: "5px",
  },

  row: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    marginBottom: "10px",
  },

  favBox: {
    padding: "5px 10px",
    background: "#ffe0e0",
    borderRadius: "5px",
  },
};