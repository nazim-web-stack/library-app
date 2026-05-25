import { useState, useEffect } from "react";
import BookList from "./components/BookList";
import AddBook from "./components/AddBook";
import SearchBar from "./components/SearchBar";
import Stats from "./components/Stats";
import "./App.css";

// ── Dummy Data — bad mein backend se aayega ──────────────────
const INITIAL_BOOKS = [
  { id: 1, title: "Pakistan Ka Safar",    author: "Ahmed Ali",    genre: "History",  available: true  },
  { id: 2, title: "React Seekho",         author: "Bilal Khan",   genre: "Tech",     available: false },
  { id: 3, title: "Clean Code",           author: "Robert Martin",genre: "Tech",     available: true  },
  { id: 4, title: "Urdu Adab",            author: "Faiz Ahmed",   genre: "Poetry",   available: true  },
  { id: 5, title: "JavaScript Basics",    author: "Kyle Simpson", genre: "Tech",     available: false },
  { id: 6, title: "Manto Ki Kahaniyan",   author: "Saadat Manto", genre: "Fiction",  available: true  },
];

export default function App() {

  // ── STATE ────────────────────────────────────────────────────
  const [books, setBooks]       = useState([]);       // sab books
  const [search, setSearch]     = useState("");       // search text
  const [filter, setFilter]     = useState("All");    // filter: All/Available/Issued
  const [activeTab, setActiveTab] = useState("books"); // tab: books/add

  // ── useEffect: Page load par books set karo ─────────────────
  // [] = sirf ek baar chalega — jab page pehli baar khulega
  useEffect(() => {
    setBooks(INITIAL_BOOKS);
  }, []);

  // ── useEffect: Jab bhi books change hon — log karo ──────────
  // [books] = books badlne par chalega
  useEffect(() => {
    console.log("Books updated! Total:", books.length);
  }, [books]);

  // ── ADD BOOK — nai book add karo ────────────────────────────
  function addBook(newBook) {
    // spread operator — purani books rakho + nai add karo
    setBooks(prev => [...prev, {
      id: Date.now(),  // unique id — timestamp se
      ...newBook,
      available: true  // nai book hamesha available hogi
    }]);
  }

  // ── DELETE BOOK — book hatao ─────────────────────────────────
  function deleteBook(id) {
    // filter — sirf woh books rakho jinka id match na kare
    setBooks(prev => prev.filter(book => book.id !== id));
  }

  // ── ISSUE / RETURN — book ka status badlo ───────────────────
  function toggleIssue(id) {
    setBooks(prev =>
      prev.map(book =>
        book.id === id
          ? { ...book, available: !book.available } // status ulta karo
          : book  // baaki same rakho
      )
    );
  }

  // ── SEARCH + FILTER — books filter karo ─────────────────────
  const filteredBooks = books
    // pehle search filter lagao
    .filter(book =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
    )
    // phir availability filter lagao
    .filter(book => {
      if (filter === "Available") return book.available === true;
      if (filter === "Issued")    return book.available === false;
      return true; // "All" — sab dikhaو
    });

  // ── STATS calculate karo ─────────────────────────────────────
  const totalBooks     = books.length;
  const availableBooks = books.filter(b => b.available).length;
  const issuedBooks    = books.filter(b => !b.available).length;

  // ── UI ───────────────────────────────────────────────────────
  return (
    <div className="app">

      {/* ── HEADER ── */}
      <header className="header">
        <div className="header-left">
          <h1>📚 City Library</h1>
          <p>Library Management System</p>
        </div>

        {/* Tab buttons */}
        <div className="tabs">
          <button
            className={activeTab === "books" ? "tab active" : "tab"}
            onClick={() => setActiveTab("books")}
          >
            📖 Books
          </button>
          <button
            className={activeTab === "add" ? "tab active" : "tab"}
            onClick={() => setActiveTab("add")}
          >
            ➕ Add Book
          </button>
        </div>
      </header>

      {/* ── STATS — numbers dikhao ── */}
      <Stats
        total={totalBooks}
        available={availableBooks}
        issued={issuedBooks}
      />

      {/* ── TABS CONTENT ── */}
      {activeTab === "books" && (
        <div>
          {/* Search + Filter */}
          <SearchBar
            search={search}
            setSearch={setSearch}
            filter={filter}
            setFilter={setFilter}
          />

          {/* Books List */}
          <BookList
            books={filteredBooks}
            onDelete={deleteBook}
            onToggle={toggleIssue}
          />
        </div>
      )}

      {/* Add Book Form */}
      {activeTab === "add" && (
        <AddBook
          onAdd={(book) => {
            addBook(book);
            setActiveTab("books"); // form submit hone par books tab par jao
          }}
        />
      )}

    </div>
  );
}