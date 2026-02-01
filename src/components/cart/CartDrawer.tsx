import { useCart } from "../../context/CartContext"
import { X } from "lucide-react"

const CartDrawer = () => {
  const {
    cart,
    isOpen,
    closeCart,
    increaseQty,
    decreaseQty,
    removeItem,
  } = useCart()

  const total = cart.reduce((a, b) => a + b.price * b.qty, 0)

  const waText = encodeURIComponent(
    `Halo Ka, saya mau pesan kerudung di HijabNazwa:\n\n${cart
      .map((c, i) => `${i + 1}. ${c.name}\n   - Warna: ${c.color}\n   - Jumlah: ${c.qty}x\n   - Harga: Rp${(c.price * c.qty).toLocaleString("id-ID")}`)
      .join("\n\n")}\n\nTotal Keseluruhan: Rp${total.toLocaleString("id-ID")}\n\nTerima kasih!`
  )

  return (
    <div
      className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white shadow-2xl z-50 transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "translate-x-full"
        }`}
    >
      <div className="p-6 flex justify-between items-center bg-white border-b">
        <h3 className="text-xl font-bold text-pink-600">Keranjang Belanja</h3>
        <button
          onClick={closeCart}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-pink-50 text-pink-600 hover:bg-pink-100 transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      <div className="px-6 py-4 space-y-6 overflow-y-auto h-[calc(100vh-220px)]">
        {cart.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-pink-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-pink-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <p className="text-gray-400 font-medium">Keranjang masih kosong</p>
          </div>
        ) : (
          cart.map((item, i) => (
            <div key={i} className="flex gap-4 items-center bg-white p-2 rounded-2xl hover:bg-pink-50/30 transition-colors border border-transparent hover:border-pink-100">
              <img
                src={item.image}
                className="w-20 h-20 rounded-xl object-cover shadow-sm border border-pink-50"
              />
              <div className="flex-1 min-w-0">
                <p className="font-bold text-gray-800 truncate text-lg">{item.name}</p>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs bg-pink-100 text-pink-600 px-2 py-0.5 rounded-full font-bold">
                    {item.color}
                  </span>
                </div>
                <p className="text-pink-600 font-extrabold">
                  Rp{item.price.toLocaleString("id-ID")}
                </p>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-3 bg-gray-100 rounded-full px-2 py-1 scale-90 -ml-2">
                    <button
                      onClick={() => decreaseQty(i)}
                      className="w-7 h-7 flex items-center justify-center rounded-full bg-white shadow-sm text-gray-600 hover:text-pink-600 transition-colors"
                    >
                      −
                    </button>
                    <span className="font-bold text-gray-800 w-4 text-center">{item.qty}</span>
                    <button
                      onClick={() => increaseQty(i)}
                      className="w-7 h-7 flex items-center justify-center rounded-full bg-white shadow-sm text-gray-600 hover:text-pink-600 transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(i)}
                    className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-all"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-6 bg-white border-t-2 border-pink-50 space-y-4 shadow-[0_-10px_20px_rgba(0,0,0,0.02)]">
        <div className="flex justify-between items-center bg-pink-50/50 p-4 rounded-2xl">
          <span className="text-gray-500 font-bold uppercase text-xs tracking-widest">Total Bayar</span>
          <span className="font-black text-pink-600 text-2xl tracking-tight">
            Rp{total.toLocaleString("id-ID")}
          </span>
        </div>
        <a
          href={cart.length > 0 ? `https://wa.me/6281234567890?text=${waText}` : "#"}
          target={cart.length > 0 ? "_blank" : "_self"}
          rel="noopener noreferrer"
          className={`group flex items-center justify-center gap-3 w-full py-4 rounded-2xl font-black text-lg text-white transition-all shadow-xl ${cart.length > 0
            ? "bg-gradient-to-r from-pink-500 to-purple-600 hover:scale-[1.02] active:scale-95 shadow-pink-200"
            : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
        >
          <span>Pesan ke WhatsApp</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </a>
      </div>
    </div>
  )
}

export default CartDrawer
