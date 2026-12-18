import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CartSummary from '../components/cart/CartSummary'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useOrders } from '../context/OrdersContext'
export default function Checkout() {
  const { items,total,clearCart } = useCart()
  const { user } = useAuth()
  const { addOrder } = useOrders()
  const [busy,setBusy] = useState(false)
  const navigate = useNavigate()
  const completeOrder = () => {
    if (!items.length || busy) return
    setBusy(true)
    window.alert('¡Tu pedido se ha realizado correctamente!')
    addOrder({ user, items, total })
    clearCart()
    navigate('/catalogo')
  }
  if (!items.length) {
    return <section className="empty-state">
      <h1>Tu carrito está vacío</h1>
      <button className="button" onClick={()=>navigate('/catalogo')}>
        Volver al catálogo
      </button>
    </section>
  }
  else{
    return <section className="section-block">
      <div className="page-intro">
        <span className="eyebrow">ÚLTIMO PASO</span>
        <h1>Checkout</h1>
        <p>Revisa tu selección antes de confirmar el pedido.</p>
      </div>
      <div className="checkout-layout">
        <div className="checkout-panel">
          <h2>Resumen de productos</h2>
          {items.map(item=>
          <div className="summary-line" key={item.key}>
            <span>{item.title} · {item.format} × {item.quantity}</span>
            <strong>${(item.price*item.quantity).toLocaleString('es-CO')}</strong>
          </div>)
          }
          <div className="checkout-user">
            <span className="eyebrow">CUENTA</span>
            <strong>{user?.name}</strong>
            <span>{user?.email}</span>
          </div>
          <p className="helper-text">
            En esta actividad el pago es una simulación académica. No se procesan tarjetas ni transacciones reales.
          </p>
        </div>
        <CartSummary total={total}>
          <button className="button button-full" onClick={completeOrder} disabled={busy}>
            Confirmar pedido
          </button>
        </CartSummary>
      </div>
    </section>
  }
  
}
