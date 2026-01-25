'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export default function CheckoutCancelPage() {
  const router = useRouter()

  return (
    <>
      <Navigation />
      <main className="bg-[#F5EDE4] min-h-screen flex items-center justify-center py-32 px-4">
        <div className="text-center max-w-md">
          <div className="text-[#8B7355] text-8xl font-serif mb-6">✕</div>
          <h1 className="text-[#5D4E37] text-4xl font-serif mb-4">Payment Cancelled</h1>
          <p className="text-[#8B7355] mb-8">Your payment was cancelled. Your cart is still available if you'd like to complete your purchase.</p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/"
              className="inline-block border border-[#8B7355] text-[#8B7355] px-8 py-3 hover:bg-[#8B7355] hover:text-white transition text-sm tracking-wider"
            >
              RETURN HOME
            </Link>
            <button
              onClick={() => router.back()}
              className="inline-block bg-[#5D4E37] text-white px-8 py-3 hover:bg-[#4A3728] transition text-sm tracking-wider"
            >
              TRY AGAIN
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
