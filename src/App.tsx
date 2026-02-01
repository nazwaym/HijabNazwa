import Header from "./components/layout/Header"
import Footer from "./components/layout/Footer"
import Hero from "./components/sections/Hero"
import Features from "./components/sections/Features"
import Testimonial from "./components/sections/Testimonials"
import CTA from "./components/sections/CTA"
import { CartProvider } from "./context/CartContext"
import Gallery from "./components/sections/Gallery"
import CartButton from "./components/cart/CartButton"
import CartDrawer from "./components/cart/CartDrawer"

const App = () => {
  return (
    <CartProvider>
      <div className="font-sans text-gray-800">
        {/* HEADER */}
        <Header />

        {/* MAIN CONTENT */}
        <main>
          <Hero />
          <Features />
          <Gallery />
          <Testimonial />
          <CTA />
          <Footer />
          <CartButton />
  <CartDrawer />
        </main>
      </div>
    </CartProvider>
  )
}

export default App
