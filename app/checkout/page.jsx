'use client'

import { useCart } from '@/context/CartContext'
import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { toast } from 'sonner'

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart()
  const router = useRouter()
  const [isProcessing, setIsProcessing] = useState(false)

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
  })

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const isFormValid = () => {
    return Object.values(formData).every(value => value.trim() !== '')
  }

  const handleCheckout = async () => {
    // Validate form
    if (!isFormValid()) {
      toast.error('Please fill in all required fields')
      return
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address')
      return
    }

    setIsProcessing(true)

    try {
      // Store customer info for later use (could be sent to backend)
      localStorage.setItem('checkout-info', JSON.stringify(formData))

      // Create Stripe checkout session
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ items: cart }),
      })

      const { url } = await response.json()

      if (url) {
        // Redirect to Stripe Checkout
        window.location.href = url
      } else {
        throw new Error('Failed to create checkout session')
      }
    } catch (error) {
      console.error('Checkout error:', error)
      toast.error('Something went wrong. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  if (cart.length === 0) {
    return (
      <>
        <Navigation />
        <main className="bg-[#F5EDE4] min-h-screen flex items-center justify-center py-32 px-4">
          <div className="text-center">
            <h1 className="text-[#5D4E37] text-4xl font-serif mb-4">Your cart is empty</h1>
            <Link href="/" className="text-[#8B7355] hover:text-[#5D4E37] underline">
              Continue Shopping
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navigation />
      <main className="bg-[#F5EDE4] min-h-screen py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-[#5D4E37] text-4xl md:text-5xl font-serif font-light mb-12">Checkout</h1>

          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3 space-y-8">
              {/* Shipping Info */}
              <section className="bg-white/50 p-6">
                <h2 className="text-[#5D4E37] text-xl font-serif mb-6">Contact & Shipping Information</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#8B7355] text-xs mb-2">First Name *</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full bg-[#E8DFD5] border border-[#D4C4B0] px-4 py-3 focus:outline-none focus:border-[#8B7355]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#8B7355] text-xs mb-2">Last Name *</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full bg-[#E8DFD5] border border-[#D4C4B0] px-4 py-3 focus:outline-none focus:border-[#8B7355]"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[#8B7355] text-xs mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-[#E8DFD5] border border-[#D4C4B0] px-4 py-3 focus:outline-none focus:border-[#8B7355]"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[#8B7355] text-xs mb-2">Address *</label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full bg-[#E8DFD5] border border-[#D4C4B0] px-4 py-3 focus:outline-none focus:border-[#8B7355]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#8B7355] text-xs mb-2">City *</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full bg-[#E8DFD5] border border-[#D4C4B0] px-4 py-3 focus:outline-none focus:border-[#8B7355]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#8B7355] text-xs mb-2">Postal Code *</label>
                    <input
                      type="text"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleInputChange}
                      className="w-full bg-[#E8DFD5] border border-[#D4C4B0] px-4 py-3 focus:outline-none focus:border-[#8B7355]"
                    />
                  </div>
                </div>
              </section>

              {/* Payment Info - Stripe */}
              <section className="bg-white/50 p-6">
                <h2 className="text-[#5D4E37] text-xl font-serif mb-4">Payment</h2>
                <p className="text-[#8B7355] text-sm mb-4">
                  You will be redirected to Stripe's secure checkout to complete your payment.
                </p>
                <div className="flex items-center gap-4 text-[#8B7355] text-sm">
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" fill="#635BFF"/>
                  </svg>
                  <span>Secured by Stripe</span>
                </div>
              </section>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-2">
              <div className="bg-white/50 p-6 sticky top-24">
                <h2 className="text-[#5D4E37] text-xl font-serif mb-6">Order Summary</h2>
                <div className="space-y-4 mb-6">
                  {cart.map(item => (
                    <div key={item.id} className="flex gap-3 items-center">
                      <div className="w-16 h-16 bg-[#E8DFD5] flex-shrink-0 overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="text-[#8B7355] text-sm">{item.name}</p>
                        <p className="text-[#8B7355] text-xs">Qty: {item.quantity}</p>
                      </div>
                      <span className="text-[#5D4E37] text-sm">${(parseFloat(item.price.replace('$', '')) * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-[#D4C4B0] pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#8B7355]">Subtotal</span>
                    <span className="text-[#5D4E37]">${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#8B7355]">Shipping</span>
                    <span className="text-[#5D4E37]">Free</span>
                  </div>
                  <div className="flex justify-between text-lg font-medium pt-2 border-t border-[#D4C4B0]">
                    <span className="text-[#5D4E37]">Total</span>
                    <span className="text-[#5D4E37]">${cartTotal.toFixed(2)}</span>
                  </div>
                </div>
                <button
                  onClick={handleCheckout}
                  disabled={isProcessing}
                  className="w-full mt-6 bg-[#5D4E37] text-white py-4 hover:bg-[#4A3728] transition text-xs tracking-wider disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <>
                      <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      PROCESSING...
                    </>
                  ) : (
                    'PROCEED TO PAYMENT'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
