import { createContext, useContext, useEffect, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { books } from '../data/books'

const CartContext = createContext(null)

function limitCartToStock(items) {
  const remainingByBook = new Map()

  return items.flatMap(item => {
    const book = books.find(candidate => candidate.id === item.bookId)
    if (!book || !book.available || book.stock <= 0) return []

    const remaining = remainingByBook.has(book.id) ? remainingByBook.get(book.id) : book.stock
    if (remaining <= 0) return []

    const quantity = Math.min(Math.max(1, Math.floor(item.quantity)), remaining)
    remainingByBook.set(book.id, remaining - quantity)
    return [{ ...item, quantity }]
  })
}

export function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage('rp_cart', [])
  useEffect(() => {
    const limitedItems = limitCartToStock(items)
    if (JSON.stringify(limitedItems) !== JSON.stringify(items)) setItems(limitedItems)
  }, [items, setItems])

  const addItem = (book, format, requestedQuantity = 1) => {
    if (!book.available || book.stock <= 0) return false
    const price = format === 'Físico' ? book.physicalPrice : book.digitalPrice
    const key = `${book.id}-${format}`
    const currentBookQuantity = items
      .filter(item => item.bookId === book.id)
      .reduce((sum, item) => sum + item.quantity, 0)
    const quantity = Math.min(Math.max(1, Math.floor(requestedQuantity)), book.stock - currentBookQuantity)
    if (quantity <= 0) return false

    setItems(current => {
      const found = current.find(item => item.key === key)
      return found
        ? current.map(item => item.key === key ? { ...item, quantity: item.quantity + quantity } : item)
        : [...current, { key, bookId: book.id, title: book.title, author: book.author, format, price, quantity }]
    })
    return true
  }
  const removeItem = key => setItems(current => current.filter(item => item.key !== key))
  const changeQuantity = (key, quantity) => setItems(current => current.map(item => {
    if (item.key !== key) return item
    const book = books.find(candidate => candidate.id === item.bookId)
    if (!book || !book.available || book.stock <= 0) return item
    const otherBookQuantity = current
      .filter(candidate => candidate.bookId === item.bookId && candidate.key !== key)
      .reduce((sum, candidate) => sum + candidate.quantity, 0)
    const maxQuantity = Math.max(1, book.stock - otherBookQuantity)
    return { ...item, quantity: Math.min(maxQuantity, Math.max(1, Math.floor(quantity))) }
  }))
  const maxQuantity = key => {
    const item = items.find(candidate => candidate.key === key)
    const book = books.find(candidate => candidate.id === item?.bookId)
    if (!item || !book || !book.available) return 0
    const otherBookQuantity = items
      .filter(candidate => candidate.bookId === item.bookId && candidate.key !== key)
      .reduce((sum, candidate) => sum + candidate.quantity, 0)
    return Math.max(1, book.stock - otherBookQuantity)
  }
  const clearCart = () => setItems([])
  const total = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items])
  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  return <CartContext.Provider value={{ items, addItem, removeItem, changeQuantity, maxQuantity, clearCart, total, count }}>{children}</CartContext.Provider>
}
export const useCart = () => useContext(CartContext)
