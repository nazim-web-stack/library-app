// ── SEARCH BAR COMPONENT ────────────────────────────────────
// Props:
//   search    → current search text
//   setSearch → search text update karo
//   filter    → current filter (All/Available/Issued)
//   setFilter → filter update 
export default function SearchBar({ search, setSearch, filter, setFilter }) {
  return (
    <div className="search-bar">

      {/* Search Input */}
      <input
        className="search-input"
        type="text"
        placeholder="🔍 Book ya author dhundo..."
        value={search}
        onChange={e => setSearch(e.target.value)} // every letter type the update
      />

      {/* Filter Buttons */}
      <div className="filters">
        {["All", "Available", "Issued"].map(f => (
          <button
            key={f}
            className={filter === f ? "filter-btn active" : "filter-btn"}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

    </div>
  );
}