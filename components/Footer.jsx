import Link from 'next/link'

const SERVICES = [
  { l: 'Social Media Handling',  h: '/services' },
  { l: 'Web Development',        h: '/services' },
  { l: 'Performance Marketing',  h: '/services' },
  { l: 'SEO & Growth Strategy',  h: '/services' },
  { l: 'AI Product Shoot',       h: '/services' },
]

const COMPANY = [
  { l: 'About Us', h: '/about'                         },
  { l: 'Services', h: '/services'                      },
  { l: 'Our Team', h: '/about'                         },
  { l: 'Careers',  h: 'mailto:hello@innovixstudio.com' },
]

/* Real SVG social icons — clean, recognisable */
const SocialIcon = ({ name, size = 16 }) => {
  const s = size
  if (name === 'instagram') return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/>
    </svg>
  )
  if (name === 'linkedin') return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  )
  if (name === 'x') return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L2.25 2.25h6.835l4.258 5.632 5.9-5.632zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  )
  if (name === 'youtube') return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#4A0E18"/>
    </svg>
  )
  return null
}

const SOCIALS = [
  { name: 'instagram', href: 'https://instagram.com',  label: 'Instagram' },
  { name: 'linkedin',  href: 'https://linkedin.com',   label: 'LinkedIn'  },
  { name: 'x',         href: 'https://x.com',          label: 'X'         },
  { name: 'youtube',   href: 'https://youtube.com',    label: 'YouTube'   },
]

export default function Footer() {
  return (
    <>
      <style>{`
        /* ══════════════════════════════════
           FOOTER ROOT
        ══════════════════════════════════ */
        .ft {
          background: #3A0A12;
          position: relative;
          overflow: hidden;
          font-family: var(--font-inter, system-ui, sans-serif);
        }

        /* Gold top accent line */
        .ft::before {
          content: '';
          position: absolute; top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg,
            transparent 0%,
            rgba(207,160,104,0.6) 30%,
            rgba(207,160,104,0.8) 50%,
            rgba(207,160,104,0.6) 70%,
            transparent 100%);
        }

        /* Subtle radial glow in corner */
        .ft::after {
          content: '';
          position: absolute; bottom: 0; right: 0;
          width: 480px; height: 480px;
          background: radial-gradient(circle, rgba(207,160,104,0.04) 0%, transparent 70%);
          pointer-events: none;
        }

        /* Noise grain overlay */
        .ft-noise {
          position: absolute; inset: 0; pointer-events: none; opacity: 0.12;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.055'/%3E%3C/svg%3E");
          background-size: 180px;
        }

        .ft-inner {
          position: relative; z-index: 1;
          max-width: 1320px;
          margin: 0 auto;
          padding: 56px var(--pad-h) 0;
        }

        /* ══════════════════════════════════
           MAIN GRID
        ══════════════════════════════════ */
        .ft-grid {
          display: grid;
          grid-template-columns: 1.7fr 1fr 1fr 1.1fr;
          gap: 0;
          padding-bottom: 36px;
          border-bottom: 1px solid rgba(245,240,232,0.07);
          align-items: start;
        }

        /* Column separators */
        .ft-col {
          padding-right: 40px;
        }
        .ft-col + .ft-col {
          padding-left: 40px;
          padding-right: 0;
          border-left: 1px solid rgba(245,240,232,0.06);
        }

        /* ══════════════════════════════════
           BRAND COLUMN
        ══════════════════════════════════ */
        .ft-brand-logo {
          display: flex;
          align-items: baseline;
          line-height: 1;
          margin-bottom: 2px; /* tight — almost touching "BRANDING STUDIO" */
        }
        .ft-inno {
          font-family: var(--font-inter, system-ui);
          font-weight: 900;
          font-size: 24px;
          color: #F5F0E8;
          letter-spacing: -0.03em;
          line-height: 1;
        }
        .ft-vix {
          font-family: 'Times New Roman', Georgia, serif;
          font-weight: 400;
          font-style: italic;
          font-size: 27px;
          color: #F5F0E8;
          line-height: 1;
        }

        /* "BRANDING STUDIO" — zero gap from logo */
        .ft-studio {
          font-family: var(--font-inter, system-ui);
          font-size: 6.5px;
          letter-spacing: 0.45em;
          text-transform: uppercase;
          color: rgba(245,240,232,0.25);
          display: block;
          margin-top: 4px;
          margin-bottom: 18px;
          line-height: 1;
        }

        .ft-desc {
          font-family: var(--font-inter, system-ui);
          font-size: 12.5px;
          font-weight: 300;
          color: rgba(245,240,232,0.4);
          line-height: 1.85;
          max-width: 215px;
          margin-bottom: 22px;
        }

        /* Social icons row */
        .ft-socials {
          display: flex;
          gap: 10px;
        }
        .ft-soc {
          width: 40px; height: 40px;
          border-radius: 50%;
          border: 1px solid rgba(245,240,232,0.18);
          background: rgba(245,240,232,0.06);
          display: flex; align-items: center; justify-content: center;
          /* Off-white icon color — matches reference image */
          color: rgba(245,240,232,0.75);
          text-decoration: none;
          transition: all 0.24s cubic-bezier(0.22,1,0.36,1);
          flex-shrink: 0;
        }
        .ft-soc:hover {
          border-color: rgba(245,240,232,0.55);
          color: #F5F0E8;
          background: rgba(245,240,232,0.12);
          transform: translateY(-3px);
          box-shadow: 0 6px 16px rgba(245,240,232,0.08);
        }

        /* ══════════════════════════════════
           COLUMN HEADINGS — unified
        ══════════════════════════════════ */
        .ft-head {
          font-family: var(--font-inter, system-ui);
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          color: #CFA068;
          margin-bottom: 22px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .ft-head::before {
          content: '';
          width: 14px; height: 1px;
          background: #CFA068;
          flex-shrink: 0;
          opacity: 0.7;
        }

        /* ══════════════════════════════════
           LINK LISTS — unified 13px Inter
        ══════════════════════════════════ */
        .ft-ul { list-style: none; display: flex; flex-direction: column; gap: 11px; }
        .ft-li a {
          font-family: var(--font-inter, system-ui);
          font-size: 13px;
          font-weight: 300;
          color: rgba(245,240,232,0.42);
          text-decoration: none;
          line-height: 1.5;
          display: inline-flex;
          align-items: center;
          gap: 0;
          transition: color 0.2s, gap 0.2s;
        }
        .ft-li a:hover {
          color: rgba(245,240,232,0.88);
          gap: 4px;
        }
        .ft-li a::before {
          content: '';
          width: 0; height: 1px;
          background: rgba(207,160,104,0.6);
          transition: width 0.25s;
          flex-shrink: 0;
        }
        .ft-li a:hover::before { width: 8px; }

        /* Contact items */
        .ft-citem {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin-bottom: 12px;
        }
        .ft-cico {
          width: 22px; height: 22px;
          border-radius: 5px;
          background: rgba(245,240,232,0.06);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0; margin-top: 1px;
        }
        .ft-cico svg { color: rgba(245,240,232,0.45); }
        .ft-clink {
          font-family: var(--font-inter, system-ui);
          font-size: 13px;
          font-weight: 300;
          color: rgba(245,240,232,0.42);
          text-decoration: none;
          line-height: 1.5;
          transition: color 0.2s;
        }
        .ft-clink:hover { color: rgba(245,240,232,0.85); }

        /* ══════════════════════════════════
           CTA STRIP
        ══════════════════════════════════ */
        .ft-cta {
          display: flex; align-items: center;
          justify-content: space-between;
          gap: 20px; flex-wrap: wrap;
          padding: 24px 0 22px;
          border-bottom: 1px solid rgba(245,240,232,0.055);
        }
        .ft-cta-txt {
          font-family: var(--font-cormorant, Georgia, serif);
          font-size: 17px;
          font-style: italic;
          color: rgba(245,240,232,0.62);
          line-height: 1.4;
        }
        .ft-cta-txt strong {
          font-style: normal;
          color: #CFA068;
          font-weight: 400;
        }
        .ft-cta-btn {
          display: inline-flex; align-items: center; gap: 7px;
          border: 1px solid rgba(245,240,232,0.18);
          background: rgba(245,240,232,0.05);
          color: rgba(245,240,232,0.75);
          padding: 11px 26px;
          border-radius: 100px;
          font-family: var(--font-inter, system-ui);
          font-size: 11.5px; font-weight: 500;
          letter-spacing: 0.07em;
          text-decoration: none;
          transition: all 0.28s cubic-bezier(0.22,1,0.36,1);
          white-space: nowrap;
        }
        .ft-cta-btn:hover {
          background: #CFA068;
          border-color: #CFA068;
          color: #3A0A12;
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(207,160,104,0.25);
        }
        .ft-cta-btn-arrow {
          transition: transform 0.25s;
          display: inline-block;
        }
        .ft-cta-btn:hover .ft-cta-btn-arrow { transform: translateX(3px); }

        /* ══════════════════════════════════
           BOTTOM BAR
        ══════════════════════════════════ */
        .ft-bottom {
          display: flex; align-items: center;
          justify-content: space-between;
          flex-wrap: wrap; gap: 8px;
          padding: 16px 0 22px;
        }
        .ft-copy {
          font-family: var(--font-inter, system-ui);
          font-size: 10.5px; font-weight: 300;
          color: rgba(245,240,232,0.18);
          letter-spacing: 0.03em;
        }
        .ft-tagline-r {
          font-family: var(--font-inter, system-ui);
          font-size: 8.5px; font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(245,240,232,0.14);
        }

        /* ══════════════════════════════════
           RESPONSIVE
        ══════════════════════════════════ */
        @media (max-width: 1000px) {
          .ft-grid {
            grid-template-columns: 1fr 1fr;
            gap: 0;
          }
          .ft-col { padding-right: 0; padding-bottom: 32px; }
          .ft-col + .ft-col { border-left: none; padding-left: 0; }

          /* brand spans full width */
          .ft-col:first-child {
            grid-column: 1 / -1;
            border-bottom: 1px solid rgba(245,240,232,0.06);
            padding-bottom: 28px;
            margin-bottom: 6px;
          }

          /* two-col layout for the link cols */
          .ft-col:nth-child(2),
          .ft-col:nth-child(3) { padding-right: 24px; }
          .ft-col:nth-child(3),
          .ft-col:nth-child(4) { padding-left: 24px; border-left: 1px solid rgba(245,240,232,0.06); }
          .ft-desc { max-width: 100%; }
        }

        @media (max-width: 620px) {
          .ft-inner { padding: 40px 18px 0; }
          .ft-grid { grid-template-columns: 1fr; }
          .ft-col:nth-child(n) {
            grid-column: auto;
            border-left: none;
            padding-left: 0;
            border-top: 1px solid rgba(245,240,232,0.06);
            padding-top: 22px;
          }
          .ft-col:first-child { border-top: none; padding-top: 0; }
          .ft-cta { flex-direction: column; align-items: flex-start; }
          .ft-bottom { flex-direction: column; align-items: flex-start; gap: 5px; }
        }
      `}</style>

      <footer className="ft">
        <div className="ft-noise"/>

        <div className="ft-inner">
          <div className="ft-grid">

            {/* ── Brand ── */}
            <div className="ft-col">
              <div className="ft-brand-logo">
                <span className="ft-inno">Inno</span>
                <span className="ft-vix">vix</span>
              </div>
              <span className="ft-studio">Branding Studio</span>
              <p className="ft-desc">
                Jammu&apos;s first psychology-driven creative marketing agency — where brands become experiences people remember.
              </p>
              <div className="ft-socials">
                {SOCIALS.map(s => (
                  <a key={s.name} href={s.href} className="ft-soc" title={s.label} aria-label={s.label} target="_blank" rel="noopener noreferrer">
                    <SocialIcon name={s.name} size={15}/>
                  </a>
                ))}
              </div>
            </div>

            {/* ── Services ── */}
            <div className="ft-col">
              <div className="ft-head">Services</div>
              <ul className="ft-ul">
                {SERVICES.map(({ l, h }) => (
                  <li key={l} className="ft-li"><Link href={h}>{l}</Link></li>
                ))}
              </ul>
            </div>

            {/* ── Company ── */}
            <div className="ft-col">
              <div className="ft-head">Company</div>
              <ul className="ft-ul">
                {COMPANY.map(({ l, h }) => (
                  <li key={l} className="ft-li"><Link href={h}>{l}</Link></li>
                ))}
              </ul>
            </div>

            {/* ── Contact ── */}
            <div className="ft-col">
              <div className="ft-head">Contact</div>
              {[
                {
                  href: 'mailto:hello@innovixstudio.com',
                  label: 'hello@innovixstudio.com',
                  icon: (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  ),
                },
                {
                  href: 'tel:+919876543210',
                  label: '+91 98765 43210',
                  icon: (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.08 6.08l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                  ),
                },
                {
                  href: '#',
                  label: 'Jammu, J&K, India',
                  icon: (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                  ),
                },
                {
                  href: 'https://wa.me/919876543210',
                  label: 'WhatsApp Us',
                  icon: (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
                    </svg>
                  ),
                },
              ].map(({ href, label, icon }) => (
                <div key={label} className="ft-citem">
                  <div className="ft-cico">{icon}</div>
                  <a href={href} className="ft-clink">{label}</a>
                </div>
              ))}
            </div>
          </div>

          {/* CTA strip */}
          <div className="ft-cta">
            <p className="ft-cta-txt">
              Ready to grow? <strong>Let&apos;s build something remarkable.</strong>
            </p>
            <a href="mailto:hello@innovixstudio.com" className="ft-cta-btn">
              Start a Conversation
              <span className="ft-cta-btn-arrow">→</span>
            </a>
          </div>

          {/* Bottom bar */}
          <div className="ft-bottom">
            <p className="ft-copy">
              © {new Date().getFullYear()} Innovix Branding Studio. All rights reserved. Made with ✦ in Jammu, J&amp;K.
            </p>
            <span className="ft-tagline-r">Jammu&apos;s First Psychology Creative Agency</span>
          </div>
        </div>
      </footer>
    </>
  )
}
