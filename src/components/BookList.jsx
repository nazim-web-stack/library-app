import BookCard from "./BookCard";

// ── BOOK LIST COMPONENT ──────────────────────────────────────
// Props:
//   books    → filtered books array
//   onDelete → book delete karo
//   onToggle → issue/return toggle karo
export default function BookList({ books, onDelete, onToggle }) {

  // Agar koi book nahi mili
  if (books.length === 0) {
    return (
      <div className="empty">
        <p>📭 Book is no alliable !</p>
      </div>
    );
  }

  return (
    <div className="book-grid">
      {/* every book k */}
      {books.map(book => (
        <BookCard
          key={book.id}       // React ko unique key need
          book={book}         // poora book object pass 
          onDelete={onDelete} // delete function pass 
          onToggle={onToggle} // toggle function pass 
        />
      ))}
    </div>
  );
}