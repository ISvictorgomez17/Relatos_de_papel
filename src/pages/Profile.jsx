import { initialOrders } from '../data/orders'
import { useAuth } from '../context/AuthContext'
export default function Profile() {
  const { user } = useAuth()
  return <section className="section-block"><div className="page-intro"><span className="eyebrow">ESPACIO PERSONAL</span><h1>Mi cuenta</h1><p>Tu rincón de lectura en Relatos de Papel.</p></div><div className="profile-card"><div className="avatar">{user?.name?.charAt(0) || 'L'}</div><div><h2>{user?.name}</h2><p>{user?.email}</p></div></div><div className="section-heading"><h2>Mis últimos pedidos</h2><span className="result-count">Últimos cinco</span></div><div className="orders-list">{initialOrders.slice(0,5).map(order=><article className="order-card" key={order.id}><div><span className="eyebrow">PEDIDO {order.id}</span><h3>{order.items.join(' · ')}</h3><p>Fecha: {order.date}</p></div><div className="order-meta"><span className={`status ${order.status==='Entregado'?'status-done':''}`}>{order.status}</span><strong>${order.total.toLocaleString('es-CO')}</strong></div></article>)}</div></section>
}
