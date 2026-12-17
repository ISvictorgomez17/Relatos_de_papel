import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Check } from 'lucide-react'
// import { books } from '../data/books' // Movida a App.jsx porque se necesita en varios componentes
import BookCover from '../components/common/BookCover'
import { useCart } from '../context/CartContext'
export default function BookDetail( { books } ) {
  const { id } = useParams()
  const book = books.find(item => item.id === Number(id))
  const [format, setFormat] = useState('Físico')
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const { addItem, items } = useCart()
  const navigate = useNavigate()
  if (!book) return <div className="empty-state">Libro no encontrado. <Link to="/catalogo">Volver al catálogo</Link></div>
  const available = book.available === true && book.stock > 0
  const quantityInCart = items
    .filter(item => item.bookId === book.id)
    .reduce((sum, item) => sum + item.quantity, 0)
  const remainingStock = Math.max(0, book.stock - quantityInCart)
  const price = format === 'Físico' ? book.physicalPrice : book.digitalPrice
  const handleAdd = () => {
    if (addItem(book, format, quantity)) setAdded(true)
  }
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
            {available ? <><Check size={15} /> Disponible · {remainingStock} unidades disponibles</> : 'Agotado'}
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

          <div className="quantity-control">
            <span>Cantidad</span>
            <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
            <span className="quantity-value">{quantity}</span>
            <button disabled={!available || remainingStock <= 1 || quantity >= remainingStock} onClick={() => setQuantity(q => Math.min(remainingStock, q + 1))}>+</button>
          </div>

          <button className="button" onClick={handleAdd} disabled={!available || remainingStock <= 0}>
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
