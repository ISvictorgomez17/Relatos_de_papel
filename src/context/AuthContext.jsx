import { createContext, useContext, useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

const AuthContext = createContext(null)
export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage('rp_user', null)
  const [accounts, setAccounts] = useState([])
  const login = (email, password) => {
    if (!email.trim() || !password.trim()) return false
    // Autenticación demostrativa para la Actividad 1; no valida contra un backend.
    const account = accounts.find(item => item.email.toLowerCase() === email.trim().toLowerCase())
    setUser({ name: account?.name || 'Lector de Relatos', email: email.trim() })
    return true
  }
  const register = (name, email, password) => {
    const normalizedEmail = email.trim().toLowerCase()
    if (!name.trim() || !normalizedEmail || !password.trim()) return false
    if (accounts.some(item => item.email.toLowerCase() === normalizedEmail) || user?.email?.toLowerCase() === normalizedEmail) return false

    const account = { name: name.trim(), email: email.trim() }
    setAccounts(current => [...current, account])
    setUser(account)
    return true
  }
  const logout = () => setUser(null)
  const updateProfile = profile => setUser(current => current ? { ...current, ...profile } : current)
  return <AuthContext.Provider value={{ user, login, register, logout, updateProfile }}>{children}</AuthContext.Provider>
}
export const useAuth = () => useContext(AuthContext)
