'use client'
import { useEffect, useRef } from 'react'
import Link from 'next/link'

function ParticleCanvas() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let W = canvas.width  = canvas.offsetWidth
    let H = canvas.height = canvas.offsetHeight
    let raf

    const ro = new ResizeObserver(() => {
      W = canvas.width  = canvas.offsetWidth
      H = canvas.height = canvas.offsetHeight
    })
    ro.observe(canvas)

    const particles = Array.from({ length: 55 }, () => ({
      x:     Math.random() * W,
      y:     Math.random() * H,
      r:     Math.random() * 1.6 + 0.4,
      vx:    (Math.random() - 0.5) * 0.25,
      vy:    (Math.random() - 0.5) * 0.25,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.006 + 0.002,
    }))

    let frame = 0
    const draw = () => {
      frame++
      ctx.clearRect(0, 0, W, H)

      /* Draw connections */
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const d  = Math.sqrt(dx * dx + dy * dy)
          if (d < 110) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(207,160,104,${(1 - d / 110) * 0.14})`
            ctx.lineWidth = 0.7
            ctx.stroke()
          }
        }
      }

      /* Draw dots */
      particles.forEach(p => {
        const f = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(frame * p.speed + p.phase))
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(207,160,104,${f * 0.5})`
        ctx.fill()

        p.x += p.vx; p.y += p.vy
        if (p.x < 0)  p.x = W
        if (p.x > W)  p.x = 0
        if (p.y < 0)  p.y = H
        if (p.y > H)  p.y = 0
      })

      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); ro.disconnect() }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{
        position: 'absolute', inset: 0,
        width: '100%', height: '100%',
        pointerEvents: 'none', zIndex: 0,
      }}
    />
  )
}

export default function CtaBand({
  title = 'Start Your',
  em    = 'Growth Story',
  sub   = 'No long pitches. Just real creative marketing built on how your audience actually thinks.',
  cta1  = { label: 'Get In Touch',  href: 'mailto:hello@innovixstudio.com' },
  cta2  = { label: 'Our Services',  href: '/services' },
}) {
  return (
    <>
      <style>{`
        .cta-sec {
          background: var(--mar);
          padding: var(--pad-v) var(--pad-h);
          text-align: center;
          position: relative; overflow: hidden;
        }

        /* Grain texture */
        .cta-sec::after {
          content: '';
          position: absolute; inset: 0; pointer-events: none; opacity: 0.18;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E");
          background-size: 180px;
        }

        .cta-inner { position: relative; z-index: 1; }

        /* ── Primary CTA button — pulsing glow ── */
        .cta-btn-p {
          display: inline-flex; align-items: center; gap: 8px;
          background: var(--ow); color: var(--mar);
          font-family: var(--font-inter, system-ui);
          font-size: 14px; font-weight: 700; letter-spacing: 0.05em;
          padding: 16px 40px; border-radius: 100px;
          text-decoration: none; border: none;
          position: relative;
          transition: all 0.32s cubic-bezier(0.22,1,0.36,1);
          box-shadow:
            0 4px 0 rgba(120,60,30,0.35),
            0 0 0 0 rgba(245,240,232,0.2);
          animation: ctaPulse 3s ease-in-out infinite;
        }
        .cta-btn-p:hover {
          background: var(--gold2);
          color: var(--mar3);
          transform: translateY(-3px) scale(1.03);
          box-shadow:
            0 4px 0 rgba(120,60,30,0.4),
            0 12px 40px rgba(207,160,104,0.45);
          animation: none;
        }
        .cta-btn-p:active { transform: translateY(0) scale(0.98); }
        @keyframes ctaPulse {
          0%,100%{ box-shadow: 0 4px 0 rgba(120,60,30,0.35), 0 0 0 0   rgba(245,240,232,0.15); }
          50%    { box-shadow: 0 4px 0 rgba(120,60,30,0.35), 0 0 0 12px rgba(245,240,232,0);    }
        }

        .cta-btn-s {
          display: inline-flex; align-items: center; gap: 8px;
          border: 1.5px solid rgba(245,240,232,0.25);
          color: rgba(245,240,232,0.78);
          font-family: var(--font-inter, system-ui);
          font-size: 14px; font-weight: 400; letter-spacing: 0.05em;
          padding: 15px 36px; border-radius: 100px;
          text-decoration: none;
          background: rgba(245,240,232,0.05);
          backdrop-filter: blur(10px);
          transition: all 0.3s cubic-bezier(0.22,1,0.36,1);
        }
        .cta-btn-s:hover {
          border-color: rgba(245,240,232,0.65);
          color: var(--ow);
          transform: translateY(-3px);
          background: rgba(245,240,232,0.1);
        }
      `}</style>

      <section className="cta-sec">
        <ParticleCanvas/>
        <div className="grain" style={{ zIndex: 0 }}/>

        <div className="cta-inner">
          <div className="sec-label light rv" style={{ justifyContent: 'center' }}>
            Ready?
          </div>
          <h2 className="sec-title light rv d1" style={{ marginBottom: '14px' }}>
            {title} <em>{em}</em>
          </h2>
          <p className="rv d2" style={{
            fontFamily: 'var(--font-inter, system-ui)',
            fontSize: '14px', color: 'rgba(245,240,232,0.52)',
            maxWidth: '400px', margin: '0 auto 36px',
            lineHeight: 1.82, fontWeight: 300,
          }}>
            {sub}
          </p>
          <div className="rv d3" style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={cta1.href} className="cta-btn-p">{cta1.label} →</a>
            <Link href={cta2.href} className="cta-btn-s">{cta2.label}</Link>
          </div>
        </div>
      </section>
    </>
  )
}
