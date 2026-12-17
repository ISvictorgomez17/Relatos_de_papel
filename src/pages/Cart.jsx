import { Link } from 'react-router-dom'
import CartItem from '../components/cart/CartItem'
import CartSummary from '../components/cart/CartSummary'
import { useCart } from '../context/CartContext'
export default function Cart() {
  const { items, removeItem, changeQuantity, maxQuantity, total } = useCart()
  return <section className="section-block">
    <div className="page-intro">
      <span className="eyebrow">TU SELECCIÓN</span>
      <h1>Mi carrito de compras</h1>
      <p>{items.length ? `Tienes ${items.length} referencias en tu carrito.` : 'Todavía no has añadido libros.'}</p>
    </div>
    {items.length ? 
      <div className="cart-layout">
        <div className="cart-list">
          {items.map(item=><CartItem key={item.key} item={item} maxQuantity={maxQuantity(item.key)} onRemove={removeItem} onQuantity={changeQuantity}/>)}
        </div>
        <CartSummary total={total}>
          <Link to="/checkout" className="button button-full">Continuar con la compra</Link>
          <Link to="/catalogo" className="subtle-link">Seguir comprando</Link></CartSummary>
      </div> 
      : 
      <div className="empty-state">
        <p>Tu próxima lectura te está esperando.</p>
        <Link to="/catalogo" className="button">Explorar catálogo</Link>
      </div>}
  </section>
}
