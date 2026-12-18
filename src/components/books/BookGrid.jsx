import BookCard from './BookCard'
export default function BookGrid({ books, showNewBadge = false, showDetail = false }) {
  const availableBooks = books.filter(book => book.available === true && book.stock > 0)
  
  if (!availableBooks.length) 
  {
    return <p className="empty-state">No encontramos libros disponibles con esos filtros.</p>
  }
  else
  {
    return <div className="book-grid">
      {availableBooks.map(book => <BookCard 
        key={book.id} 
        book={book} 
        isNew={showNewBadge} 
        showDetail={showDetail}/>)}
    </div>
  }
}
