import { createContext, useContext, useState } from "react"

export type CartItem = {
  name: string
  price: number
  qty: number
  image?: string
  color?: string
}

type CartContextType = {
  cart: CartItem[]
  addToCart: (item: Omit<CartItem, "qty"> & { qty?: number }) => void
  increaseQty: (index: number) => void
  decreaseQty: (index: number) => void
  removeItem: (index: number) => void
  clearCart: () => void
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
}

const CartContext = createContext<CartContextType | null>(null)

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([])
  const [isOpen, setIsOpen] = useState(false)

  const addToCart = (item: Omit<CartItem, "qty"> & { qty?: number }) => {
    const quantityToAdd = item.qty || 1
    setCart(prev => {
      const exist = prev.find(p => p.name === item.name && p.color === item.color)
      if (exist) {
        return prev.map(p =>
          (p.name === item.name && p.color === item.color) ? { ...p, qty: p.qty + quantityToAdd } : p
        )
      }
      return [...prev, { ...item, qty: quantityToAdd }]
    })
    setIsOpen(true)
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increaseQty: i =>
          setCart(c => c.map((it, idx) => idx === i ? { ...it, qty: it.qty + 1 } : it)),
        decreaseQty: i =>
          setCart(c =>
            c
              .map((it, idx) =>
                idx === i ? { ...it, qty: it.qty - 1 } : it
              )
              .filter(it => it.qty > 0)
          ),
        removeItem: i => setCart(c => c.filter((_, idx) => idx !== i)),
        clearCart: () => setCart([]),
        isOpen,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be inside CartProvider")
  return ctx
}
