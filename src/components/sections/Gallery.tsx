import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useCart } from "../../context/CartContext"
import { X } from "lucide-react"

import parisImg from "../../assets/images/features/paris.jpg"
import cerutyImg from "../../assets/images/features/ceruty.jpg"
import voalImg from "../../assets/images/features/voal.jpeg"
import kaosImg from "../../assets/images/features/pashminakaos.jpg"

const products = [
  {
    image: cerutyImg,
    name: "Pasmina Ceruty",
    price: 30000,
    description:
      "Bahan ceruty baby doll yang jatuh, bertekstur pasir halus, dan sangat elegan untuk acara formal maupun harian.",
  },
  {
    image: kaosImg,
    name: "Pasmina Kaos",
    price: 50000,
    description:
      "Material kaos rayon premium yang super adem, menyerap keringat, dan stretch. Cocok untuk tampilan kasual yang nyaman.",
  },
  {
    image: parisImg,
    name: "Hijab Segi Empat Premium",
    price: 35000,
    description:
      "Bahan paris premium yang lebih tebal dari paris biasa, tegak di dahi, dan tidak menerawang.",
  },
  {
    image: voalImg,
    name:"Pasmina Voal",
    price: 50000,
    description:
      "Bahan voal ultrafine yang sangat lembut, tidak denging di telinga, dan sangat mudah dibentuk.",
  },
]

const colorOptions = [
  "Putih", "Hitam", "Abu-abu",
  "Cokelat", "Cokelat Muda", "Cokelat Tua",
  "Beige", "Cream", "Krem",
  "Merah", "Maroon", "Burgundy",
  "Pink", "Soft Pink", "Hot Pink",
  "Orange", "Peach",
  "Kuning", "Mustard",
  "Hijau", "Olive", "Tosca", "Emerald",
  "Biru", "Baby Blue", "Navy", "Royal Blue",
  "Ungu", "Lavender", "Lilac",
]

const Gallery = () => {
  const { addToCart } = useCart()
  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const [tempColor, setTempColor] = useState("")
  const [qty, setQty] = useState(1)
  const [active, setActive] = useState<number | null>(null)

  const openModal = (product: any) => {
    setSelectedProduct(product)
    setTempColor("")
    setQty(1)
  }

  const closeModal = () => {
    setSelectedProduct(null)
    setTempColor("")
  }

  const handleConfirm = () => {
    if (!tempColor) {
      alert("Silakan pilih warna terlebih dahulu!")
      return
    }

    addToCart({
      name: selectedProduct.name,
      price: selectedProduct.price,
      image: selectedProduct.image,
      color: tempColor,
      qty,
    })

    closeModal()
  }

  return (
    <section id="gallery" className="py-24 bg-pink-50">
      <div className="container mx-auto px-6">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h3 className="text-3xl md:text-5xl font-bold text-gray-800">
            Produk{" "}
            <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              Terlaris
            </span>
          </h3>
          <p className="mt-4 text-gray-600 text-lg">
            Koleksi hijab favorit pilihan pelanggan dengan pilihan warna lengkap
          </p>
        </motion.div>

        {/* GRID */}
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3 items-stretch">
          {products.map((item, i) => (
            <motion.div
              key={i}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className={`rounded-[2.5rem] border transition-all duration-500
              flex flex-col h-full
              ${active === i
                ? "bg-gradient-to-r from-white to-pink-50 border-pink-200 shadow-2xl"
                : "bg-white border-pink-100 shadow-sm"}`}
            >
              {/* IMAGE */}
              <div className="relative overflow-hidden shrink-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-80 w-full object-cover transition-transform duration-700 hover:scale-110"
                />
              </div>

              {/* CONTENT */}
              <div className="p-8 text-center flex flex-col flex-1">
                <h4 className="font-bold text-xl text-gray-800 mb-3">
                  {item.name}
                </h4>

                {/* DESKRIPSI FULL */}
                <p className="text-gray-500 text-sm leading-relaxed mb-5 flex-1">
                  {item.description}
                </p>

                <p className="text-pink-600 font-bold text-2xl mb-6">
                  Rp{item.price.toLocaleString("id-ID")}
                </p>

                <button
                  onClick={() => openModal(item)}
                  className="w-full py-4 rounded-2xl font-bold text-white
                  bg-gradient-to-r from-pink-500 to-purple-600
                  shadow-lg shadow-pink-200
                  hover:brightness-110 active:scale-95 transition-all"
                >
                  Tambah ke Keranjang
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* MODAL PILIH WARNA */}
      <AnimatePresence>
        {selectedProduct && (
          <>
            <motion.div
              onClick={closeModal}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-[100]"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: "-50%", y: "-40%" }}
              animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
              exit={{ opacity: 0, scale: 0.9, x: "-50%", y: "-40%" }}
              className="fixed top-1/2 left-1/2 w-[90%] max-w-[500px]
              bg-white rounded-[2.5rem] shadow-2xl z-[101]"
            >
              <div className="p-6 border-b flex justify-between items-center">
                <h4 className="font-bold text-xl">Pilih Warna Hijab</h4>
                <button onClick={closeModal}>
                  <X />
                </button>
              </div>

              <div className="p-6 grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[55vh] overflow-y-auto">
                {colorOptions.map((color) => (
                  <button
                    key={color}
                    onClick={() => setTempColor(color)}
                    className={`py-3 rounded-xl text-sm font-bold border-2
                    ${tempColor === color
                      ? "bg-pink-600 border-pink-600 text-white"
                      : "bg-gray-50 border-gray-200 text-gray-600 hover:border-pink-300"}`}
                  >
                    {color}
                  </button>
                ))}
              </div>

              <div className="p-6 border-t">
                <button
                  onClick={handleConfirm}
                  className="w-full py-4 rounded-2xl font-bold text-white
                  bg-gradient-to-r from-pink-500 to-purple-600"
                >
                  Konfirmasi Warna
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Gallery
