'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { useCart } from '@/context/CartContext'

export default function CheckoutSuccessPage() {
  const { clearCart } = useCart()

  useEffect(() => {
    // Clear the cart after successful payment
    clearCart()
    // Clear stored checkout info
    localStorage.removeItem('checkout-info')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <Navigation />
      <main className="bg-[#F5EDE4] min-h-screen flex items-center justify-center py-32 px-4">
        <div className="text-center max-w-md">
          <div className="text-[#5D4E37] text-8xl font-serif mb-6">✓</div>
          <h1 className="text-[#5D4E37] text-4xl font-serif mb-4">Order Confirmed</h1>
          <p className="text-[#8B7355] mb-2">Thank you for your purchase!</p>
          <p className="text-[#8B7355] text-sm mb-8">A confirmation email has been sent to your email address.</p>
          <Link
            href="/"
            className="inline-block border border-[#8B7355] text-[#8B7355] px-8 py-3 hover:bg-[#8B7355] hover:text-white transition text-sm tracking-wider"
          >
            RETURN HOME
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
