'use client'

import Link from 'next/link'
import { useFavorites } from '@/context/FavoritesContext'
import { useCart } from '@/context/CartContext'
import { X, Heart } from 'lucide-react'

export default function Favorites() {
  const { favorites, isOpen, setIsOpen, removeFromFavorites } = useFavorites()
  const { addToCart } = useCart()

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-50 transition-opacity duration-300 ease-out ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar */}
      <div className={`fixed right-0 top-0 h-full w-full max-w-md bg-[#F5EDE4] z-50 shadow-xl transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-[#D4C4B0]">
            <h2 className="text-[#5D4E37] text-2xl font-serif font-light">Your Favorites</h2>
            <button
              onClick={() => setIsOpen(false)}
              className="text-[#8B7355] hover:text-[#5D4E37] transition"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Favorites Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {favorites.length === 0 ? (
              <div className="text-center py-12">
                <Heart className="w-12 h-12 text-[#8B7355] mx-auto mb-4" />
                <p className="text-[#8B7355]">Your favorites list is empty</p>
                <p className="text-[#8B7355] text-sm mt-2">Save items you love</p>
              </div>
            ) : (
              <div className="space-y-6">
                {favorites.map((item, index) => (
                  <div
                    key={item.id}
                    className="flex gap-4 opacity-0 animate-slide-in"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <Link
                      href={`/product/${item.id}`}
                      onClick={() => setIsOpen(false)}
                      className="w-20 h-20 bg-[#E8DFD5] flex-shrink-0 overflow-hidden block"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </Link>
                    <div className="flex-1">
                      <Link href={`/product/${item.id}`} onClick={() => setIsOpen(false)}>
                        <h3 className="text-[#5D4E37] font-serif text-sm hover:underline">{item.name}</h3>
                      </Link>
                      <p className="text-[#8B7355] text-sm">{item.price}</p>

                      <div className="flex gap-2 mt-3">
                        <button
                          onClick={() => addToCart(item)}
                          className="text-xs border border-[#8B7355] text-[#8B7355] px-3 py-1 hover:bg-[#8B7355] hover:text-white transition active:scale-95"
                        >
                          Add to Cart
                        </button>
                        <button
                          onClick={() => removeFromFavorites(item.id)}
                          className="text-xs text-[#8B7355] px-2 py-1 hover:text-[#5D4E37] transition active:scale-90"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromFavorites(item.id)}
                      className="text-[#8B7355] hover:text-[#5D4E37] transition self-start active:scale-90"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {favorites.length > 0 && (
            <div className="border-t border-[#D4C4B0] p-6 opacity-0 animate-slide-in" style={{ animationDelay: '200ms' }}>
              <p className="text-[#8B7355] text-sm text-center">
                {favorites.length} {favorites.length === 1 ? 'item' : 'items'} saved
              </p>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-in {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-slide-in {
          animation: slide-in 0.4s ease-out forwards;
        }
      `}</style>
    </>
  )
}
