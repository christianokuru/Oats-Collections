'use client'

import { useState, useEffect, useRef } from 'react'
import { useSearch } from '@/context/SearchContext'
import { X, Search as SearchIcon } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { products } from '@/lib/data'

export default function Search() {
  const { isOpen, setIsOpen } = useSearch()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const timeoutRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    timeoutRef.current = setTimeout(() => {
      setDebouncedQuery(query)
    }, 300)

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [query])

  useEffect(() => {
    if (debouncedQuery.trim() === '') {
      setResults([])
      return
    }

    const searchTerm = debouncedQuery.toLowerCase()
    const filtered = products.filter(product =>
      product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm) ||
      product.collection.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm)
    )
    setResults(filtered)
  }, [debouncedQuery])

  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setDebouncedQuery('')
      setResults([])
      // Focus input after sidebar opens
      setTimeout(() => {
        inputRef.current?.focus()
      }, 100)
    }
  }, [isOpen])

  const isSearching = query.trim() !== '' && debouncedQuery.trim() === ''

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
            <h2 className="text-[#5D4E37] text-2xl font-serif font-light">Search</h2>
            <button
              onClick={() => setIsOpen(false)}
              className="text-[#8B7355] hover:text-[#5D4E37] transition"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Search Input */}
          <div className="p-6 border-b border-[#D4C4B0]">
            <div className="relative">
              <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#8B7355] w-5 h-5" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-12 pr-4 py-3 bg-white border border-[#D4C4B0] text-[#5D4E37] placeholder:text-[#8B7355] focus:outline-none focus:border-[#8B7355] transition"
              />
            </div>
          </div>

          {/* Search Results */}
          <div className="flex-1 overflow-y-auto">
            {isSearching ? (
              <div className="p-6 text-center">
                <p className="text-[#8B7355]">Searching...</p>
              </div>
            ) : debouncedQuery.trim() === '' ? (
              <div className="p-6 text-center">
                <p className="text-[#8B7355]">Start typing to search...</p>
              </div>
            ) : results.length === 0 ? (
              <div className="p-6 text-center">
                <p className="text-[#8B7355]">No products found</p>
              </div>
            ) : (
              <div className="p-6 space-y-4">
                <p className="text-[#8B7355] text-sm">{results.length} {results.length === 1 ? 'result' : 'results'} found</p>
                {results.map((product) => (
                  <Link
                    key={product.id}
                    href={`/product/${product.id}`}
                    onClick={() => setIsOpen(false)}
                    className="flex gap-4 p-4 bg-white border border-[#D4C4B0] hover:border-[#8B7355] transition group"
                  >
                    <div className="w-20 h-20 bg-[#E8DFD5] flex-shrink-0 overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-[#5D4E37] font-serif text-sm group-hover:underline">{product.name}</h3>
                      <p className="text-[#8B7355] text-xs mt-1">{product.category}</p>
                      <p className="text-[#5D4E37] text-sm mt-2">{product.price}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
