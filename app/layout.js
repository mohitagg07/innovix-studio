import { Inter, Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'
import Navbar  from '@/components/Navbar'
import Footer  from '@/components/Footer'
import Cursor  from '@/components/Cursor'
import Chatbot from '@/components/Chatbot'

const inter     = Inter({ subsets:['latin'], variable:'--font-inter', weight:['300','400','500','600','700','800','900'], display:'swap', preload:true })
const cormorant = Cormorant_Garamond({ subsets:['latin'], variable:'--font-cormorant', weight:['300','400','500','600'], style:['normal','italic'], display:'swap', preload:true })
const dmSans    = DM_Sans({ subsets:['latin'], variable:'--font-dm-sans', weight:['300','400','500'], display:'swap', preload:false })

export const metadata = {
  metadataBase: new URL('https://innovixstudio.com'),
  title: {
    default: 'Innovix Studio — Jammu\'s First Psychology Creative Agency',
    template: '%s | Innovix Studio',
  },
  description: 'Innovix Studio is Jammu\'s first psychology creative agency. We offer social media management, web development, performance marketing (Google & Meta Ads), SEO, and AI product shoots. Serving brands across India.',
  keywords: [
    'psychology creative agency Jammu',
    'Jammu first psychology agency',
    'creative marketing agency Jammu',
    'social media marketing Jammu',
    'web development Jammu',
    'performance marketing Jammu',
    'SEO agency Jammu Kashmir',
    'Google Ads agency Jammu',
    'Meta Ads agency Jammu',
    'AI product shoot Jammu',
    'digital marketing Jammu',
    'branding agency Jammu',
    'Innovix Studio',
    'marketing agency J&K',
  ],
  authors: [{ name: 'Innovix Studio', url: 'https://innovixstudio.com' }],
  creator: 'Innovix Studio',
  publisher: 'Innovix Studio',
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://innovixstudio.com',
    siteName: 'Innovix Studio',
    title: "Innovix Studio — Jammu's First Psychology Creative Agency",
    description: "Jammu's first psychology creative agency. Social media, web development, performance marketing, SEO & AI product shoots.",
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Innovix Studio — Jammu Creative Agency' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Innovix Studio — Jammu's First Psychology Creative Agency",
    description: "Social media, web development, performance marketing, SEO & AI product shoots in Jammu.",
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  alternates: { canonical: 'https://innovixstudio.com' },
  verification: { google: 'add-your-google-verification-code-here' },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Innovix Studio',
  description: "Jammu's first psychology creative agency offering social media, web development, performance marketing, SEO, and AI product shoots.",
  url: 'https://innovixstudio.com',
  logo: 'https://innovixstudio.com/og-image.jpg',
  foundingDate: '2020',
  areaServed: ['Jammu', 'India'],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Jammu',
    addressRegion: 'Jammu & Kashmir',
    addressCountry: 'IN',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'hello@innovixstudio.com',
    telephone: '+91-98765-43210',
    availableLanguage: ['English', 'Hindi'],
  },
  sameAs: [
    'https://www.instagram.com/innovixstudio',
    'https://www.linkedin.com/company/innovixstudio',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Marketing Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Social Media Management', description: 'Full social media handling for Instagram, Facebook, LinkedIn, YouTube' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Web Development', description: 'Next.js, React, Shopify and WordPress websites' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Performance Marketing', description: 'Google Ads and Meta Ads management' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'SEO & Growth Strategy', description: 'Local SEO Jammu, technical SEO, link building' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI Product Shoot', description: 'AI-enhanced product photography and Reels' } },
    ],
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable} ${dmSans.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any"/>
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
        <link rel="preconnect" href="https://images.unsplash.com"/>
        <meta name="theme-color" content="#4A0E18"/>
        <meta name="color-scheme" content="light"/>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}/>
      </head>
      <body suppressHydrationWarning>
        <Cursor/>
        <Navbar/>
        <main>{children}</main>
        <Footer/>
        <Chatbot/>
      </body>
    </html>
  )
}
