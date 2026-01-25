import Link from 'next/link'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'About Us | OAT Collection',
  description: 'Learn about OAT Collection - our journey in creating premium oat-based skincare products with natural ingredients for radiant, healthy skin.',
  keywords: ['about oat collection', 'natural skincare brand', 'oat-based products', 'sustainable beauty', 'clean ingredients', 'cruelty-free skincare'],
  openGraph: {
    title: 'About Us | OAT Collection',
    description: 'Learn about OAT Collection - our journey in creating premium oat-based skincare products.',
    url: '/about',
  },
}

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main className="bg-[#F5EDE4] min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 max-md:pt-24 max-sm:pt-20 pb-20 max-md:pb-12 max-sm:pb-8">
          <h1 className="text-[#5D4E37] text-5xl md:text-7xl max-md:text-4xl max-sm:text-3xl font-serif font-light tracking-tight mb-16 max-md:mb-10 max-sm:mb-8">
            About OATS
          </h1>

          <div className="space-y-12 max-md:space-y-8 max-sm:space-y-6">
            <section>
              <p className="text-[#8B7355] text-lg md:text-xl max-sm:text-base leading-relaxed">
                Born from a belief that skincare should be simple, honest, and rooted in nature, OATS creates products that nourish your skin without compromise.
              </p>
            </section>

            <section className="border-t border-[#D4C4B0] pt-12 max-md:pt-8 max-sm:pt-6">
              <h2 className="text-[#5D4E37] text-2xl md:text-3xl max-sm:text-xl font-serif font-light mb-6 max-sm:mb-4">
                Our Philosophy
              </h2>
              <p className="text-[#8B7355] text-base max-sm:text-sm leading-relaxed">
                We believe in the power of oats—a timeless ingredient celebrated for its soothing, protective, and restorative properties. Each product is carefully formulated to deliver visible results while respecting your skin's natural balance.
              </p>
            </section>

            <section className="border-t border-[#D4C4B0] pt-12 max-md:pt-8 max-sm:pt-6">
              <h2 className="text-[#5D4E37] text-2xl md:text-3xl max-sm:text-xl font-serif font-light mb-6 max-sm:mb-4">
                The Oat Collection
              </h2>
              <p className="text-[#8B7355] text-base max-sm:text-sm leading-relaxed mb-4">
                Growing in the OAT collection provides energy, nourishes naturally, protects against sun, and improves the skin looks fresh and revitalized. A complex of essential oils of grapefruit, lemon and mint, be bathed in the line.
              </p>
              <p className="text-[#8B7355] text-base max-sm:text-sm leading-relaxed">
                Every formula is crafted with intention—combining traditional wisdom with modern innovation to create skincare that truly works.
              </p>
            </section>

            <section className="border-t border-[#D4C4B0] pt-12 max-md:pt-8 max-sm:pt-6">
              <h2 className="text-[#5D4E37] text-2xl md:text-3xl max-sm:text-xl font-serif font-light mb-6 max-sm:mb-4">
                Our Commitment
              </h2>
              <div className="grid md:grid-cols-2 gap-8 max-md:gap-6 max-sm:gap-4">
                <div>
                  <h3 className="text-[#5D4E37] text-lg max-sm:text-base font-serif mb-3 max-sm:mb-2">Clean Ingredients</h3>
                  <p className="text-[#8B7355] text-sm max-sm:text-xs leading-relaxed">
                    No harsh chemicals, no artificial fragrances. Just pure, effective ingredients your skin will love.
                  </p>
                </div>
                <div>
                  <h3 className="text-[#5D4E37] text-lg max-sm:text-base font-serif mb-3 max-sm:mb-2">Cruelty-Free</h3>
                  <p className="text-[#8B7355] text-sm max-sm:text-xs leading-relaxed">
                    We never test on animals. Our products are kind to animals and the planet.
                  </p>
                </div>
                <div>
                  <h3 className="text-[#5D4E37] text-lg max-sm:text-base font-serif mb-3 max-sm:mb-2">Sustainable</h3>
                  <p className="text-[#8B7355] text-sm max-sm:text-xs leading-relaxed">
                    Thoughtfully sourced ingredients and eco-conscious packaging.
                  </p>
                </div>
                <div>
                  <h3 className="text-[#5D4E37] text-lg max-sm:text-base font-serif mb-3 max-sm:mb-2">Honest Transparency</h3>
                  <p className="text-[#8B7355] text-sm max-sm:text-xs leading-relaxed">
                    What you see is what you get. No hidden ingredients, no false promises.
                  </p>
                </div>
              </div>
            </section>

            <section className="border-t border-[#D4C4B0] pt-12 max-md:pt-8 max-sm:pt-6 text-center">
              <p className="text-[#5D4E37] text-2xl max-sm:text-xl font-serif font-light mb-8 max-sm:mb-6">
                Ready to discover the difference?
              </p>
              <Link
                href="/"
                className="inline-block border border-[#8B7355] text-[#8B7355] px-12 py-4 max-sm:px-8 max-sm:py-3 hover:bg-[#8B7355] hover:text-white transition text-xs max-sm:text-[0.65rem] tracking-wider"
              >
                SHOP THE COLLECTION
              </Link>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}