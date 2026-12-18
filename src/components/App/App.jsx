import { useState } from "react";
import ShelfScreen from "../../pages/ShelfScreen/ShelfScreen.jsx";
import "./App.css";

const COVER_COLORS = ["#4f6b52", "#7a4b3a", "#3f5a78", "#6d4d7a", "#8a6d2f"];

const INITIAL_BOOKS = [
  {
    id: 1,
    title: "Клара и Солнце",
    author: "Кадзуо Исигуро",
    cover: "#4f6b52",
    read: true,
  },
  {
    id: 2,
    title: "Мастер и Маргарита",
    author: "Михаил Булгаков",
    cover: "#7a4b3a",
    read: false,
  },
  {
    id: 3,
    title: "Пикник на обочине",
    author: "Аркадий и Борис Стругацкие",
    cover: "#3f5a78",
    read: false,
  },
];

function App() {
  const [books, setBooks] = useState(INITIAL_BOOKS);
  const [showOnlyUnread, setShowOnlyUnread] = useState(false);

  function handleAdd(title) {
    setBooks((prev) => {
      const newBook = {
        id: prev.length > 0 ? Math.max(...prev.map((book) => book.id)) + 1 : 1,
        title,
        author: "Неизвестный автор",
        cover: COVER_COLORS[prev.length % COVER_COLORS.length],
        read: false,
      };

      return [...prev, newBook];
    });
  }

  function handleToggleRead(id) {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === id ? { ...book, read: !book.read } : book
      )
    );
  }

  function handleDelete(id) {
    setBooks((prev) => prev.filter((book) => book.id !== id));
  }

  function handleFilterChange(checked) {
    setShowOnlyUnread(checked);
  }

  return (
    <div className="app">
      <ShelfScreen
        books={books}
        showOnlyUnread={showOnlyUnread}
        onFilterChange={handleFilterChange}
        onAdd={handleAdd}
        onToggleRead={handleToggleRead}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
