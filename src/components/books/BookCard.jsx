import { Link } from 'react-router-dom'
import BookCover from '../common/BookCover'
export default function BookCard({ book, isNew = false, showDetail = false }) {
  return <article className="book-card">
    <Link to={`/libros/${book.id}`} className="cover-link">
      <BookCover book={book} />
    </Link>
    <div className="book-card-body">
      <span className="eyebrow">{book.genre}</span>
      <h3>
        <Link to={`/libros/${book.id}`}>{book.title}</Link>
      </h3>
      <p>{book.author}</p>
      <strong className="price">${book.physicalPrice.toLocaleString('es-CO')}</strong>
      <span className="availability">Disponible</span>
      {showDetail && (
        <Link className="button button-outline button-small" to={`/libros/${book.id}`}>
          Ver detalle
        </Link>
      )}
    </div>
    {isNew && <span className="new-badge">Nuevo</span>}
  </article>
}
