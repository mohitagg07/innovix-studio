import ScrollReveal from '@/components/ScrollReveal'
import AboutClient from './AboutClient'

export const metadata = {
  title: 'About Us — Our Story, Team & Values',
  description: "Learn about Innovix Studio — Jammu's first psychology creative agency. Founded in 2020, we help 40+ brands across India with social media, web development, performance marketing, and SEO.",
  alternates: { canonical: 'https://innovixstudio.com/about' },
  openGraph: {
    title: 'About Innovix Studio — Psychology Creative Agency in Jammu',
    description: "Jammu's first psychology creative agency. Our story, team, values, and how we work.",
    url: 'https://innovixstudio.com/about',
  },
}

export default function AboutPage() {
  return (
    <>
      <ScrollReveal/>
      <AboutClient/>
    </>
  )
}
