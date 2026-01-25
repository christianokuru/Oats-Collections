import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { FavoritesProvider } from "@/context/FavoritesContext";
import { SearchProvider } from "@/context/SearchContext";
import { Toaster } from "@/components/ui/sonner";
import { OrganizationSchema } from "@/components/structured-data/OrganizationSchema";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: 'OAT Collection | Natural Beauty & Skincare Products',
    template: '%s | OAT Collection'
  },
  description: 'Discover premium oat-based skincare products. Natural, nourishing beauty for all skin types. Shop moisturizers, serums, lip care & more.',
  keywords: ['oat skincare', 'natural beauty', 'organic skincare', 'moisturizer', 'serum', 'lip care', 'skincare products', 'oatmeal skincare'],
  authors: [{ name: 'OAT Collection' }],
  creator: 'OAT Collection',
  publisher: 'OAT Collection',
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://oatcollection.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'OAT Collection',
    title: 'OAT Collection | Natural Beauty & Skincare',
    description: 'Premium oat-based skincare for radiant, healthy skin. Natural ingredients for all skin types.',
    images: [{
      url: '/Hero4.png',
      width: 1200,
      height: 630,
      alt: 'OAT Collection - Natural Skincare'
    }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OAT Collection | Natural Beauty & Skincare',
    description: 'Premium oat-based skincare for radiant, healthy skin',
    images: ['/Hero4.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  manifest: '/manifest.json',
  icons: {
    icon: '/icon.png',
    apple: '/apple-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <OrganizationSchema />
        <SearchProvider>
          <FavoritesProvider>
            <CartProvider>{children}</CartProvider>
          </FavoritesProvider>
        </SearchProvider>
        <Toaster />
      </body>
    </html>
  );
}
