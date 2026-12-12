import { createContext, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

const CartContext = createContext(null)
export function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage('rp_cart', [])
  const addItem = (book, format) => {
    const price = format === 'Físico' ? book.physicalPrice : book.digitalPrice
    const key = `${book.id}-${format}`
    setItems(current => {
      const found = current.find(item => item.key === key)
      return found
        ? current.map(item => item.key === key ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { key, bookId: book.id, title: book.title, author: book.author, format, price, quantity: 1 }]
    })
  }
  const removeItem = key => setItems(current => current.filter(item => item.key !== key))
  const changeQuantity = (key, quantity) => setItems(current => current.map(item => item.key === key ? { ...item, quantity: Math.max(1, quantity) } : item))
  const clearCart = () => setItems([])
  const total = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items])
  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  return <CartContext.Provider value={{ items, addItem, removeItem, changeQuantity, clearCart, total, count }}>{children}</CartContext.Provider>
}
export const useCart = () => useContext(CartContext)
