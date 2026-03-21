import ScrollReveal    from '@/components/ScrollReveal'
import ServicesClient  from './ServicesClient'

export const metadata = {
  title: 'Services — Social Media, Web Dev, SEO, Performance Marketing & AI Product Shoots',
  description: 'Innovix Studio services in Jammu: social media handling, web development, performance marketing, SEO & growth strategy, and AI product shoots.',
  alternates: { canonical: 'https://innovixstudio.com/services' },
}

export default function ServicesPage() {
  return (
    <>
      <ScrollReveal />
      <ServicesClient />
    </>
  )
}
