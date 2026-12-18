import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import { ShoppingCart, CircleUserRound, LogOut, LogIn } from 'lucide-react'
export default function Header() {
  const { count } = useCart()
  const { user, logout } = useAuth()
  return <header className="site-header">
    <div className="header-inner">
      <Link to="/" className="brand">
        <span className="brand-mark"><img src="/logo_relatos_de_papel.png" alt="" /></span>
        <span>Relatos <i>de Papel</i></span>
      </Link>
      <nav className="main-nav">
        <NavLink to="/catalogo">Catálogo</NavLink>
        <NavLink to="/novedades">Novedades</NavLink>
      </nav>
      <nav className="user-nav">
        {user ? <>
        <Link to="/perfil"> 
          <CircleUserRound /> Mi cuenta
        </Link>
        <button className="text-button" onClick={logout}> 
          <LogOut /> Salir
        </button></> 
        : 
        <Link to="/login"> 
          <LogIn /> Iniciar sesión
        </Link>}
        <Link to="/carrito" className="cart-link"> 
          <ShoppingCart /> Carrito <span>({count})</span>
        </Link>
      </nav>
    </div>
  </header>
}
