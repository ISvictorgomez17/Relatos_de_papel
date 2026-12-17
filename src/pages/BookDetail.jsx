import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Check } from 'lucide-react'
// import { books } from '../data/books' // Movida a App.jsx porque se necesita en varios componentes
import BookCover from '../components/common/BookCover'
import { useCart } from '../context/CartContext'
import QuantityControl from '../components/common/QuantityControl'
export default function BookDetail({books}) {
  const { id } = useParams()
  const book = books.find(item => item.id === Number(id))
  const [format, setFormat] = useState('Físico')
  //const [quantity, setQuantity] = useState(1) // Movido a QuantityControl.jsx
  const [added, setAdded] = useState(false)
  const { addItem } = useCart()
  const navigate = useNavigate()
  if (!book) return <div className="empty-state">Libro no encontrado. <Link to="/catalogo">Volver al catálogo</Link></div>
  const price = format === 'Físico' ? book.physicalPrice : book.digitalPrice
  const handleAdd = () => { for (let i = 0; i < quantity; i++) addItem(book, format); setAdded(true) }
  return (
    <section className="section-block">
      <Link to="/catalogo" className="back-link">
        <ArrowLeft size={16} /> Volver al catálogo
      </Link>
      <div className="detail-layout">
        <div className="detail-cover">
          <BookCover book={book} large />
        </div>
        <div className="detail-info">
          <span className="eyebrow">{book.genre}</span>
          <h1>{book.title}</h1>
          <p className="book-author">{book.author}</p>

          <span className="availability">
            <Check size={15} /> Disponible
          </span>

          <div className="detail-price">
            ${price.toLocaleString('es-CO')}
          </div>
          <h3>Selecciona el formato</h3>

          <label className="choice-row">
            <input
              type="radio"
              checked={format === 'Físico'}
              onChange={() => setFormat('Físico')}
            />
            Libro físico — ${book.physicalPrice.toLocaleString('es-CO')}
          </label>

          <label className="choice-row">
            <input
              type="radio"
              checked={format === 'Digital'}
              onChange={() => setFormat('Digital')}
            />
            Libro digital — ${book.digitalPrice.toLocaleString('es-CO')}
          </label>

          {/* <div className="quantity-control">
            <span>Cantidad</span>
            <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
            <span className="quantity-value">{quantity}</span>
            <button onClick={() => setQuantity(q => Math.min(book.stock, q + 1))}>+</button>
          </div> */}

          <QuantityControl maxnumber={book.stock} />

          <button className="button" onClick={handleAdd}>
            Agregar al carrito
          </button>

          {added && (
            <p className="success-note">
              Libro agregado.{' '}
              <button
                className="text-button"
                onClick={() => navigate('/carrito')}
              >
                Ver carrito
              </button>
            </p>
          )}
        </div>
      </div>
      <div className="description-block">
        <span className="eyebrow">SOBRE ESTA OBRA</span>
        <h2>Descripción del libro</h2>
        <p>{book.description}</p>
      </div> 
    </section>
  )
}
