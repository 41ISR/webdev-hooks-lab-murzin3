import BookForm from "../../components/BookForm/BookForm.jsx";
import FilterChip from "../../components/FilterChip/FilterChip.jsx";
import BookList from "../../components/BookList/BookList.jsx";
import "./ShelfScreen.css";

function ShelfScreen({
  books,
  showOnlyUnread,
  onFilterChange,
  onAdd,
  onToggleRead,
  onDelete,
}) {
  const visibleBooks = showOnlyUnread
    ? books.filter((book) => !book.read)
    : books;

  return (
    <section className="screen">
      <div className="app-header">
        <div className="brand">
          <div className="brand-mark">S</div>
          <div className="brand-name">Shelf</div>
        </div>
      </div>

      <p className="greeting">Добрый вечер</p>
      <p className="greeting-sub">Ваша личная полка книг</p>

      <BookForm onAdd={onAdd} />

      <div className="list-toolbar">
        <span className="toolbar-title">Книги</span>
        <FilterChip
          checked={showOnlyUnread}
          onChange={onFilterChange}
          label="Только непрочитанные"
        />
      </div>

      <BookList
        books={visibleBooks}
        onToggleRead={onToggleRead}
        onDelete={onDelete}
      />
    </section>
  );
}

export default ShelfScreen;
