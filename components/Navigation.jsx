'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Search as SearchIcon, Heart, ShoppingBag, Menu, X } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { useFavorites } from '@/context/FavoritesContext'
import { useSearch } from '@/context/SearchContext'
import Cart from './Cart'
import Favorites from './Favorites'
import Search from './Search'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const { setIsOpen: openCart, cartCount } = useCart()
  const { setIsOpen: openFavorites, favoritesCount } = useFavorites()
  const { setIsOpen: openSearch } = useSearch()

  return (
    <nav className="fixed top-0 w-full bg-[#F5EDE4] z-50 border-b border-[#D4C4B0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-20 max-sm:h-16">
          <div className="hidden md:flex space-x-18">
            <Link href="/cosmetics" className="text-[#8B7355] hover:text-[#5D4E37] transition text-[0.71rem] tracking-wider">COSMETICS</Link>
            <Link href="/about" className="text-[#8B7355] hover:text-[#5D4E37] transition text-[0.71rem] tracking-wider">ABOUT</Link>
            <Link href="/contact" className="text-[#8B7355] hover:text-[#5D4E37] transition text-[0.71rem] tracking-wider">CONTACTS</Link>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="w-6 h-6 max-sm:w-5 max-sm:h-5 text-[#8B7355]" /> : <Menu className="w-6 h-6 max-sm:w-5 max-sm:h-5 text-[#8B7355]" />}
            </button>
          </div>

          <div className="absolute left-1/2 transform -translate-x-1/2">
            <Link href="/" className="text-3xl max-md:text-2xl max-sm:text-xl font-serif text-[#5D4E37]">OATS</Link>
          </div>

          <div className="flex items-center space-x-6 max-md:space-x-4 max-sm:space-x-3">
            <button onClick={() => openSearch(true)} className="text-[#8B7355] hover:text-[#5D4E37] transition">
              <SearchIcon className="w-5 h-5 max-sm:w-4 max-sm:h-4" />
            </button>
            <button
              onClick={() => openFavorites(true)}
              className="relative text-[#8B7355] hover:text-[#5D4E37] transition"
            >
              <Heart className="w-5 h-5 max-sm:w-4 max-sm:h-4" />
              {favoritesCount > 0 && (
                <span className="absolute -top-2 -right-2 max-sm:-top-1 max-sm:-right-1 bg-[#5D4E37] text-white text-[10px] max-sm:text-[8px] w-5 h-5 max-sm:w-4 max-sm:h-4 rounded-full flex items-center justify-center">
                  {favoritesCount}
                </span>
              )}
            </button>
            <button
              onClick={() => openCart(true)}
              className="relative text-[#8B7355] hover:text-[#5D4E37] transition"
            >
              <ShoppingBag className="w-5 h-5 max-sm:w-4 max-sm:h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 max-sm:-top-1 max-sm:-right-1 bg-[#5D4E37] text-white text-[10px] max-sm:text-[8px] w-5 h-5 max-sm:w-4 max-sm:h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-[#F5EDE4] border-t border-[#D4C4B0]">
          <div className="px-4 py-4 max-sm:py-6 space-y-3 max-sm:space-y-7">
            <Link href="/cosmetics" className="block text-[#8B7355] hover:text-[#5D4E37] text-sm max-sm:text-xs tracking-wider">COSMETICS</Link>
            <Link href="/about" className="block text-[#8B7355] hover:text-[#5D4E37] text-sm max-sm:text-xs tracking-wider">ABOUT</Link>
            <Link href="/contact" className="block text-[#8B7355] hover:text-[#5D4E37] text-sm max-sm:text-xs tracking-wider">CONTACTS</Link>
          </div>
        </div>
      )}
      <Search />
      <Favorites />
      <Cart />
    </nav>
  )
}