import { Link } from 'react-router-dom'
export default function NotFound() { return <section className="empty-state"><span className="eyebrow">404</span><h1>Esta página no está en nuestro estante.</h1><Link to="/" className="button">Volver al inicio</Link></section> }
