'use client'
import { useState } from 'react'

const T = [
  { q: 'Working with Innovix completely transformed how we show up online. Their psychology-first approach is something no other agency in Jammu does.', name: 'Rahul Sharma',  role: 'Founder · RetailX Jammu',         ini: 'RS' },
  { q: 'Our social media went from invisible to consistently generating leads. The team truly understands consumer behaviour at a deep level.',         name: 'Priya Gupta',   role: 'CEO · Himalayan Organics',         ini: 'PG' },
  { q: 'The website they built loads fast, ranks on Google, and has actually converted visitors into paying customers. Real results.',                  name: 'Aakash Khanna', role: 'Director · KD Hospitality',        ini: 'AK' },
  { q: 'Innovix runs our Meta Ads with surgical precision. ROAS improved by 4x within the first 60 days. Highly recommend.',                          name: 'Simran Bali',   role: 'Marketing Head · TechParts India', ini: 'SB' },
  { q: 'Finally an agency that explains what they are doing and why. Every campaign is backed by real consumer research.',                             name: 'Deepak Raina',  role: 'Owner · Raina Enterprises',        ini: 'DR' },
  { q: 'Our SEO rankings jumped within 90 days. We now appear on Page 1 for all our key Jammu search terms. Exceptional work.',                       name: 'Kavya Sharma',  role: 'MD · FreshBox Jammu',              ini: 'KS' },
]

const S = {
  section: { padding: 'var(--pad-v) var(--pad-h)', background: 'var(--ow2)', position: 'relative', overflow: 'hidden' },
  inner:   { position: 'relative', zIndex: 1 },
  hdr:     { textAlign: 'center', marginBottom: 'clamp(40px,5vw,60px)' },
  stage:   { maxWidth: '820px', margin: '0 auto', position: 'relative' },
  bigQ:    { position: 'absolute', top: '-20px', left: 'clamp(16px,4vw,44px)', fontFamily: "var(--font-cormorant,Georgia,serif)", fontSize: 'clamp(90px,13vw,150px)', fontWeight: 300, lineHeight: 1, color: 'rgba(74,14,24,.07)', userSelect: 'none', pointerEvents: 'none', zIndex: 0 },
  card:    { background: 'var(--ow)', border: '1px solid rgba(74,14,24,.09)', borderRadius: '20px', padding: 'clamp(36px,5vw,56px) clamp(32px,5vw,60px)', position: 'relative', zIndex: 1, boxShadow: '0 8px 40px rgba(74,14,24,.06)' },
  topBar:  { position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg,#4A0E18,#CFA068,transparent)', borderRadius: '20px 20px 0 0' },
  stars:   { display: 'flex', gap: '3px', marginBottom: 'clamp(18px,2.5vw,26px)' },
  quote:   { fontFamily: "var(--font-cormorant,Georgia,serif)", fontSize: 'clamp(19px,2.5vw,28px)', fontStyle: 'italic', fontWeight: 400, color: 'var(--ink)', lineHeight: 1.65, marginBottom: 'clamp(28px,4vw,40px)' },
  author:  { display: 'flex', alignItems: 'center', gap: '14px' },
  av:      { width: '50px', height: '50px', borderRadius: '50%', flexShrink: 0, background: 'linear-gradient(135deg,#4A0E18,#3A0A12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-inter,system-ui)', fontSize: '13px', fontWeight: 700, color: '#F5F0E8', border: '2px solid rgba(207,160,104,.3)' },
  name:    { fontFamily: 'var(--font-inter,system-ui)', fontSize: '14px', fontWeight: 600, color: 'var(--ink)', marginBottom: '2px' },
  role:    { fontSize: '11px', color: 'var(--ink3)', fontWeight: 300 },
  ctrl:    { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'clamp(24px,3vw,36px)', maxWidth: '820px', marginLeft: 'auto', marginRight: 'auto' },
  count:   { fontFamily: 'var(--font-inter,system-ui)', fontSize: '11px', fontWeight: 500, color: 'rgba(74,14,24,.3)', letterSpacing: '.08em' },
  arrows:  { display: 'flex', gap: '10px' },
}

function Arr({ dir: d, onClick }) {
  const [hov, setHov] = useState(false)
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      aria-label={d < 0 ? 'Previous' : 'Next'}
      style={{
        width: '48px', height: '48px', borderRadius: '50%', cursor: 'pointer',
        border: '1.5px solid ' + (hov ? '#4A0E18' : 'rgba(74,14,24,.18)'),
        background: hov ? '#4A0E18' : 'transparent',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: hov ? '#F5F0E8' : 'rgba(74,14,24,.45)',
        transform: hov ? 'scale(1.08)' : 'scale(1)',
        transition: 'all .3s',
      }}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points={d < 0 ? '10,3 5,8 10,13' : '6,3 11,8 6,13'} />
      </svg>
    </button>
  )
}

export default function Testimonials() {
  const [idx, setIdx] = useState(0)
  const [dir, setDir] = useState(1)

  const go = (d) => { setDir(d); setIdx(i => (i + d + T.length) % T.length) }

  const t = T[idx]
  const animKey = dir > 0 ? 'slide-r-' + idx : 'slide-l-' + idx

  return (
    <section style={S.section}>
      <style>{`
        @keyframes tstR{from{opacity:0;transform:translateX(48px)}to{opacity:1;transform:translateX(0)}}
        @keyframes tstL{from{opacity:0;transform:translateX(-48px)}to{opacity:1;transform:translateX(0)}}
      `}</style>
      <div className="dot-grid" style={{ opacity: .28 }} />
      <div style={S.inner}>

        <div style={S.hdr} className="rv">
          <div className="sec-label center">Client Stories</div>
          <h2 className="sec-title">Clients Who <em>Trust</em> Us</h2>
          <p style={{ fontSize: '14px', fontWeight: 300, color: 'var(--ink3)', marginTop: '10px', lineHeight: 1.7 }}>
            Real results from real brands across Jammu &amp; India.
          </p>
        </div>

        <div style={S.stage}>
          <div style={S.bigQ} aria-hidden="true">&ldquo;</div>

          <div
            key={animKey}
            style={{
              ...S.card,
              animation: `${dir > 0 ? 'tstR' : 'tstL'} .4s cubic-bezier(.22,1,.36,1) both`,
            }}
          >
            <div style={S.topBar} />
            <div style={S.stars}>
              {[0,1,2,3,4].map(i => (
                <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#B8874A">
                  <path d="M7 1L8.5 5H13L9.5 7.5L11 12L7 9.5L3 12L4.5 7.5L1 5H5.5Z" />
                </svg>
              ))}
            </div>
            <p style={S.quote}>&ldquo;{t.q}&rdquo;</p>
            <div style={S.author}>
              <div style={S.av}>{t.ini}</div>
              <div>
                <div style={S.name}>{t.name}</div>
                <div style={S.role}>{t.role}</div>
              </div>
            </div>
          </div>
        </div>

        <div style={S.ctrl}>
          <div style={{ display: 'flex', gap: '7px', alignItems: 'center' }}>
            {T.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDir(i > idx ? 1 : -1); setIdx(i) }}
                aria-label={`Go to ${i + 1}`}
                style={{
                  width: '7px', height: '7px', borderRadius: '50%', border: 'none', cursor: 'pointer', padding: 0,
                  background: idx === i ? '#4A0E18' : 'rgba(74,14,24,.18)',
                  transform: idx === i ? 'scale(1.65)' : 'scale(1)',
                  transition: 'all .3s',
                }}
              />
            ))}
          </div>

          <span style={S.count}>{String(idx + 1).padStart(2, '0')} / {String(T.length).padStart(2, '0')}</span>

          <div style={S.arrows}>
            <Arr dir={-1} onClick={() => go(-1)} />
            <Arr dir={1}  onClick={() => go(1)} />
          </div>
        </div>

      </div>
    </section>
  )
}
