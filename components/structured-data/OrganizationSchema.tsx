export function OrganizationSchema() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://oatcollection.com'

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'OAT Collection',
    url: baseUrl,
    logo: `${baseUrl}/logo.png`,
    description: 'Premium oat-based natural skincare products for radiant, healthy skin',
    sameAs: [], // Add social media links here: ['https://instagram.com/oatcollection', ...]
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
