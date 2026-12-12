import BookCard from './BookCard'
export default function BookGrid({ books }) {
  if (!books.length) return <p className="empty-state">No encontramos libros con ese título.</p>
  return <div className="book-grid">{books.map(book => <BookCard key={book.id} book={book}/>)}</div>
}
