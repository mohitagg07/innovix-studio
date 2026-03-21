'use client'
import Link from 'next/link'
import { useState } from 'react'

/* High-quality Unsplash images — each matched to the service */
const SERVICES = [
  {
    n: '01',
    t: 'Social Media Handling',
    p: 'Full ownership — strategy, content, community growth, and monthly analytics across every platform.',
    img: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80&auto=format&fit=crop',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
      </svg>
    ),
  },
  {
    n: '02',
    t: 'Web Development',
    p: 'Fast, SEO-ready websites built on Next.js that rank, convert, and scale with your business.',
    img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80&auto=format&fit=crop',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
        <polyline points="8,10 11,13 8,16"/><line x1="13" y1="16" x2="17" y2="16"/>
      </svg>
    ),
  },
  {
    n: '03',
    t: 'Performance Marketing',
    p: 'Google & Meta Ads engineered for profitable ROAS — creative, precise targeting, clear reporting.',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80&auto=format&fit=crop',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>
        <line x1="12" y1="2" x2="12" y2="6"/>
      </svg>
    ),
  },
  {
    n: '04',
    t: 'SEO & Growth Strategy',
    p: 'Page 1 rankings for Jammu and beyond — technical SEO, backlinks, local dominance that compounds.',
    img: 'https://images.unsplash.com/photo-1562577309-2592ab84b1bc?w=800&q=80&auto=format&fit=crop',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23,6 13.5,15.5 8.5,10.5 1,18"/>
        <polyline points="17,6 23,6 23,12"/>
      </svg>
    ),
  },
  {
    n: '05',
    t: 'AI Product Shoot',
    p: 'AI-enhanced photography and Reels — e-commerce catalogues and lifestyle content that actually sell.',
    img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80&auto=format&fit=crop',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
        <circle cx="12" cy="13" r="4"/>
      </svg>
    ),
  },
  {
    n: '06',
    t: 'Brand & Creative Strategy',
    p: 'The psychology-driven thinking that shapes every deliverable — from identity to campaign architecture.',
    img: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&q=80&auto=format&fit=crop',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 2.38 1.19 4.47 3 5.74V17a1 1 0 001 1h6a1 1 0 001-1v-2.26A7 7 0 0019 9c0-3.87-3.13-7-7-7z"/>
        <line x1="9" y1="21" x2="15" y2="21"/><line x1="10" y1="17" x2="10" y2="21"/><line x1="14" y1="17" x2="14" y2="21"/>
      </svg>
    ),
  },
]

function ServiceCard({ s, i }) {
  const [hovered, setHovered] = useState(false)

  return (
    <Link
      href="/services"
      className={`svc-card rv d${Math.min(i + 1, 6)}`}
      style={{ textDecoration: 'none', display: 'block', position: 'relative' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Background image */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url(${s.img})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        opacity: hovered ? 0.22 : 0.08,
        transition: 'opacity 0.5s cubic-bezier(0.22,1,0.36,1)',
        filter: 'saturate(0.4)',
      }}/>

      {/* Gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: hovered
          ? 'linear-gradient(145deg, rgba(245,240,232,0.92) 0%, rgba(237,230,216,0.96) 100%)'
          : 'linear-gradient(145deg, rgba(245,240,232,0.97) 0%, rgba(245,240,232,0.99) 100%)',
        transition: 'background 0.5s',
      }}/>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 1, padding: '36px 30px 32px' }}>
        {/* Number watermark */}
        <span style={{
          fontFamily: 'var(--font-cormorant, Georgia, serif)',
          fontSize: 44, fontWeight: 300, lineHeight: 1,
          color: hovered ? 'rgba(74,14,24,0.12)' : 'rgba(74,14,24,0.06)',
          position: 'absolute', top: 12, right: 18,
          transition: 'color 0.4s',
          userSelect: 'none',
        }}>{s.n}</span>

        {/* Icon box */}
        <div style={{
          width: 52, height: 52,
          borderRadius: 12,
          border: `1px solid ${hovered ? 'rgba(74,14,24,0.22)' : 'rgba(74,14,24,0.10)'}`,
          background: hovered ? 'var(--mar)' : 'var(--ow2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: hovered ? 'var(--ow)' : 'var(--mar)',
          marginBottom: 20,
          transition: 'all 0.4s cubic-bezier(0.22,1,0.36,1)',
          transform: hovered ? 'scale(1.08) rotate(-4deg)' : 'scale(1) rotate(0)',
          boxShadow: hovered ? '0 8px 24px rgba(74,14,24,0.18)' : 'none',
        }}>
          {s.icon}
        </div>

        {/* Title */}
        <div style={{
          fontFamily: 'var(--font-cormorant, Georgia, serif)',
          fontSize: 21, fontWeight: 400,
          color: hovered ? 'var(--mar)' : 'var(--ink)',
          marginBottom: 10, lineHeight: 1.2,
          transition: 'color 0.3s',
        }}>{s.t}</div>

        {/* Body */}
        <p style={{
          fontFamily: 'var(--font-inter, system-ui)',
          fontSize: 12.5, color: 'var(--ink3)',
          lineHeight: 1.78, fontWeight: 300,
          marginBottom: 0,
        }}>{s.p}</p>

        {/* Arrow — shows on hover */}
        <div style={{
          marginTop: 18,
          fontFamily: 'var(--font-inter, system-ui)',
          fontSize: 11, fontWeight: 600,
          letterSpacing: '0.08em',
          color: 'var(--mar)',
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translateX(0)' : 'translateX(-8px)',
          transition: 'all 0.3s cubic-bezier(0.22,1,0.36,1)',
          display: 'flex', alignItems: 'center', gap: 6,
        }}>
          LEARN MORE
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <line x1="2" y1="7" x2="12" y2="7"/>
            <polyline points="8,3 12,7 8,11"/>
          </svg>
        </div>
      </div>

      {/* Bottom reveal line */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0,
        height: 2,
        background: `linear-gradient(90deg, var(--mar), var(--gold))`,
        width: hovered ? '100%' : '0%',
        transition: 'width 0.5s cubic-bezier(0.22,1,0.36,1)',
      }}/>
    </Link>
  )
}

export default function ServicesPreview() {
  return (
    <>
      <style>{`
        .svc-sec {
          padding: var(--pad-v) var(--pad-h);
          background: var(--ow);
          position: relative; overflow: hidden;
        }
        .svc-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: rgba(74,14,24,0.09);
          border: 1px solid rgba(74,14,24,0.09);
          margin-top: 52px;
          overflow: hidden;
        }
        @media (max-width: 900px) { .svc-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 540px) { .svc-grid { grid-template-columns: 1fr; } .svc-sec { padding: 52px 18px; } }
      `}</style>

      <section className="svc-sec">
        <div className="dot-grid" style={{ opacity: 0.35 }}/>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="rv">
            <div className="sec-label">What We Do</div>
            <h2 className="sec-title">Six Services, <em>One Studio</em></h2>
          </div>

          <div className="svc-grid">
            {SERVICES.map((s, i) => (
              <ServiceCard key={s.n} s={s} i={i}/>
            ))}
          </div>

          <div className="rv d3" style={{ textAlign: 'center', marginTop: 32 }}>
            <Link href="/services" className="btn-outline">View All Services →</Link>
          </div>
        </div>
      </section>
    </>
  )
}
