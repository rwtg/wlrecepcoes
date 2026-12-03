import WlSite from '@/components/wl-site'

const venueStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'WL Recepções e Eventos',
  alternateName: 'Espaço WL',
  description: 'Espaço para festas e confraternizações em Igarassu, Pernambuco.',
  image: [
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-mvSNZAUT5LEAajsLoxf8zcYt2tYCZT.png',
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-1K4DPNM1UtEQyKEb7qgGfiVfdtQBnI.png',
  ],
  telephone: '+5581996703456',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Rua França, 30, Centro',
    addressLocality: 'Igarassu',
    addressRegion: 'PE',
    postalCode: '53620-520',
    addressCountry: 'BR',
  },
  openingHoursSpecification: [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '08:00',
    closes: '17:00',
  }],
  paymentAccepted: 'Credit card, debit card, Pix',
  sameAs: ['https://www.instagram.com/espacow.l/'],
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(venueStructuredData).replace(/</g, '\\u003c') }}
      />
      <WlSite />
    </>
  )
}
