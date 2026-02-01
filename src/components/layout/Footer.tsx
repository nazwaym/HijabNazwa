// src/components/layout/Footer.tsx
import type { ReactNode } from "react";
import { FaInstagram, FaShoppingBag, FaStore } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#FCE7F3]">
      {/* TOP DECOR LINE */}
      <div className="h-1 w-full bg-gradient-to-r from-pink-400 via-pink-500 to-rose-400" />

      {/* MAIN FOOTER */}
      <div className="container mx-auto px-6 py-20 grid gap-16 md:grid-cols-[2fr_1fr_1fr_1.2fr]">

        {/* BRAND */}
        <div>
          <h2 className="text-3xl font-serif font-bold text-pink-700 mb-4">
            Hijab Nazwa
          </h2>
          <p className="text-gray-600 leading-relaxed max-w-md">
            Brand hijab lokal yang menghadirkan koleksi elegan, nyaman,
            dan berkualitas untuk menemani setiap langkah perempuan Indonesia.
          </p>

          <div className="mt-6 flex gap-3">
            <SocialIcon icon={<FaInstagram />} url="https://instagram.com" />
            <SocialIcon icon={<FaShoppingBag />} url="https://shopee.co.id" />
            <SocialIcon icon={<FaStore />} url="https://tokopedia.com" />
          </div>
        </div>

        {/* MENU */}
        <div>
          <h5 className="text-sm font-bold uppercase tracking-widest text-pink-600 mb-5">
            Menu
          </h5>
          <ul className="space-y-3 text-gray-600 text-sm">
            {["Home", "Koleksi", "Testimoni", "Order"].map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="hover:text-pink-600 transition"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* SUPPORT */}
       
        {/* CONTACT */}
        <div>
          <h5 className="text-sm font-bold uppercase tracking-widest text-pink-600 mb-5">
            Kontak
          </h5>
          <ul className="space-y-3 text-gray-600 text-sm">
            <li>
              WhatsApp <br />
              <a
                href="https://wa.me/6285722326891"
                className="font-semibold text-gray-800 hover:text-pink-600 transition"
              >
                0857-2232-6891
              </a>
            </li>
            <li>
              Email <br />
              <a
                href="mailto:hijabnazwa@gmail.com"
                className="font-semibold text-gray-800 hover:text-pink-600 transition"
              >
                hijabnazwa@gmail.com
              </a>
            </li>
            <li className="text-gray-500">Indonesia</li>
          </ul>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-pink-200 py-5 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Hijab Nazwa — Crafted with love 🤍
      </div>
    </footer>
  );
};

// =======================
// Social Icon Button
// =======================
interface SocialIconProps {
  icon: ReactNode;
  url: string;
}

const SocialIcon = ({ icon, url }: SocialIconProps) => (
  <a
    href={url}
    target="_blank"
    rel="noopener noreferrer"
    className="w-10 h-10 rounded-full flex items-center justify-center
               bg-white text-pink-600 shadow-md
               hover:bg-pink-600 hover:text-white
               transition-all"
  >
    {icon}
  </a>
);

export default Footer;
