import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaLeaf,
  FaCheckCircle,
  FaPalette,
  FaHandsHelping,
  FaBolt,
  FaGift
} from "react-icons/fa";

const features = [
  {
    icon: <FaLeaf size={28} className="text-pink-500" />,
    title: "Material Pilihan",
    desc: "Kami hanya menggunakan bahan yang adem, ringan, dan nyaman dipakai seharian tanpa gerah.",
  },
  {
    icon: <FaCheckCircle size={28} className="text-purple-500" />,
    title: "Jahitan Rapi & Presisi",
    desc: "Setiap hijab melalui quality control untuk memastikan hasil yang rapi dan tahan lama.",
  },
  {
    icon: <FaPalette size={28} className="text-pink-500" />,
    title: "Warna Eksklusif",
    desc: "Koleksi warna kami disesuaikan dengan tone kulit dan tren fashion terkini.",
  },
  {
    icon: <FaHandsHelping size={28} className="text-purple-500" />,
    title: "Custom & Konsultasi",
    desc: "Bingung pilih warna atau model? Admin kami siap bantu via WhatsApp.",
  },
  {
    icon: <FaBolt size={28} className="text-pink-500" />,
    title: "Fast Response",
    desc: "Respon cepat, ramah, dan informatif agar kamu nyaman berbelanja.",
  },
  {
    icon: <FaGift size={28} className="text-purple-500" />,
    title: "Packaging Elegan",
    desc: "Dikemas rapi dan estetik, cocok untuk hadiah maupun koleksi pribadi.",
  },
];

const Features = () => {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="features" className="py-28 bg-gradient-to-b from-pink-50 to-white">
      <div className="container mx-auto px-6">
        {/* TITLE */}
        <div className="max-w-2xl mb-20 text-center mx-auto">
          <h3 className="text-4xl font-bold text-gray-900 leading-tight">
            Detail Kecil,{" "}
            <span className="font-serif bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              Kualitas Besar
            </span>
          </h3>
          <p className="mt-6 text-gray-600 text-lg">
            Kami percaya kualitas terlihat dari hal-hal yang sering terlewat.
          </p>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-10">
          {features.map((item, i) => (
            <motion.div
              key={i}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              className={`relative p-8 border border-gray-200 rounded-3xl cursor-pointer
                hover:shadow-2xl transition-all duration-500
                ${active === i ? "bg-gradient-to-r from-pink-50 to-purple-50 scale-105" : "bg-white"}`}
              whileHover={{ y: -10 }}
            >
              {/* ICON */}
              <motion.div
                className="mb-4"
                animate={{ scale: active === i ? 1.2 : 1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {item.icon}
              </motion.div>

              <motion.h4
                className="text-xl font-semibold text-gray-900 mb-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                {item.title}
              </motion.h4>

              <motion.p
                className="text-gray-600 leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.15 }}
              >
                {item.desc}
              </motion.p>

              {/* HOVER ACCENT */}
              {active === i && (
                <motion.div
                  className="absolute bottom-0 left-0 w-full h-1 rounded-b-3xl bg-gradient-to-r from-pink-500 to-purple-500"
                  layoutId="underline"
                  transition={{ duration: 0.3 }}
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
