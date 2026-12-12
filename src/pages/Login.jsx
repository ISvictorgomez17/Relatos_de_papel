import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
export default function Login() {
  const [email,setEmail] = useState('lector@relatos.com')
  const [password,setPassword] = useState('lectura123')
  const [error,setError] = useState('')
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  if (user) return <Navigate to="/perfil" replace/>
  const submit = e => { e.preventDefault(); if (login(email,password)) navigate(location.state?.from || '/perfil'); else setError('Completa el correo y la contraseña.') }
  return <section className="auth-section"><div className="auth-card"><span className="eyebrow">QUÉ BUENO TENERTE AQUÍ</span><h1>Bienvenido de nuevo</h1><p>Inicia sesión para consultar tu cuenta y tus pedidos.</p><form onSubmit={submit} className="form-stack"><label>Correo electrónico<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label><label>Contraseña<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></label>{error && <p className="error-note">{error}</p>}<button className="button" type="submit">Iniciar sesión</button></form><small className="helper-text">Acceso demostrativo para la actividad: utiliza cualquier correo y contraseña no vacíos.</small></div></section>
}
