// ── STATS COMPONENT ─────────────────────────────────────────
// Props: total, available, issued — receved for app.js
export default function Stats({ total, available, issued }) {
  return (
    <div className="stats">

      {/* Total books */}
      <div className="stat-card">
        <span className="stat-icon">📚</span>
        <span className="stat-num">{total}</span>
        <span className="stat-label">Total Books</span>
      </div>

      {/* Available books */}
      <div className="stat-card green">
        <span className="stat-icon">✅</span>
        <span className="stat-num">{available}</span>
        <span className="stat-label">Available</span>
      </div>

      {/* Issued books */}
      <div className="stat-card red">
        <span className="stat-icon">📤</span>
        <span className="stat-num">{issued}</span>
        <span className="stat-label">Issued</span>
      </div>

    </div>
  );
}