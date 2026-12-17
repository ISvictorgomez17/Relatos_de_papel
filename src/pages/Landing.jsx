import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Feather, Heart } from 'lucide-react'
// import { books } from '../data/books' // Movida a App.jsx porque se necesita en varios componentes
import BookGrid from '../components/books/BookGrid'
export default function Landing({ books }) {

  const randomBooks = books.filter(
    book => book.available === true && book.stock > 0
  ).sort(() => Math.random() - 0.5).slice(0, 6)

  return <>
  <section className="hero">
    <div className="hero-copy">
      <span className="eyebrow">UN LUGAR PARA LOS AMANTES DE LA LECTURA</span>
      <h1>Cada libro abre<br/><em>un universo.</em></h1>
      <p>Historias que acompañan, inspiran y permanecen. Encuentra tu próxima lectura en Relatos de Papel.</p>
      <Link to="/catalogo" className="button">
        Explorar catálogo <ArrowRight size={17}/>
      </Link>
      <div className="hero-note"><BookOpen size={17}/> 
        Libros para cada historia y cada lector
      </div></div><div className="hero-art">
      <div className="hero-book hero-book-back">
        LECTURAS<br/>QUE INSPIRAN
      </div>
      <div className="hero-book hero-book-front">
        <span>RELATOS<br/>DE PAPEL</span><BookOpen size={56}/>
          <small>UNA HISTORIA<br/>COMIENZA AQUÍ</small>
      </div>
      <div className="hero-stamp">
        LEE<br/>SIN<br/>PRISA</div>
    </div>
  </section>
  
  <section className="value-strip">
    <div>
      <BookOpen/>
        <strong>Historias seleccionadas</strong>
        <span>Lecturas para descubrir</span>
    </div>
    <div>
      <Feather/>
      <strong>Amor por los libros</strong>
      <span>Una experiencia cercana</span>
    </div>
    <div>
      <Heart/>
      <strong>Tu próxima historia</strong>
      <span>Está por comenzar</span>
    </div>
  </section>
  
  <section className="section-block">
    <div className="section-heading">
      <div>
        <span className="eyebrow">UNA SELECCIÓN PARA TI</span>
        <h2>Lecturas destacadas</h2>
      </div>
      <Link to="/catalogo" className="under-link">Ver todo el catálogo <ArrowRight size={16}/></Link>
    </div><BookGrid books={randomBooks}/>
  </section></>
}
