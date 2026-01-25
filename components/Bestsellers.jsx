'use client'

import Link from 'next/link'
import { Heart, Plus } from 'lucide-react'
import { products } from '@/lib/data'
import { useCart } from '@/context/CartContext'
import { useFavorites } from '@/context/FavoritesContext'

export default function Bestsellers() {
  const { addToCart } = useCart()
  const { toggleFavorite, isFavorite } = useFavorites()

  return (
    <section className="bg-[#F5EDE4] py-20 max-md:py-12 max-sm:py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex max-sm:flex-col justify-between items-center max-sm:items-start mb-12 max-md:mb-8 max-sm:mb-6 max-sm:gap-3">
          <h2 className="text-[#5D4E37] text-4xl md:text-7xl max-md:text-5xl max-sm:text-3xl font-serif font-light">Bestsellers</h2>
          <Link href="/cosmetics" className="text-[#8B7355] text-xs max-sm:text-[0.65rem] tracking-wider hover:text-[#5D4E37] transition">
            CHOOSE BY SKIN NEEDS →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-md:gap-4 max-sm:gap-3">
          {products.map((product) => (
            <Link key={product.id} href={`/product/${product.id}`}>
              <div className="group">
                <div className="relative bg-[#E8DFD5] rounded-none overflow-hidden aspect-3/5 max-sm:aspect-4/5 cursor-pointer hover:shadow-lg transition">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />

                  <button
                    onClick={(e) => {
                      e.preventDefault()
                      toggleFavorite(product)
                    }}
                    className="absolute top-4 max-sm:top-2 right-4 max-sm:right-2 bg-white/80 rounded-full p-2 max-sm:p-1.5 hover:bg-white transition active:scale-90"
                  >
                    <Heart
                      className={`w-4 h-4 max-sm:w-3 max-sm:h-3 ${isFavorite(product.id) ? 'fill-[#5D4E37] text-[#5D4E37]' : 'text-[#8B7355]'}`}
                    />
                  </button>

                  <div className="absolute bottom-0 left-0 right-0 p-4 max-sm:p-2 text-center space-y-2 max-sm:space-y-1 bg-linear-to-t from-[#4A3728]/90 to-transparent">
                    <h3 className="text-white text-[15px] max-sm:text-xs font-semibold tracking-wide font-serif">{product.name}</h3>
                    <p className="text-white font-medium max-sm:text-sm">{product.price}</p>
                    <button
                      onClick={(e) => {
                        e.preventDefault()
                        addToCart(product)
                      }}
                      className="mx-auto flex items-center justify-center w-7 h-7 max-sm:w-6 max-sm:h-6 border border-white text-white rounded-full hover:bg-white hover:text-black transition"
                    >
                      <Plus className="w-3 h-3 max-sm:w-2.5 max-sm:h-2.5" />
                    </button>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}