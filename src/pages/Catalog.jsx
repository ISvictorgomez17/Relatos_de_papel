import { useMemo, useState } from 'react'
import { books } from '../data/books'
import SearchBar from '../components/books/SearchBar'
import BookGrid from '../components/books/BookGrid'
export default function Catalog() {
  const [query, setQuery] = useState('')
  const [genre, setGenre] = useState('Todos')
  const filtered = useMemo(() => 
    books.filter(book => 
      book.available === true && book.stock > 0 &&
      book.title.toLowerCase().includes(query.toLowerCase()) && 
      (genre === 'Todos' || book.genre === genre)), [query, genre]
    )
  const genres = ['Todos', ...new Set(books.map(book => book.genre))]
  return   <section className="section-block">
    <div className="page-intro">
      <span className="eyebrow">BIBLIOTECA</span>
      <h1>Catálogo de libros</h1>
      <p>Descubre historias para acompañar cada momento.</p>
    </div>

    <SearchBar value={query} onChange={setQuery} />
    <div className="filter-row">
      <label>Género 
        <select value={genre} onChange={e => setGenre(e.target.value)}>{genres.map(g => <option key={g}>{g}</option>)}</select>
      </label>
      <span className="result-count">{filtered.length} libros encontrados</span>
    </div>
    <BookGrid books={filtered} />
  </section>
}
