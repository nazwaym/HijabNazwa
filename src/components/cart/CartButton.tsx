import { useCart } from "../../context/CartContext"

const CartButton = () => {
  const { cart, openCart } = useCart()
  const totalQty = cart.reduce((s, i) => s + i.qty, 0)

  if (totalQty === 0) return null

  return (
    <button
      onClick={openCart}
      className="fixed bottom-6 right-6 z-50
      w-14 h-14 rounded-full
      bg-gradient-to-r from-pink-500 to-purple-500
      text-white text-xl shadow-lg"
    >
      🛒
      <span className="absolute -top-1 -right-1
        bg-white text-pink-600 text-xs font-bold
        w-6 h-6 rounded-full flex items-center justify-center">
        {totalQty}
      </span>
    </button>
  )
}

export default CartButton
