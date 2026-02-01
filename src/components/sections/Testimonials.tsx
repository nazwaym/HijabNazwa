import { useState } from "react"
import { motion } from "framer-motion"
import customer1 from "../../assets/images/testimonials/customer1.png"
import customer2 from "../../assets/images/testimonials/customer2.png"
import customer3 from "../../assets/images/testimonials/customer3.png"

const testimonials = [
  {
    name: "Aisyah Putri",
    role: "Verified Buyer",
    text: "Masya Allah, pashmina ceruty-nya bener-bener premium! Bahannya jatuh, gampang dibentuk, dan warnanya persis banget sama di foto. Packing-nya juga super rapi dan wangi. Bakal koleksi warna lain sih ini! 😍",
    rating: 5,
    image: customer1,
  },
  {
    name: "Nabila Zaskia",
    role: "Verified Buyer",
    text: "Hijab segi empatnya juara banget! Bahannya tegak di dahi, nggak gampang letoy kalau dipakai seharian. Warnanya juga mewah-mewah banget. Pengirimannya cepet banget cuma sehari udah sampai. Thank you HijabNazwa!",
    rating: 5,
    image: customer2,
  },
  {
    name: "Rani Handayani",
    role: "Verified Buyer",
    text: "Suka banget sama pelayanan dan kualitas produknya. Bahannya adem, nggak bikin budeg, dan bener-bener nyaman buat dipakai kerja atau hangout. Respon adminnya juga ramah banget pas tanya-tanya stock.",
    rating: 5,
    image: customer3,
  },
]

const Testimonial = () => {
  const [active, setActive] = useState<number | null>(null)

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-b from-white to-pink-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h3 className="text-3xl md:text-5xl font-bold text-gray-800">
            Kisah Bahagia{" "}
            <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              Pelanggan
            </span>
          </h3>
          <p className="mt-4 text-gray-600 text-lg">
            Bergabunglah dengan ribuan wanita yang sudah merasakan kenyamanan produk HijabNazwa
          </p>
        </motion.div>

        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3">
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -15 }}
              className={`p-8 rounded-[2.5rem] transition-all duration-500 relative group cursor-pointer border
                ${active === i
                  ? "bg-white border-pink-200 shadow-2xl scale-105"
                  : "bg-white border-pink-50 shadow-sm"}`}
            >
              <div className="absolute top-0 right-10 -translate-y-1/2 opacity-10 group-hover:opacity-30 transition-opacity">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor" className="text-pink-600">
                  <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C15.4647 8 15.017 8.44772 15.017 9V12C15.017 12.5523 14.5693 13 14.017 13H13.017V21H14.017ZM6.017 21L6.017 18C6.017 16.8954 6.91243 16 8.017 16H11.017C11.5693 16 12.017 15.5523 12.017 15V9C12.017 8.44772 11.5693 8 11.017 8H8.017C7.46472 8 7.017 8.44772 7.017 9V12C7.017 12.5523 6.56929 13 6.017 13H5.017V21H6.017Z" />
                </svg>
              </div>

              <div className="flex gap-1 mb-5">
                {[...Array(item.rating)].map((_, idx) => (
                  <motion.svg
                    key={idx}
                    animate={{ scale: active === i ? [1, 1.2, 1] : 1 }}
                    transition={{ delay: idx * 0.1 }}
                    className="w-5 h-5 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </motion.svg>
                ))}
              </div>

              <p className="text-gray-600 mb-10 leading-relaxed italic text-lg relative z-10">“{item.text}”</p>

              <div className="flex items-center gap-5 mt-auto">
                <motion.img
                  animate={{ rotate: active === i ? [0, -5, 5, 0] : 0 }}
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-full object-cover border-4 border-pink-100 shadow-md"
                />
                <div>
                  <h4 className="font-bold text-gray-800 text-lg leading-none mb-1.5">
                    {item.name}
                  </h4>
                  <p className="text-pink-600 text-sm font-bold flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                    {item.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonial
