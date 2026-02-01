import { motion } from "framer-motion"
import { useCart } from "../../context/CartContext"
import {
  FaWhatsapp,
  FaInstagram,
  FaShoppingBag,
  FaStore,
} from "react-icons/fa"

const CTA = () => {
  const { cart, clearCart } = useCart()

  const total = cart.reduce((a, b) => a + b.price * b.qty, 0)

  const message = cart
    .map((item) => `${item.name}, ${item.qty}x Rp${item.price.toLocaleString("id-ID")}`)
    .join("; ")

  const waText = encodeURIComponent(
    `halo ka saya pesen ini (${message})\n\nTotal: Rp${total.toLocaleString("id-ID")}`
  )

  const waLink = `https://wa.me/6281234567890?text=${waText}`

  return (
    <section className="py-24 bg-pink-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-2 gap-0 bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-pink-100"
        >

          {/* LEFT */}
          <div className="p-12 bg-gradient-to-br from-pink-50 to-purple-50 flex flex-col justify-center">
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-4xl font-bold text-gray-800 mb-6 leading-tight"
            >
              Tertarik dengan <br />
              <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent italic font-serif">
                Koleksi Kami?
              </span>
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-gray-600 mb-10 text-lg leading-relaxed"
            >
              Pesan sekarang atau hubungi kami melalui platform pilihanmu.
              Kami siap membantu Anda memilih hijab yang tepat.
            </motion.p>

            <div className="space-y-4">
              <Benefit
                delay={0.4}
                title="Gratis Ongkir"
                desc="Minimal pembelian Rp150.000"
              />
              <Benefit
                delay={0.5}
                title="Garansi 7 Hari"
                desc="Pengembalian jika ada cacat produk"
              />
              <Benefit
                delay={0.6}
                title="Pembayaran Aman"
                desc="Beragam metode pembayaran tersedia"
              />
            </div>
          </div>

          {/* RIGHT */}
          <div className="p-12 flex flex-col h-full">
            <motion.h4
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl font-bold text-gray-800 mb-8"
            >
              Hubungi Kami
            </motion.h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <ContactButton
                delay={0.1}
                icon={<FaWhatsapp />}
                label="WhatsApp"
                color="green"
                link={waLink}
              />
              <ContactButton
                delay={0.2}
                icon={<FaInstagram />}
                label="Instagram"
                color="pink"
                link="https://instagram.com/nazway_"
              />
              <ContactButton
                delay={0.3}
                icon={<FaShoppingBag />}
                label="Shopee"
                color="orange"
                link="https://shopee.co.id/nazwa_hijab"
              />
              <ContactButton
                delay={0.4}
                icon={<FaStore />}
                label="Tokopedia"
                color="emerald"
                link="https://www.tokopedia.com/nazwa-hijab"
              />
            </div>

            {/* CART */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-10 border-t border-pink-50 pt-8 flex-1 flex flex-col"
            >
              <h5 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-pink-500" />
                Keranjang Belanja
              </h5>

              {cart.length === 0 ? (
                <div className="bg-gray-50 rounded-2xl p-6 text-center border border-dashed border-gray-200">
                  <p className="text-gray-500 text-sm">
                    Belum ada produk dipilih
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  <ul className="text-sm space-y-3 max-h-40 overflow-y-auto pr-2 custom-scrollbar">
                    {cart.map((item, i) => (
                      <li key={i} className="flex justify-between items-center bg-pink-50/50 p-3 rounded-xl border border-pink-100/50">
                        <span className="text-gray-700 font-medium">{item.name} ({item.qty}x)</span>
                        <span className="text-pink-600 font-bold">Rp{item.price.toLocaleString("id-ID")}</span>
                      </li>
                    ))}
                  </ul>

                  <motion.a
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href={waLink}
                    target="_blank"
                    className="flex items-center justify-center gap-2 w-full text-center
                    bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700
                    text-white font-bold py-4 rounded-2xl shadow-lg shadow-emerald-100 transition-all"
                    onClick={clearCart}
                  >
                    <FaWhatsapp size={20} />
                    Checkout via WhatsApp
                  </motion.a>
                </div>
              )}

              <p className="text-xs text-gray-400 mt-8 text-center bg-gray-50 py-3 rounded-xl border border-gray-100">
                Butuh bantuan? Hubungi kami di{" "}
                <span className="text-pink-600 font-bold">
                  0857‑2232‑6891
                </span>
              </p>
            </motion.div>
          </div>

        </motion.div>
      </div>
    </section>
  )
}

export default CTA

/* ==== COMPONENT KECIL ==== */

const Benefit = ({ title, desc, delay }: { title: string; desc: string; delay: number }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    whileHover={{ x: 5 }}
    className="flex items-start gap-4 bg-white p-5 rounded-2xl shadow-sm border border-pink-50 transition-all hover:border-pink-200 hover:shadow-md cursor-default"
  >
    <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-2xl bg-pink-100 text-pink-600 transition-transform group-hover:scale-110">
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
      </svg>
    </div>
    <div>
      <h6 className="font-bold text-gray-800">{title}</h6>
      <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
    </div>
  </motion.div>
)

const ContactButton = ({
  icon,
  label,
  color,
  link,
  delay
}: {
  icon: React.ReactNode
  label: string
  color: string
  link: string
  delay: number
}) => {
  const colors: any = {
    green: "bg-green-50 text-green-600 border-green-100 hover:bg-green-600 hover:text-white hover:border-green-600",
    pink: "bg-pink-50 text-pink-600 border-pink-100 hover:bg-pink-600 hover:text-white hover:border-pink-600",
    orange: "bg-orange-50 text-orange-600 border-orange-100 hover:bg-orange-600 hover:text-white hover:border-orange-600",
    emerald: "bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-600 hover:text-white hover:border-emerald-600",
  }

  return (
    <motion.a
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay }}
      whileHover={{ y: -5, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      href={link}
      target="_blank"
      className={`flex items-center justify-between
      border rounded-[1.25rem] px-5 py-4
      transition-all duration-300 ${colors[color]} font-bold group`}
    >
      <div className="flex items-center gap-3">
        <span className="text-xl transition-transform group-hover:scale-110">{icon}</span>
        <span className="font-bold">{label}</span>
      </div>
      <span className="transition-transform group-hover:translate-x-1">→</span>
    </motion.a>
  )
}
