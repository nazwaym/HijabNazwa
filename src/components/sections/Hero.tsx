import { motion } from "framer-motion"
import heroImage from "../../assets/images/hero-hijab.jpg"

const Hero = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-pink-50 to-purple-50"
    >
      <div className="container mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* TEXT */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold leading-tight text-gray-800"
          >
            <span className="block font-serif bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent italic">
              Temukan Keanggunanmu
            </span>
            <span className="block mt-2">
              Dalam Setiap Balutan
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-6 text-gray-600 text-lg max-w-md leading-relaxed"
          >
            Koleksi hijab modern dengan desain elegan, nyaman digunakan,
            dan cocok untuk berbagai aktivitas harian.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-10 flex flex-col sm:flex-row gap-5"
          >
            <motion.a
              whileHover={{ scale: 1.05, boxShadow: "0 20px 25px -5px rgb(244 114 182 / 0.4)" }}
              whileTap={{ scale: 0.95 }}
              href="#gallery"
              className="px-10 py-4 rounded-2xl text-white font-bold bg-gradient-to-r from-pink-500 to-purple-600 shadow-xl shadow-pink-200 transition-all text-center"
            >
              Lihat Koleksi
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05, backgroundColor: "rgba(244, 114, 182, 0.05)" }}
              whileTap={{ scale: 0.95 }}
              href="#features"
              className="px-10 py-4 rounded-2xl border-2 border-pink-200 text-pink-600 font-bold transition-all text-center"
            >
              Kenapa HijabNazwa?
            </motion.a>
          </motion.div>
        </motion.div>

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative group"
        >
          <motion.div
            animate={{
              y: [0, -20, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative z-10"
          >
            <img
              src={heroImage}
              alt="Hijab Nazwa Collection"
              className="w-full max-w-md mx-auto rounded-[3rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)] border-8 border-white group-hover:border-pink-50 transition-colors duration-500"
            />
          </motion.div>

          {/* DECORATIVE ELEMENTS */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-10 -right-10 w-40 h-40 bg-pink-200/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-10 -left-10 w-60 h-60 bg-purple-200/20 rounded-full blur-3xl"
          />
        </motion.div>
      </div>

      {/* BACKGROUND ACCENTS */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 left-10 w-2 h-2 bg-pink-400 rounded-full opacity-20" />
        <div className="absolute top-1/2 right-20 w-3 h-3 bg-purple-400 rounded-full opacity-20" />
        <div className="absolute bottom-20 left-1/3 w-4 h-4 bg-pink-300 rounded-full opacity-10" />
      </div>
    </section>
  )
}

export default Hero
