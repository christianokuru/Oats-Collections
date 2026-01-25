import { Suspense } from 'react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import CosmeticsContent from './CosmeticsContent'

export const metadata = {
  title: 'Shop All Products | OAT Collection',
  description: 'Browse our complete collection of premium oat-based skincare products. From moisturizers to serums, find your perfect natural beauty routine.',
  keywords: ['skincare products', 'oat skincare collection', 'natural beauty products', 'moisturizers', 'serums', 'lip care', 'toners', 'sun protection'],
  openGraph: {
    title: 'Shop All Products | OAT Collection',
    description: 'Browse our complete collection of premium oat-based skincare products.',
    url: '/cosmetics',
  },
}

export default function CosmeticsPage() {
  return (
    <>
      <Navigation />
      <Suspense fallback={<div className="min-h-screen bg-[#F5EDE4]" />}>
        <CosmeticsContent />
      </Suspense>
      <Footer />
    </>
  )
}