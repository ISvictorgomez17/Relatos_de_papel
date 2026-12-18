import { Link } from 'react-router-dom'
export default function Footer() {
  return <footer className="site-footer">
    <div className="footer-inner">
      <Link to="/">Relatos de Papel</Link>
      <span>Historias que merecen ser descubiertas.</span>
      <Link to="/catalogo">Explorar libros</Link>
    </div>
  </footer>
}
  