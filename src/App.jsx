import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import ProtectedRoute from './components/common/ProtectedRoute'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Catalog from './pages/Catalog'
import News from './pages/News'
import BookDetail from './pages/BookDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Profile from './pages/Profile'
import NotFound from './pages/NotFound'
import { books } from './data/books' // Importación de libros desde la carpeta data

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Landing books={books} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/catalogo" element={<Catalog books={books} />} />
        <Route path="/novedades" element={<News books={books} />} />
        <Route path="/libros/:id" element={<BookDetail books={books} />} />
        <Route path="/carrito" element={<Cart />} />
        <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
        <Route path="/perfil" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
