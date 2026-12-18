import "./BookItem.css";

function BookItem({ book, onToggleRead, onDelete }) {
  const { id, title, author, cover, read } = book;

  return (
    <div className="book-row">
      <div className="book-cover" style={{ background: cover }}>
        {title.charAt(0).toUpperCase()}
      </div>
      <div className="book-info">
        <p className={read ? "book-title done" : "book-title"}>{title}</p>
        <div className="book-author">{author}</div>
      </div>
      <button
        className={read ? "read-check checked" : "read-check"}
        type="button"
        onClick={() => onToggleRead(id)}>
        <span className="check-circle">✓</span>
        <span className="read-label">Прочитано</span>
      </button>
      <button
        className="delete-btn"
        type="button"
        title="Убрать с полки"
        onClick={() => onDelete(id)}>
        ✕
      </button>
    </div>
  );
}

export default BookItem;
