import QuantityControl from '../common/QuantityControl'
export default function CartItem({ item, maxQuantity, onRemove, onQuantity }) {
  return <article className="cart-item">
    <div className="mini-cover"> 
      <span>RP</span> 
    </div>
    <div className="cart-item-info">
      <h3>{item.title}</h3>
      <p>{item.author}</p>
      <span className="eyebrow">Formato: {item.format}</span>
      <strong>${item.price.toLocaleString('es-CO')}</strong>
      <div className="quantity-control">
        <button onClick={() => onQuantity(item.key, item.quantity - 1)} aria-label="Disminuir">−</button>
        <span>{item.quantity}</span>
        <button onClick={() => onQuantity(item.key, item.quantity + 1)} aria-label="Aumentar" disabled={item.quantity >= maxQuantity}>+</button>
      </div>
    </div>
    <button className="remove-button" onClick={() => onRemove(item.key)}>Eliminar</button>
  
  </article>
}
