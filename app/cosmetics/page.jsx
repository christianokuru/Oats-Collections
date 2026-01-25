import { Suspense } from 'react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import CosmeticsContent from './CosmeticsContent'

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