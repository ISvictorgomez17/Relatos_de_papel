//import { books } from '../data/books' // Movida a App.jsx porque se necesita en varios componentes
import BookGrid from '../components/books/BookGrid'

export default function News({ books }) {
  const latestBooks = books
    .filter(book => book.available === true && book.stock > 0)
    .sort((first, second) => second.id - first.id)
    .slice(0, 6)

  return <section className="section-block">
    <div className="page-intro">
      <span className="eyebrow">RECIÉN LLEGADOS</span>
      <h1>Novedades</h1>
      <p>Descubre los seis libros más recientes de nuestro catálogo.</p>
    </div>
    <BookGrid books={latestBooks} showNewBadge />
  </section>
}
