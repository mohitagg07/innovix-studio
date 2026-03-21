'use client'
import { useEffect } from 'react'

export default function ScrollReveal() {
  useEffect(() => {
    /* Premium observer — blurred slide-up entrance */
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            obs.unobserve(e.target)
          }
        })
      },
      { threshold: 0.06, rootMargin: '0px 0px -48px 0px' }
    )

    const observe = () => {
      document.querySelectorAll('.rv:not(.visible)').forEach(el => obs.observe(el))
    }

    observe()
    /* Re-run after deferred renders */
    const t1 = setTimeout(observe, 250)
    const t2 = setTimeout(observe, 800)

    return () => { obs.disconnect(); clearTimeout(t1); clearTimeout(t2) }
  }, [])

  return null
}
