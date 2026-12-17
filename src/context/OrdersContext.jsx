import { createContext, useContext } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { initialOrders } from '../data/orders'

const OrdersContext = createContext(null)

export function OrdersProvider({ children }) {
  const [orders, setOrders] = useLocalStorage('rp_orders', initialOrders)

  const addOrder = ({ user, items, total }) => {
    const order = {
      id: `RP-${Date.now()}`,
      customerEmail: user.email.trim().toLowerCase(),
      customerName: user.name,
      date: new Date().toISOString(),
      status: 'En preparación',
      total,
      items: items.map(({ title, author, format, price, quantity }) => ({
        title,
        author,
        format,
        price,
        quantity,
      })),
    }

    setOrders(current => [...current, order])
  }

  return <OrdersContext.Provider value={{ orders, addOrder }}>{children}</OrdersContext.Provider>
}

export const useOrders = () => useContext(OrdersContext)
