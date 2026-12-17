import { useAuth } from '../context/AuthContext'
import { useOrders } from '../context/OrdersContext'
import { useState } from 'react'

const profileFields = [
  { name: 'name', label: 'Nombre completo', placeholder: 'Escribe tu nombre y apellido', autoComplete: 'name' },
  { name: 'address', label: 'Dirección', placeholder: 'Ej. Calle 10 # 20-30', autoComplete: 'street-address' },
  { name: 'postalCode', label: 'Código postal', placeholder: 'Escribe tu código postal', autoComplete: 'postal-code' },
  { name: 'phone', label: 'Teléfono', placeholder: 'Incluye el indicativo de tu país', autoComplete: 'tel', type: 'tel' },
  { name: 'birthDate', label: 'Fecha de nacimiento', placeholder: 'DD/MM/AAAA', autoComplete: 'bday' },
  { name: 'age', label: 'Edad', placeholder: 'Escribe tu edad', type: 'number' },
  { name: 'gender', label: 'Género', placeholder: 'Escribe tu género' },
  { name: 'country', label: 'País', placeholder: 'Escribe tu país', autoComplete: 'country-name' },
  { name: 'department', label: 'Departamento', placeholder: 'Escribe tu departamento' },
  { name: 'city', label: 'Ciudad', placeholder: 'Escribe tu ciudad', autoComplete: 'address-level2' },
]

export default function Profile() {
  const { user, updateProfile } = useAuth()
  const { orders } = useOrders()
  const userOrders = orders
    .filter(order => order.customerEmail === user?.email?.trim().toLowerCase())
    .sort((first, second) => new Date(second.date) - new Date(first.date))
    .slice(0, 5)
  const [values, setValues] = useState(() => Object.fromEntries(profileFields.map(field => [field.name, user?.[field.name] || ''])))
  const [saved, setSaved] = useState(false)

  const updateField = event => {
    const { name, value } = event.target
    setValues(current => ({ ...current, [name]: value }))
    setSaved(false)
  }

  const saveProfile = event => {
    event.preventDefault()
    updateProfile(values)
    setSaved(true)
  }

  return <section className="section-block">
    <div className="page-intro"><span className="eyebrow">ESPACIO PERSONAL</span><h1>Mi cuenta</h1><p>Tu rincón de lectura en Relatos de Papel.</p></div>
    <div className="profile-card"><div className="avatar">{user?.name?.charAt(0) || 'L'}</div><div><h2>{user?.name}</h2><p>{user?.email}</p></div></div>
    <section className="profile-form-section" aria-labelledby="profile-form-heading">
      <div className="section-heading"><h2 id="profile-form-heading">Datos personales</h2></div>
      <form className="profile-form" onSubmit={saveProfile}>
        {profileFields.map(field => <label className="profile-field" key={field.name} htmlFor={`profile-${field.name}`}>
          <span>{field.label}</span>
          <input id={`profile-${field.name}`} name={field.name} type={field.type || 'text'} placeholder={field.placeholder} autoComplete={field.autoComplete} value={values[field.name]} onChange={updateField} />
        </label>)}
        <div className="profile-form-actions"><button className="button" type="submit">Guardar cambios</button>{saved && <span className="profile-saved" role="status">Datos actualizados.</span>}</div>
      </form>
    </section>
    <div className="section-heading"><h2>Mis últimos pedidos</h2><span className="result-count">Últimos cinco</span></div>
    <div className="orders-list">{userOrders.length ? userOrders.map(order=><article className="order-card" key={order.id}><div><span className="eyebrow">PEDIDO {order.id}</span><h3>{order.items.map(item => `${item.title} (${item.format}) × ${item.quantity}`).join(' · ')}</h3><p>Fecha: {new Intl.DateTimeFormat('es-CO', { dateStyle: 'medium' }).format(new Date(order.date))}</p></div><div className="order-meta"><span className={`status ${order.status==='Entregado'?'status-done':''}`}>{order.status}</span><strong>${order.total.toLocaleString('es-CO')}</strong></div></article>) : <p className="empty-state">Aún no tienes pedidos realizados.</p>}</div>
  </section>
}
