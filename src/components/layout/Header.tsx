import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"

const Header = () => {
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "features", "gallery", "testimonials"]
      const current = sections.find(section => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          // Check if the top of the section is near the top of the viewport
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      if (current) {
        setActiveSection(current)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "features", label: "Keunggulan" },
    { id: "gallery", label: "Koleksi" },
    { id: "testimonials", label: "Testimoni" },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-pink-100">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* LOGO */}
        <h1 className="text-2xl font-bold tracking-tight">
          <span className="text-pink-600 font-black">Hijab</span>{" "}
          <span className="font-serif text-gray-800">Nazwa</span>
        </h1>

        {/* NAV DESKTOP */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-bold">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`relative py-2 transition-all duration-300 ${activeSection === link.id ? "text-pink-600 scale-110" : "text-gray-500 hover:text-pink-400"
                }`}
            >
              {link.label}
              {activeSection === link.id && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-pink-600 rounded-full animate-pulse" />
              )}
            </a>
          ))}
        </nav>

        {/* BUTTON MOBILE */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-xl bg-pink-50 text-pink-600 hover:bg-pink-100 transition-colors"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* NAV MOBILE */}
      {open && (
        <div className="md:hidden bg-white border-t border-pink-100 px-8 py-8 space-y-6 text-base font-bold">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setOpen(false)}
              className={`block transition-colors ${activeSection === link.id ? "text-pink-600 pl-4 border-l-4 border-pink-600" : "text-gray-600"
                }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}

export default Header
