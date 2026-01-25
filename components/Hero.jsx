import Link from 'next/link'

export default function Hero() {
  return (
    <section className="bg-[#F5EDE4] py-36 max-md:py-20 max-sm:py-28 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex max-md:flex-col justify-between items-start max-md:gap-8">
          <p className="text-[#8B7355] text-[0.71rem] tracking-wide max-w-xs max-md:max-w-full max-sm:text-[0.65rem]">
            Growing in the OAT collection provides energy, nourishes naturally, protects against sun, and improves the skin looks fresh and revitalized
          </p>

          <div className="relative max-md:mx-auto">
            <h1 className="text-[#5D4E37] text-7xl md:text-8xl lg:text-[10rem] max-md:text-5xl max-sm:text-[43px] font-serif font-light tracking-tight leading-none text-center absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 whitespace-nowrap">
              OAT COLLECTION
            </h1>
            
            <div className="bg-[#E8DFD5] w-80 h-80 md:w-96 md:h-96 max-md:w-72 max-md:h-72 max-sm:w-60 max-sm:h-60 shrink-0">
              <img 
                src="/Hero4.png" 
                alt="Oat Collection Products" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="w-80 max-md:hidden" />
        </div>

        <div className="flex max-md:flex-col justify-between items-end max-md:items-start max-md:gap-6 max-md:mt-8">
          <Link href="/cosmetics" className="border border-[#8B7355] text-[#8B7355] px-8 py-3 hover:bg-[#8B7355] hover:text-white transition text-xs tracking-wider max-sm:px-6 max-sm:py-2.5 max-sm:text-[0.65rem] inline-block text-center">
            SHOP NOW
          </Link>

          <p className="text-[#8B7355] text-[0.71rem] leading-relaxed max-w-xs text-right max-md:text-left max-md:max-w-full max-sm:text-[0.65rem]">
            A complex of essential oils of grapefruit, lemon and mint, be bathed in the line
          </p>
        </div>
      </div>
    </section>
  )
}