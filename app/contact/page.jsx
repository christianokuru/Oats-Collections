'use client'

import { useState } from 'react'
import Link from 'next/link'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setSubmitted(true)

    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <>
      <Navigation />
      <main className="bg-[#F5EDE4] min-h-screen">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          <h1 className="text-[#5D4E37] text-5xl md:text-7xl font-serif font-light tracking-tight mb-6">
            Contact Us
          </h1>
          <p className="text-[#8B7355] text-lg mb-12 max-sm:text-xs">
            Have a question? We'd love to hear from you.
          </p>

          {submitted ? (
            <div className="bg-[#E8DFD5] border border-[#8B7355] rounded-none p-8 text-center">
              <div className="text-[#5D4E37] text-6xl font-serif mb-4">✓</div>
              <h2 className="text-[#5D4E37] text-2xl font-serif font-light mb-2">Thank You</h2>
              <p className="text-[#8B7355]">Your message has been sent. We'll get back to you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-[#5D4E37] text-sm font-serif mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full bg-[#E8DFD5] border ${errors.name ? 'border-red-400' : 'border-[#D4C4B0]'} text-[#5D4E37] px-4 py-3 focus:outline-none focus:border-[#8B7355] transition`}
                />
                {errors.name && (
                  <p className="text-red-400 text-xs mt-1">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-[#5D4E37] text-sm font-serif mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full bg-[#E8DFD5] border ${errors.email ? 'border-red-400' : 'border-[#D4C4B0]'} text-[#5D4E37] px-4 py-3 focus:outline-none focus:border-[#8B7355] transition`}
                />
                {errors.email && (
                  <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="subject" className="block text-[#5D4E37] text-sm font-serif mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={`w-full bg-[#E8DFD5] border ${errors.subject ? 'border-red-400' : 'border-[#D4C4B0]'} text-[#5D4E37] px-4 py-3 focus:outline-none focus:border-[#8B7355] transition`}
                />
                {errors.subject && (
                  <p className="text-red-400 text-xs mt-1">{errors.subject}</p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="block text-[#5D4E37] text-sm font-serif mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className={`w-full bg-[#E8DFD5] border ${errors.message ? 'border-red-400' : 'border-[#D4C4B0]'} text-[#5D4E37] px-4 py-3 focus:outline-none focus:border-[#8B7355] transition resize-none`}
                />
                {errors.message && (
                  <p className="text-red-400 text-xs mt-1">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full border border-[#8B7355] text-[#8B7355] px-8 py-4 hover:bg-[#8B7355] hover:text-white transition text-xs tracking-wider disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}

          <div className="mt-16 pt-8 border-t border-[#D4C4B0]">
            <h2 className="text-[#5D4E37] text-xl font-serif font-light mb-4">Other Ways to Reach Us</h2>
            <div className="space-y-2 text-[#8B7355] max-sm:text-xs">
              <p>Email: hello@oats.com</p>
              <p>Phone: +1 (555) 123-4567</p>
              <p>Hours: Mon - Fri, 9am - 6pm WAT</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
