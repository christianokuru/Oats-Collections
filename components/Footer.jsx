import { Instagram, Twitter } from 'lucide-react'
import Link from 'next/link'

const footerLinks = {
  cosmetics: ['SKIN COLLECTION', 'HAIR COLLECTION', 'BATH COLLECTION', 'SKIN WELLNESS'],
  help: ['TRACK AN ORDER', 'PROMOTION & EXCHANGES', 'SHIPPING INFO'],
  contact: {
    email: 'hello@brandname.com',
    phone: '+1 000 000 0000',
    address: 'Operating hours are from 7am - 2am EST. | Hours & more, recruiting helpline'
  }
}

const formatCollectionForUrl = (name) => name.toLowerCase().replace(/\s+/g, '-')

export default function Footer() {
  return (
    <footer className="bg-[#F5EDE4] border-t border-[#D4C4B0] py-12 max-md:py-8 max-sm:py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-md:gap-6 max-sm:gap-5 mb-12 max-md:mb-8 max-sm:mb-6">
          <div>
            <h3 className="text-[#5D4E37] text-sm max-sm:text-xs tracking-wider mb-4 max-sm:mb-3 font-medium">COSMETICS</h3>
            <ul className="space-y-2 max-sm:space-y-1.5">
              {footerLinks.cosmetics.map((link) => (
                <li key={link}>
                  <Link
                    href={`/cosmetics?collection=${encodeURIComponent(link)}`}
                    className="text-[#8B7355] text-xs max-sm:text-[0.65rem] hover:text-[#5D4E37] transition"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[#5D4E37] text-sm max-sm:text-xs tracking-wider mb-4 max-sm:mb-3 font-medium">HELP</h3>
            <ul className="space-y-2 max-sm:space-y-1.5">
              {footerLinks.help.map((link) => (
                <li key={link}>
                  <a href="#" className="text-[#8B7355] text-xs max-sm:text-[0.65rem] hover:text-[#5D4E37] transition">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 col-span-2">
            <h3 className="text-[#5D4E37] text-sm max-sm:text-xs tracking-wider mb-4 max-sm:mb-3 font-medium">CONTACT US</h3>
            <div className="space-y-2 max-sm:space-y-1.5 text-[#8B7355] text-xs max-sm:text-[0.65rem]">
              <p>{footerLinks.contact.email}</p>
              <p>{footerLinks.contact.phone}</p>
              <p className="max-w-md">{footerLinks.contact.address}</p>
            </div>

            <div className="mt-6 max-sm:mt-4">
              <h4 className="text-[#5D4E37] text-sm max-sm:text-xs tracking-wider mb-3 max-sm:mb-2 font-medium">SOCIAL MEDIA</h4>
              <div className="flex space-x-4 max-sm:space-x-3">
                <a href="#" className="text-[#8B7355] hover:text-[#5D4E37] transition">
                  <Instagram className="w-5 h-5 max-sm:w-4 max-sm:h-4" />
                </a>
                <a href="#" className="text-[#8B7355] hover:text-[#5D4E37] transition">
                  <Twitter className="w-5 h-5 max-sm:w-4 max-sm:h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#D4C4B0] pt-8 max-md:pt-6 max-sm:pt-4 flex flex-col md:flex-row justify-between items-center max-md:items-start text-xs max-sm:text-[0.65rem] text-[#8B7355]">
          <div className="space-y-2">
            <p>© BODY REPUBLIC. ALL RIGHTS RESERVED</p>
            <p>
              MADE WITH LOVE BY{" "}
              <a href="https://kylva.com" target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-[#5D4E37] transition">KYLVA</a>
            </p>
          </div>
          <div className="flex flex-col md:flex-row md:space-x-6 max-md:space-y-2 mt-4 md:mt-0">
            <a href="#" className="hover:text-[#5D4E37] transition">TERMS & CONDITIONS</a>
            <a href="#" className="hover:text-[#5D4E37] transition">PRIVACY POLICY</a>
          </div>
        </div>
      </div>
    </footer>
  )
}