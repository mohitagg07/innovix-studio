import ScrollReveal    from '@/components/ScrollReveal'
import Ticker          from '@/components/Ticker'
import Hero            from '@/components/sections/Hero'
import ServicesPreview from '@/components/sections/ServicesPreview'
import AboutPreview    from '@/components/sections/AboutPreview'
import Process         from '@/components/sections/Process'
import Testimonials    from '@/components/sections/Testimonials'
import CtaBand         from '@/components/sections/CtaBand'

export const metadata = {
  title: 'Innovix Studio — Creative Marketing Agency in Jammu',
  description: "Jammu's first psychology-driven creative marketing agency. Social media handling, web development, performance marketing, SEO & AI product shoots.",
  alternates: { canonical: 'https://innovixstudio.com' },
}

export default function HomePage() {
  return (
    <>
      <ScrollReveal />
      <Hero />
      <Ticker />
      <ServicesPreview />
      <AboutPreview />
      <Process />
      <Testimonials />
      <CtaBand />
    </>
  )
}
