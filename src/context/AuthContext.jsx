import { createContext, useContext } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

const AuthContext = createContext(null)

async function hashPassword(password, salt) {
  const encoded = new TextEncoder().encode(`${salt}:${password}`)
  const digest = await crypto.subtle.digest('SHA-256', encoded)
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('')
}

function createSalt() {
  const bytes = crypto.getRandomValues(new Uint8Array(16))
  return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('')
}

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage('rp_user', null)
  const [accounts, setAccounts] = useLocalStorage('rp_accounts', [])
  const activeUser = user && accounts.some(account =>
    account.email.toLowerCase() === user.email?.toLowerCase() && account.salt && account.passwordHash
  ) ? user : null
  const login = async (email, password) => {
    if (!email.trim() || !password.trim()) return false
    const account = accounts.find(item => item.email.toLowerCase() === email.trim().toLowerCase())
    if (!account) return false
    const passwordHash = await hashPassword(password, account.salt)
    if (passwordHash !== account.passwordHash) return false

    setUser({ name: account.name, email: account.email, ...(account.profile || {}) })
    return true
  }
  const register = async (name, email, password) => {
    const normalizedEmail = email.trim().toLowerCase()
    if (!name.trim() || !normalizedEmail || !password.trim()) return false
    if (accounts.some(item => item.email.toLowerCase() === normalizedEmail)) return false

    const salt = createSalt()
    const account = {
      name: name.trim(),
      email: email.trim(),
      salt,
      passwordHash: await hashPassword(password, salt),
    }
    setAccounts(current => [...current, account])
    setUser({ name: account.name, email: account.email })
    return true
  }
  const logout = () => setUser(null)
  const updateProfile = profile => {
    setUser(current => current ? { ...current, ...profile } : current)
    setAccounts(current => current.map(account =>
      account.email.toLowerCase() === user?.email?.toLowerCase()
        ? { ...account, profile: { ...(account.profile || {}), ...profile } }
        : account
    ))
  }
  return <AuthContext.Provider value={{ user: activeUser, login, register, logout, updateProfile }}>{children}</AuthContext.Provider>
}
export const useAuth = () => useContext(AuthContext)
