import Navigation from '../components/Navigation'
import Hero from '../components/Hero'
import ProductGrid from '../components/ProductGrid'
import Bestsellers from '../components/Bestsellers'
import Newsletter from '../components/Newsletter'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <main className="bg-[#F5EDE4]">
      <Navigation />
      <Hero />
      <ProductGrid />
      <Bestsellers />
      <Newsletter />
      <Footer />
    </main>
  )
}