import Link from 'next/link'

const products = [
  { id: 1, image: '/products/product1.png' },
  { id: 2, image: '/products/product2.png' },
  { id: 3, image: '/products/product3.png' },
  { id: 4, image: '/products/product4.png' },
  { id: 5, image: '/products/product5.png' }
]

export default function ProductGrid() {
  return (
    <section className="bg-[#F5EDE4] py-20 max-md:py-12 max-sm:py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 max-md:gap-6 items-center">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6 max-md:gap-4 max-sm:gap-3 flex-1 w-full">
          {products.map((product, idx) => (
            <div
              key={product.id}
              className={`${idx === 0 ? 'row-span-2' : ''} bg-[#E8DFD5] rounded-none overflow-hidden relative group cursor-pointer hover:shadow-lg transition max-sm:aspect-square md:aspect-auto lg:aspect-auto`}
            >
              <img
                src={product.image}
                alt={`Product ${product.id}`}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
            </div>
          ))}
        </div>

        <div className="bg-[#E8DFD5] rounded-full p-12 max-md:p-8 max-sm:p-6 text-center max-w-md w-full">
          <h3 className="text-[#5D4E37] text-3xl max-md:text-2xl max-sm:text-xl font-serif mb-4 max-sm:mb-3">OAT collection</h3>
          <p className="text-[#8B7355] text-xs max-sm:text-[0.65rem] mb-6 max-sm:mb-4">
            A complex of essential oils of grapefruit, lemon and mint, included in the line
          </p>
          <Link href="/cosmetics" className="border border-[#8B7355] text-[#8B7355] px-8 py-3 max-sm:px-6 max-sm:py-2.5 hover:bg-[#8B7355] hover:text-white transition text-sm max-sm:text-xs tracking-wider inline-block text-center">
            SHOP NOW
          </Link>
        </div>
      </div>
    </section>
  )
}