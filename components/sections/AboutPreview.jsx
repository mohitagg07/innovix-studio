'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

function Counter({ target, suffix, duration }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)
  const ran = useRef(false)
  const d = duration || 1800

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !ran.current) {
        ran.current = true
        const num = parseFloat(target)
        const start = Date.now()
        const tick = () => {
          const elapsed = Date.now() - start
          const prog = Math.min(elapsed / d, 1)
          const ease = 1 - Math.pow(1 - prog, 3)
          setVal(Math.floor(ease * num))
          if (prog < 1) requestAnimationFrame(tick)
          else setVal(num)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.5 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [target, d])

  return <span ref={ref}>{val}{suffix}</span>
}

const STATS = [
  { v: '40',  suf: '+', label: 'Brands Transformed' },
  { v: '5',   suf: '+', label: 'Years in Industry' },
  { v: '98',  suf: '%', label: 'Client Satisfaction' },
  { v: '200', suf: '+', label: 'Projects Delivered' },
]

const VALUES = [
  {
    n: '01',
    title: 'Psychology First',
    body: 'Every strategy starts with understanding how your audience thinks, feels, and decides before we create anything.',
  },
  {
    n: '02',
    title: 'No Guesswork',
    body: 'We run deep audits before touching anything creative — evidence over assumptions, always.',
  },
  {
    n: '03',
    title: 'Full-Funnel',
    body: 'One studio covers everything from awareness to conversion. Zero handoff friction.',
  },
  {
    n: '04',
    title: 'Real Reporting',
    body: 'Clear, honest metrics every month. You always know exactly what is working and why.',
  },
]

const CHECKS = [
  "Jammu's first psychology-driven creative agency",
  'Full-funnel expertise — one partner, zero gaps',
  'Real reporting, real results, every month',
  'Serving brands across India remotely',
]

export default function AboutPreview() {
  return (
    <>
      <style>{`
        .ab-sec {
          background: linear-gradient(160deg, #F8F3EC 0%, #EDE6D8 60%, #F0E9DC 100%);
          position: relative;
          overflow: hidden;
        }
        .ab-sec::before {
          content: '';
          position: absolute; top: -100px; right: -100px;
          width: 500px; height: 500px; border-radius: 50%;
          background: radial-gradient(circle, rgba(184,135,74,0.09) 0%, transparent 70%);
          pointer-events: none;
        }

        /* Intro split */
        .ab-intro {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0;
          border-bottom: 1px solid rgba(74,14,24,0.09);
        }
        .ab-intro-l {
          padding: var(--pad-v) var(--pad-h);
          border-right: 1px solid rgba(74,14,24,0.09);
          display: flex; flex-direction: column; justify-content: center;
        }
        .ab-intro-r {
          padding: var(--pad-v) var(--pad-h);
          display: flex; flex-direction: column; justify-content: space-between;
          gap: 40px;
          position: relative; overflow: hidden;
        }
        .ab-intro-r::before {
          content: '';
          position: absolute; inset: 0;
          background-image: url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=70&auto=format&fit=crop');
          background-size: cover; background-position: center;
          opacity: 0.055; filter: saturate(0.2);
        }
        .ab-intro-r > * { position: relative; z-index: 1; }

        .ab-eyebrow {
          font-family: var(--font-inter, system-ui);
          font-size: 9px; font-weight: 700;
          letter-spacing: 0.26em; text-transform: uppercase;
          color: var(--mar);
          display: flex; align-items: center; gap: 10px;
          margin-bottom: 24px;
        }
        .ab-eyebrow::before {
          content: ''; width: 22px; height: 1.5px;
          background: var(--mar); flex-shrink: 0;
        }
        .ab-headline {
          font-family: var(--font-cormorant, 'Times New Roman', Georgia, serif);
          font-size: clamp(38px, 5.5vw, 68px);
          font-weight: 400; line-height: 1.02;
          color: var(--ink); letter-spacing: -0.02em;
          margin-bottom: 28px;
        }
        .ab-headline em { font-style: italic; color: var(--mar); }
        .ab-divider {
          width: 48px; height: 1.5px;
          background: linear-gradient(90deg, var(--mar), var(--gold));
          margin-bottom: 28px; border-radius: 2px;
        }
        .ab-body {
          font-family: var(--font-inter, system-ui);
          font-size: 14px; font-weight: 300;
          color: var(--ink3); line-height: 1.92;
          margin-bottom: 14px;
        }

        .ab-quote {
          font-family: var(--font-cormorant, Georgia, serif);
          font-size: clamp(18px, 2.2vw, 26px);
          font-style: italic; font-weight: 400;
          color: var(--ink2); line-height: 1.55;
          border-left: 3px solid var(--mar);
          padding-left: 24px;
        }
        .ab-quote-src {
          font-family: var(--font-inter, system-ui);
          font-size: 10px; font-weight: 700;
          letter-spacing: 0.14em; text-transform: uppercase;
          color: var(--mar); margin-top: 12px;
          padding-left: 24px; display: block; opacity: 0.65;
        }

        .ab-checks { display: flex; flex-direction: column; gap: 12px; }
        .ab-check {
          display: flex; align-items: flex-start; gap: 12px;
          font-family: var(--font-inter, system-ui);
          font-size: 13px; color: var(--ink2);
          font-weight: 300; line-height: 1.6;
        }
        .ab-check-mark {
          width: 18px; height: 18px; border-radius: 50%;
          background: var(--mar);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0; margin-top: 1px;
        }

        /* Stats */
        .ab-stats {
          display: grid; grid-template-columns: repeat(4, 1fr);
          border-bottom: 1px solid rgba(74,14,24,0.09);
        }
        .ab-stat {
          padding: 40px var(--pad-h);
          border-right: 1px solid rgba(74,14,24,0.09);
          text-align: center; transition: background 0.3s;
        }
        .ab-stat:last-child { border-right: none; }
        .ab-stat:hover { background: rgba(74,14,24,0.025); }
        .ab-stat-v {
          font-family: var(--font-cormorant, Georgia, serif);
          font-size: clamp(42px, 5vw, 64px); font-weight: 400;
          line-height: 1; color: var(--mar);
          margin-bottom: 8px; display: block;
        }
        .ab-stat-l {
          font-family: var(--font-inter, system-ui);
          font-size: 11px; font-weight: 500;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--ink3);
        }

        /* Values */
        .ab-values {
          display: grid; grid-template-columns: repeat(2, 1fr);
          border-bottom: 1px solid rgba(74,14,24,0.09);
        }
        .ab-val {
          padding: 40px var(--pad-h);
          border-right: 1px solid rgba(74,14,24,0.09);
          border-bottom: 1px solid rgba(74,14,24,0.09);
          transition: background 0.3s;
          position: relative; overflow: hidden;
        }
        .ab-val:nth-child(even)  { border-right: none; }
        .ab-val:nth-child(3),
        .ab-val:nth-child(4)     { border-bottom: none; }
        .ab-val:hover { background: rgba(74,14,24,0.025); }
        .ab-val::before {
          content: '';
          position: absolute; top: 0; left: 0; right: 0; height: 2px;
          background: linear-gradient(90deg, var(--mar), var(--gold), transparent);
          transform: scaleX(0); transform-origin: left;
          transition: transform 0.5s cubic-bezier(0.22,1,0.36,1);
        }
        .ab-val:hover::before { transform: scaleX(1); }
        .ab-val-n {
          font-family: var(--font-cormorant, Georgia, serif);
          font-size: 52px; font-weight: 300; line-height: 1;
          color: rgba(74,14,24,0.06); margin-bottom: -10px;
          user-select: none;
        }
        .ab-val-t {
          font-family: var(--font-cormorant, Georgia, serif);
          font-size: 24px; font-weight: 400;
          color: var(--ink); margin-bottom: 12px; line-height: 1.2;
        }
        .ab-val-b {
          font-family: var(--font-inter, system-ui);
          font-size: 13px; font-weight: 300;
          color: var(--ink3); line-height: 1.75;
        }

        /* CTA strip */
        .ab-cta-strip {
          padding: 48px var(--pad-h);
          display: flex; align-items: center;
          justify-content: space-between;
          gap: 24px; flex-wrap: wrap;
        }
        .ab-cta-txt {
          font-family: var(--font-cormorant, Georgia, serif);
          font-size: clamp(18px, 2.2vw, 26px);
          font-style: italic; color: var(--ink2); line-height: 1.4;
        }
        .ab-cta-txt strong { font-style: normal; color: var(--mar); font-weight: 400; }

        /* Responsive */
        @media (max-width: 900px) {
          .ab-intro   { grid-template-columns: 1fr; }
          .ab-intro-l { border-right: none; border-bottom: 1px solid rgba(74,14,24,0.09); }
          .ab-stats   { grid-template-columns: 1fr 1fr; }
          .ab-stat    { border-bottom: 1px solid rgba(74,14,24,0.09); }
          .ab-stat:nth-child(even) { border-right: none; }
        }
        @media (max-width: 540px) {
          .ab-values { grid-template-columns: 1fr; }
          .ab-val:nth-child(even) { border-right: 0; border-bottom: 1px solid rgba(74,14,24,0.09); }
          .ab-val:nth-child(4)    { border-bottom: none; }
          .ab-cta-strip { flex-direction: column; align-items: flex-start; }
        }
      `}</style>

      <section className="ab-sec">
        <div className="dot-grid" style={{ opacity: 0.3 }}/>

        <div className="ab-intro">
          <div className="ab-intro-l rv from-left">
            <div className="ab-eyebrow">About Innovix Studio</div>
            <h2 className="ab-headline">
              One Studio,<br/><em>Every Solution</em>
            </h2>
            <div className="ab-divider"/>
            <p className="ab-body">
              Innovix Studio was born in Jammu in 2020 with one ambition — to build a creative
              agency that treats every brand with the intelligence and care it deserves.
            </p>
            <p className="ab-body">
              We are Jammu&apos;s first agency to approach marketing through the lens of consumer
              behaviour — understanding how your audience thinks before crafting anything.
            </p>
            <div style={{ marginTop: '32px' }}>
              <Link href="/about" className="btn-mar">Our Full Story &rarr;</Link>
            </div>
          </div>

          <div className="ab-intro-r rv from-right d1">
            <div>
              <blockquote className="ab-quote">
                &ldquo;We do not just make things look good. We make them work — by understanding the
                psychology of why people buy.&rdquo;
              </blockquote>
              <span className="ab-quote-src">— Innovix Studio, Est. 2020</span>
            </div>

            <div className="ab-checks">
              {CHECKS.map(item => (
                <div key={item} className="ab-check">
                  <div className="ab-check-mark">
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <polyline
                        points="1,4 3.5,7 9,1"
                        stroke="#F5F0E8"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="ab-stats">
          {STATS.map((st, i) => (
            <div key={st.label} className={`ab-stat rv d${i + 1}`}>
              <span className="ab-stat-v">
                <Counter target={st.v} suffix={st.suf}/>
              </span>
              <span className="ab-stat-l">{st.label}</span>
            </div>
          ))}
        </div>

        <div className="ab-values">
          {VALUES.map((v, i) => (
            <div key={v.title} className={`ab-val rv d${i + 1}`}>
              <div className="ab-val-n">{v.n}</div>
              <div className="ab-val-t">{v.title}</div>
              <p className="ab-val-b">{v.body}</p>
            </div>
          ))}
        </div>

        <div className="ab-cta-strip rv">
          <p className="ab-cta-txt">
            Curious how we&apos;d approach<br/>
            <strong>your brand specifically?</strong>
          </p>
          <Link href="/about" className="btn-outline">Read Our Full Story &rarr;</Link>
        </div>
      </section>
    </>
  )
}
