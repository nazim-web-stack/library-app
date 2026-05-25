// ── BOOK CARD COMPONENT ──────────────────────────────────────
// Props:
//   book     → { id, title, author, genre, available }
//   onDelete → delete button click 
//   onToggle → issue/return button click
export default function BookCard({ book, onDelete, onToggle }) {

  // available true hai → green card
  // available false hai → red card
  const isAvailable = book.available;

  return (
    <div className={`book-card ${isAvailable ? "available" : "issued"}`}>

      {/* Genre Badge */}
      <span className="genre-badge">{book.genre}</span>

      {/* Book Info */}
      <h3 className="book-title">{book.title}</h3>
      <p className="book-author">✍️ {book.author}</p>

      {/* Status */}
      <span className={`status ${isAvailable ? "status-green" : "status-red"}`}>
        {isAvailable ? "✅ Available" : "📤 Issued"}
      </span>

      {/* Buttons */}
      <div className="card-buttons">

        {/* Issue Return button */}
        <button
          className={isAvailable ? "btn-issue" : "btn-return"}
          onClick={() => onToggle(book.id)} 
        >
          {isAvailable ? "Issue " : "Return "}
        </button>

        {/* Delete button */}
        <button
          className="btn-delete"
          onClick={() => onDelete(book.id)} // App.jsx ka deleteBook chalega
        >
          🗑️
        </button>

      </div>
    </div>
  );
}