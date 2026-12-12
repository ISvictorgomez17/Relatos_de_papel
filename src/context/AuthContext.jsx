import { createContext, useContext } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

const AuthContext = createContext(null)
export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage('rp_user', null)
  const login = (email, password) => {
    if (!email.trim() || !password.trim()) return false
    // Autenticación demostrativa para la Actividad 1; no valida contra un backend.
    setUser({ name: 'Lector de Relatos', email })
    return true
  }
  const logout = () => setUser(null)
  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}
export const useAuth = () => useContext(AuthContext)
