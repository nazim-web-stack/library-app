import { useState } from "react";

// ── ADD BOOK COMPONENT ───────────────────────────────────────
// Props:
//   onAdd → App.jsx addBook function
export default function AddBook({ onAdd }) {

  // Form ki har field ki apni state
  const [title,  setTitle]  = useState("");
  const [author, setAuthor] = useState("");
  const [genre,  setGenre]  = useState("Tech");

  // Form submit hone par
  function handleSubmit(e) {
    e.preventDefault(); // page reload rokو

    // Empty check
    if (!title.trim() || !author.trim()) {
      alert("Title aur Author zaroori hain!");
      return;
    }

    
    onAdd({ title, author, genre });

    // Form clear 
    setTitle("");
    setAuthor("");
    setGenre("Tech");
  }

  return (
    <div className="add-book-form">
      <h2>📖 Add the new book</h2>

      <form onSubmit={handleSubmit}>

        {/* Title Input */}
        <div className="form-group">
          <label>Book Title</label>
          <input
            type="text"
            placeholder="Book name..."
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
        </div>

        {/* Author Input */}
        <div className="form-group">
          <label>Author</label>
          <input
            type="text"
            placeholder="Author name..."
            value={author}
            onChange={e => setAuthor(e.target.value)}
          />
        </div>

        {/* Genre Select */}
        <div className="form-group">
          <label>Genre</label>
          <select
            value={genre}
            onChange={e => setGenre(e.target.value)}
          >
            <option>Tech</option>
            <option>Fiction</option>
            <option>History</option>
            <option>Poetry</option>
            <option>Science</option>
            <option>Islamic</option>
          </select>
        </div>

        {/* Submit Button */}
        <button type="submit" className="submit-btn">
          ➕ Add Book
        </button>

      </form>
    </div>
  );
}