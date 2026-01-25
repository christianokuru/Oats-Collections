'use client'

import { use } from 'react'
import Link from 'next/link'
import { products } from '@/lib/data'
import { useCart } from '@/context/CartContext'
import { useFavorites } from '@/context/FavoritesContext'
import { Heart, Plus, Minus } from 'lucide-react'
import { useState } from 'react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { ProductSchema } from '@/components/structured-data/ProductSchema'
import { BreadcrumbSchema } from '@/components/structured-data/BreadcrumbSchema'

export default function ProductPage({ params }) {
  const { id } = use(params)
  const product = products.find(p => p.id === parseInt(id))
  const { addToCart } = useCart()
  const { toggleFavorite, isFavorite } = useFavorites()
  const [quantity, setQuantity] = useState(1)

  if (!product) {
    return (
      <>
        <Navigation />
        <main className="bg-[#F5EDE4] min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-[#5D4E37] text-4xl font-serif mb-4">Product Not Found</h1>
            <Link href="/" className="text-[#8B7355] hover:text-[#5D4E37] underline">
              Return Home
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product)
    }
  }

  return (
    <>
      <ProductSchema product={product} />
      <BreadcrumbSchema items={[
        { name: 'Home', url: '/' },
        { name: product.name, url: `/product/${product.id}` }
      ]} />
      <Navigation />
      <main className="bg-[#F5EDE4] min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          {/* Breadcrumb */}
          <nav className="mb-8 text-sm">
            <Link href="/" className="text-[#8B7355] hover:text-[#5D4E37]">Home</Link>
            <span className="text-[#8B7355] mx-2">/</span>
            <span className="text-[#5D4E37]">{product.name}</span>
          </nav>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Product Image */}
            <div className="bg-[#E8DFD5] aspect-square">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              <span className="text-[#8B7355] text-xs tracking-wider mb-2">{product.category}</span>
              <h1 className="text-[#5D4E37] text-4xl md:text-5xl font-serif font-light mb-4">{product.name}</h1>
              <p className="text-[#8B7355] text-2xl mb-6">{product.price}</p>

              <p className="text-[#8B7355] leading-relaxed mb-8">{product.fullDescription}</p>

              {/* Quantity Selector */}
              <div className="flex items-center gap-4 mb-8">
                <span className="text-[#5D4E37] text-sm">Quantity:</span>
                <div className="flex items-center border border-[#8B7355]">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 text-[#8B7355] hover:bg-[#E8DFD5] transition"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-2 text-[#5D4E37] min-w-[50px] text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 text-[#8B7355] hover:bg-[#E8DFD5] transition"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-4 mb-8">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-[#5D4E37] text-white py-4 hover:bg-[#4A3728] transition text-xs tracking-wider"
                >
                  ADD TO CART
                </button>
                <button
                  onClick={() => toggleFavorite(product)}
                  className={`w-14 border ${isFavorite(product.id) ? 'border-[#5D4E37]' : 'border-[#8B7355]'} flex items-center justify-center transition`}
                >
                  <Heart
                    className={`w-5 h-5 ${isFavorite(product.id) ? 'fill-[#5D4E37] text-[#5D4E37]' : 'text-[#8B7355]'}`}
                  />
                </button>
              </div>

              {/* Product Details */}
              <div className="border-t border-[#D4C4B0] pt-6 space-y-4">
                <div>
                  <h3 className="text-[#5D4E37] font-serif mb-1">Size</h3>
                  <p className="text-[#8B7355] text-sm">{product.size}</p>
                </div>
                <div>
                  <h3 className="text-[#5D4E37] font-serif mb-1">Skin Type</h3>
                  <p className="text-[#8B7355] text-sm">{product.skinType}</p>
                </div>
                <div>
                  <h3 className="text-[#5D4E37] font-serif mb-1">Ingredients</h3>
                  <p className="text-[#8B7355] text-sm">{product.ingredients}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          <section className="mt-20">
            <h2 className="text-[#5D4E37] text-3xl font-serif font-light mb-8">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {products
                .filter(p => p.id !== product.id)
                .slice(0, 4)
                .map(relatedProduct => (
                  <Link key={relatedProduct.id} href={`/product/${relatedProduct.id}`}>
                    <div className="group cursor-pointer">
                      <div className="bg-[#E8DFD5] aspect-square mb-4 overflow-hidden">
                        <img
                          src={relatedProduct.image}
                          alt={relatedProduct.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        />
                      </div>
                      <h3 className="text-[#5D4E37] text-sm font-serif mb-1">{relatedProduct.name}</h3>
                      <p className="text-[#8B7355] text-sm">{relatedProduct.price}</p>
                    </div>
                  </Link>
                ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
