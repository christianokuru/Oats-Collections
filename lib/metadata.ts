import { products, collections } from './data'

export function getProductMetadata(product: any) {
  return {
    title: `${product.name} - ${product.price}`,
    description: product.fullDescription,
    keywords: [
      product.name.toLowerCase(),
      product.category.toLowerCase(),
      'oat skincare',
      'natural beauty',
      ...product.ingredients.split(',').slice(0, 3).map((i: string) => i.trim().toLowerCase())
    ],
    openGraph: {
      title: `${product.name} | OAT Collection`,
      description: product.fullDescription,
      images: [product.image],
      type: 'website',
    },
  }
}

export function getCosmeticsMetadata() {
  return {
    title: 'Shop All Products | OAT Collection',
    description: 'Browse our complete collection of premium oat-based skincare products. From moisturizers to serums, find your perfect natural beauty routine.',
    keywords: [
      'skincare products',
      'oat skincare collection',
      'natural beauty products',
      'moisturizers',
      'serums',
      'lip care',
      'toners',
      'sun protection',
      ...collections.map(c => c.toLowerCase())
    ],
  }
}

export function getStaticMetadata(page: 'about' | 'contact') {
  const metadata = {
    about: {
      title: 'About Us | OAT Collection',
      description: 'Learn about OAT Collection - our journey in creating premium oat-based skincare products with natural ingredients for radiant, healthy skin.',
      keywords: ['about oat collection', 'natural skincare brand', 'oat-based products', 'sustainable beauty'],
    },
    contact: {
      title: 'Contact Us | OAT Collection',
      description: 'Get in touch with OAT Collection. We\'d love to hear from you about our natural oat-based skincare products.',
      keywords: ['contact oat collection', 'customer support', 'skincare inquiries', 'beauty products'],
    },
  }

  return metadata[page]
}
