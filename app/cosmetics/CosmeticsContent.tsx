'use client'

import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Heart, Plus, Filter, X } from 'lucide-react'
import { products, collections } from '@/lib/data'
import { useCart } from '@/context/CartContext'
import { useFavorites } from '@/context/FavoritesContext'

export default function CosmeticsContent() {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get('collection')
  const [selectedCollection, setSelectedCollection] = useState(initialCategory || 'ALL')
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const { addToCart } = useCart()
  const { toggleFavorite, isFavorite } = useFavorites()

  // Inject animation styles
  useEffect(() => {
    if (!document.getElementById('cosmetics-animations')) {
      const style = document.createElement('style')
      style.id = 'cosmetics-animations'
      style.textContent = `
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-in-left {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
        .animate-slide-in-left {
          animation: slide-in-left 0.3s ease-out;
        }
      `
      document.head.appendChild(style)
    }
  }, [])

  const filteredProducts = useMemo(() => {
    if (selectedCollection === 'ALL') return products
    return products.filter(product => product.collection === selectedCollection)
  }, [selectedCollection])

  const productCount = filteredProducts.length

  const handleCollectionSelect = (collection: string) => {
    setSelectedCollection(collection)
    setIsFilterOpen(false)
  }

  return (
    <main className="bg-[#F5EDE4] px-4 sm:px-6 lg:px-8 pb-20 max-md:pb-12 max-sm:pb-8">
      <div className="max-w-7xl mx-auto pt-32 max-md:pt-24 max-sm:pt-20">
        <h1 className="text-[#5D4E37] text-4xl md:text-5xl max-sm:text-3xl font-serif font-light mb-12 max-md:mb-8 max-sm:mb-6">Cosmetics</h1>

        {/* Mobile Filter Button */}
        <button
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className="md:hidden max-sm:border max-sm:border-[#D4C4B0] max-sm:p-2 mb-6 flex items-center gap-2 text-[#8B7355] hover:text-[#5D4E37] transition text-sm"
        >
          <Filter className="w-4 h-4" />
          Filter by Collection
        </button>

        <div className="flex gap-12 max-md:gap-0">
          {/* Desktop Sidebar */}
          <aside className="w-64 shrink-0 max-md:hidden">
            <div className="sticky top-24">
              <h2 className="text-[#5D4E37] text-sm tracking-wider mb-6 font-medium">COLLECTIONS</h2>
              <ul className="space-y-3">
                <li>
                  <button
                    onClick={() => setSelectedCollection('ALL')}
                    className={`text-xs tracking-wider transition ${
                      selectedCollection === 'ALL'
                        ? 'text-[#5D4E37] font-medium'
                        : 'text-[#8B7355] hover:text-[#5D4E37]'
                    }`}
                  >
                    ALL PRODUCTS ({products.length})
                  </button>
                </li>
                {collections.map((collection) => {
                  const count = products.filter(p => p.collection === collection).length
                  return (
                    <li key={collection}>
                      <button
                        onClick={() => setSelectedCollection(collection)}
                        className={`text-xs tracking-wider transition ${
                          selectedCollection === collection
                            ? 'text-[#5D4E37] font-medium'
                            : 'text-[#8B7355] hover:text-[#5D4E37]'
                        }`}
                      >
                        {collection} ({count})
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          </aside>

          {/* Mobile Filter Overlay */}
          {isFilterOpen && (
            <div className="md:hidden fixed inset-0 bg-black/50 z-40 animate-fade-in" onClick={() => setIsFilterOpen(false)}>
              <div className="fixed left-0 top-0 bottom-0 w-64 bg-[#F5EDE4] p-6 shadow-xl animate-slide-in-left" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-[#5D4E37] text-sm tracking-wider font-medium">COLLECTIONS</h2>
                  <button onClick={() => setIsFilterOpen(false)}>
                    <X className="w-5 h-5 text-[#8B7355]" />
                  </button>
                </div>
                <ul className="space-y-3">
                  <li>
                    <button
                      onClick={() => handleCollectionSelect('ALL')}
                      className={`text-xs tracking-wider transition ${
                        selectedCollection === 'ALL'
                          ? 'text-[#5D4E37] font-medium'
                          : 'text-[#8B7355] hover:text-[#5D4E37]'
                      }`}
                    >
                      ALL PRODUCTS ({products.length})
                    </button>
                  </li>
                  {collections.map((collection) => {
                    const count = products.filter(p => p.collection === collection).length
                    return (
                      <li key={collection}>
                        <button
                          onClick={() => handleCollectionSelect(collection)}
                          className={`text-xs tracking-wider transition ${
                            selectedCollection === collection
                              ? 'text-[#5D4E37] font-medium'
                              : 'text-[#8B7355] hover:text-[#5D4E37]'
                          }`}
                        >
                          {collection} ({count})
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>
          )}

          {/* Products Grid */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-8 max-sm:mb-6">
              <h2 className="text-[#5D4E37] text-xl max-sm:text-lg font-serif">
                {selectedCollection === 'ALL' ? 'All Products' : selectedCollection}
              </h2>
              <span className="text-[#8B7355] text-sm max-sm:text-xs">{productCount} products</span>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-20 max-sm:py-12">
                <p className="text-[#8B7355] max-sm:text-sm">No products found in this collection.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-md:gap-4 max-sm:gap-3">
                {filteredProducts.map((product) => (
                  <Link key={product.id} href={`/product/${product.id}`}>
                    <div className="group">
                      <div className="relative bg-[#E8DFD5] rounded-none overflow-hidden aspect-4/5">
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
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
