import { useMemo, useState } from 'react'
// import { books } from '../data/books' // Movida a App.jsx porque se necesita en varios componentes
import SearchBar from '../components/books/SearchBar'
import BookGrid from '../components/books/BookGrid'
export default function Catalog({ books }) {
  const [query, setQuery] = useState('')
  const [genre, setGenre] = useState('Todos')
  const [page, setPage] = useState(1)
  const pageSize = 9
  const filtered = useMemo(() => 
    books.filter(book => 
      book.available === true && book.stock > 0 &&
      (book.title.toLowerCase().includes(query.toLowerCase()) || book.author.toLowerCase().includes(query.toLowerCase())) &&
      (genre === 'Todos' || book.genre === genre)), [query, genre]
    )
  const pageCount = Math.ceil(filtered.length / pageSize)
  const visibleBooks = filtered.slice((page - 1) * pageSize, page * pageSize)

  function updateQuery(value) {
    setQuery(value)
    setPage(1)
  }

  function updateGenre(value) {
    setGenre(value)
    setPage(1)
  }

  const genres = ['Todos', ...new Set(books.map(book => book.genre))]
  return   <section className="section-block">
    <div className="page-intro">
      <span className="eyebrow">BIBLIOTECA</span>
      <h1>Catálogo de libros</h1>
      <p>Descubre historias para acompañar cada momento.</p>
    </div>

    <SearchBar value={query} onChange={updateQuery} />
    <div className="filter-row">
      <label>Género 
        <select value={genre} onChange={e => updateGenre(e.target.value)}>{genres.map(g => <option key={g}>{g}</option>)}</select>
      </label>
      <span className="result-count">{filtered.length} libros encontrados</span>
    </div>
    <BookGrid books={visibleBooks} showDetail />
    {pageCount > 1 && <nav className="pagination" aria-label="Paginación del catálogo">
      <button type="button" onClick={() => setPage(page - 1)} disabled={page === 1} aria-label="Página anterior">Anterior</button>
      <span aria-live="polite">Página {page} de {pageCount}</span>
      <button type="button" onClick={() => setPage(page + 1)} disabled={page === pageCount} aria-label="Página siguiente">Siguiente</button>
    </nav>}
  </section>
}
