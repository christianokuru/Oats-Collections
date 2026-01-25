'use client'

import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Subscribed:', email)
    setEmail('')
  }

  return (
    <section className="bg-[#F5EDE4] py-20 max-md:py-12 max-sm:py-8 px-4 sm:px-6 lg:px-8 max-lg:pb-36 max-md:pb-24 max-sm:pb-16">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-[#5D4E37] text-3xl md:text-6xl max-md:text-4xl max-sm:text-2xl font-serif font-light mb-20 max-md:mb-12 max-sm:mb-8 leading-tight">
          Subscribe to our newsletter and get a<br className="max-sm:hidden" />
          <span className="max-sm:inline sm:hidden"> </span>10% discount on your first order
        </h2>

        <div className="mt-8 max-md:mt-6 max-sm:mt-4 max-w-md mx-auto">
          <div className="relative">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleSubmit(e)
                }
              }}
              placeholder="YOUR E-MAIL"
              required
              className="w-full px-6 max-sm:px-4 py-4 max-sm:py-3 bg-transparent border-b-2 border-[#D4C4B0] text-[#5D4E37] placeholder-[#A89583] focus:outline-none focus:border-[#8B7355] transition text-sm max-sm:text-xs tracking-wider"
            />
            <button
              onClick={handleSubmit}
              className="absolute right-0 top-1/2 -translate-y-1/2 text-[#8B7355] hover:text-[#5D4E37] transition text-2xl max-sm:text-xl"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}