export default function CartSummary({ total, children }) {
  return <aside className="summary-card">
    <h3>Resumen de compra</h3>
    <div className="summary-line">
      <span>Subtotal</span>
      <span>${total.toLocaleString('es-CO')}</span>
    </div>
    <div className="summary-line">
      <span>Descuento</span>
      <span>$0</span>
    </div>
    <div className="summary-line summary-total">
      <strong>Total</strong>
      <strong>${total.toLocaleString('es-CO')}</strong>
    </div>
    {children}
  </aside>
}
