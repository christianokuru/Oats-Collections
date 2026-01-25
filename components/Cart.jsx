'use client'

import { useCart } from '@/context/CartContext'
import { X, Minus, Plus } from 'lucide-react'
import Link from 'next/link'

export default function Cart() {
  const { cart, isOpen, setIsOpen, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart()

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
            <h2 className="text-[#5D4E37] text-2xl font-serif font-light">Your Cart</h2>
            <button
              onClick={() => setIsOpen(false)}
              className="text-[#8B7355] hover:text-[#5D4E37] transition"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {cart.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-[#8B7355]">Your cart is empty</p>
                <button
                  onClick={() => setIsOpen(false)}
                  className="mt-4 text-[#5D4E37] underline text-sm"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {cart.map((item, index) => (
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

                      <div className="flex items-center gap-3 mt-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="w-6 h-6 border border-[#8B7355] flex items-center justify-center text-[#8B7355] hover:bg-[#8B7355] hover:text-white transition disabled:opacity-30 disabled:cursor-not-allowed active:scale-95"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-[#5D4E37] text-sm w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 border border-[#8B7355] flex items-center justify-center text-[#8B7355] hover:bg-[#8B7355] hover:text-white transition active:scale-95"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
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
          {cart.length > 0 && (
            <div className="border-t border-[#D4C4B0] p-6 space-y-4 opacity-0 animate-slide-in" style={{ animationDelay: '200ms' }}>
              <div className="flex justify-between items-center">
                <span className="text-[#5D4E37] font-serif">Subtotal</span>
                <span className="text-[#5D4E37] font-medium">${cartTotal.toFixed(2)}</span>
              </div>
              <p className="text-[#8B7355] text-xs text-center">Shipping calculated at checkout</p>
              <Link
                href="/checkout"
                onClick={() => setIsOpen(false)}
                className="block w-full bg-[#5D4E37] text-white text-center py-4 hover:bg-[#4A3728] transition text-xs tracking-wider active:scale-[0.98]"
              >
                CHECKOUT
              </Link>
              <button
                onClick={clearCart}
                className="block w-full border border-[#8B7355] text-[#8B7355] text-center py-3 hover:bg-[#8B7355] hover:text-white transition text-xs tracking-wider active:scale-[0.98]"
              >
                CLEAR CART
              </button>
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
