'use client'
import { useEffect, useRef, useState } from 'react'

const STEPS = [
  {
    n: 1, title: 'DISCOVER', sub: 'Research & Audit', color: '#B8874A',
    body: 'We map your brand, audience, and competitors before touching anything. Evidence over assumptions — always.',
    labels: ['BRAND AUDIT','AUDIENCE MAPPING','COMPETITOR RESEARCH','KPI TARGETS','MARKET POSITIONING','CONSUMER PSYCHOLOGY'],
  },
  {
    n: 2, title: 'STRATEGISE', sub: 'Psychology Plan', color: '#9B6ABF',
    body: 'A plan built around how your audience thinks and decides — before a single pixel is designed.',
    labels: ['PSYCHOGRAPHICS','COMPETITION RESEARCH','BRAND AFFINITY','REGRESSION ANALYTICS','CAMPAIGN POSITIONING','CHANNEL INTEGRATIONS'],
  },
  {
    n: 3, title: 'EXECUTE', sub: 'Build & Launch', color: '#5A8FD4',
    body: 'Creative and technical teams build with precision and speed — never compromising on craft.',
    labels: ['CREATIVE DIRECTION','WEB DEVELOPMENT','CONTENT PRODUCTION','CAMPAIGN LAUNCH','QUALITY ASSURANCE','BRAND ROLLOUT'],
  },
  {
    n: 4, title: 'OPTIMISE', sub: 'Grow & Scale', color: '#4AAA7A',
    body: 'We measure everything, test relentlessly, and compound growth every month.',
    labels: ['PERFORMANCE TRACKING','A/B TESTING','GROWTH REPORTING','SCALING STRATEGY','ROI ANALYSIS','REINVESTMENT PLAN'],
  },
]

/* 6 pre-computed unit vectors — no Math.cos/sin = no hydration mismatch */
const PTS = [
  { dx:  0,     dy: -1    },
  { dx:  0.866, dy: -0.5  },
  { dx:  0.866, dy:  0.5  },
  { dx:  0,     dy:  1    },
  { dx: -0.866, dy:  0.5  },
  { dx: -0.866, dy: -0.5  },
]

export default function Process() {
  const [active,   setActive]   = useState(0)
  const [progress, setProgress] = useState(0)
  const [visible,  setVisible]  = useState(false)
  const [entering, setEntering] = useState(false)
  const secRef   = useRef(null)
  const timerRef = useRef(null)
  const progRef  = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setVisible(true)
    }, { threshold: 0.2 })
    if (secRef.current) obs.observe(secRef.current)
    return () => obs.disconnect()
  }, [])

  const startTimer = (idx) => {
    clearInterval(timerRef.current)
    clearInterval(progRef.current)
    setProgress(0)
    let p = 0
    progRef.current  = setInterval(() => { p = Math.min(p + 1.4, 100); setProgress(p) }, 55)
    timerRef.current = setTimeout(() => {
      setEntering(true)
      setTimeout(() => {
        setActive(a => { const n = (a + 1) % 4; startTimer(n); return n })
        setEntering(false)
      }, 320)
    }, 4000)
  }

  useEffect(() => {
    if (visible) startTimer(0)
    return () => { clearInterval(timerRef.current); clearInterval(progRef.current) }
  }, [visible])

  const goTo = (i) => { setActive(i); startTimer(i) }
  const s = STEPS[active]

  const R  = 170   /* orbit radius */
  const CX = 280, CY = 280, SZ = 560

  return (
    <>
      <style>{`
        .prc { background: var(--ow2); padding: var(--pad-v) var(--pad-h); position: relative; overflow: hidden; }
        .prc::before, .prc::after {
          content: ''; position: absolute; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(74,14,24,.10), transparent);
        }
        .prc::before { top: 0; } .prc::after { bottom: 0; }

        /* Header */
        .prc-hdr { text-align: center; margin-bottom: 52px; }

        /* Two-col layout: left = text, right = orbit */
        .prc-body {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: 60px;
          align-items: center;
          max-width: 1100px;
          margin: 0 auto;
        }

        /* Left panel */
        .prc-left {}

        /* Step tabs */
        .prc-tabs {
          display: flex; flex-direction: column;
          gap: 0;
          border: 1px solid rgba(74,14,24,0.09);
          border-radius: 14px;
          overflow: hidden;
          margin-bottom: 28px;
        }
        .prc-tab {
          padding: 16px 22px;
          cursor: pointer;
          background: var(--ow);
          border-bottom: 1px solid rgba(74,14,24,0.07);
          display: flex; align-items: center; gap: 14px;
          transition: background 0.25s;
          position: relative; overflow: hidden;
        }
        .prc-tab:last-child { border-bottom: none; }
        .prc-tab:hover { background: var(--ow2); }
        .prc-tab.pta { background: var(--ow); }

        /* Progress bar inside active tab */
        .prc-tab-prog {
          position: absolute; top: 0; left: 0; height: 2px;
          transition: background 0.4s;
        }

        .prc-tab-dot {
          width: 10px; height: 10px; border-radius: 50%;
          flex-shrink: 0; transition: all 0.3s;
        }
        .prc-tab-n {
          font-family: var(--font-inter, system-ui);
          font-size: 9px; font-weight: 700;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: rgba(74,14,24,0.35); flex-shrink: 0;
          transition: color 0.3s;
        }
        .prc-tab.pta .prc-tab-n { color: var(--prc-col); }
        .prc-tab-label {
          font-family: var(--font-cormorant, Georgia, serif);
          font-size: 18px; font-weight: 400;
          color: rgba(28,10,15,0.4);
          transition: all 0.3s;
        }
        .prc-tab.pta .prc-tab-label { color: var(--ink); font-style: italic; }

        /* Content area */
        .prc-content {
          transition: opacity 0.32s, transform 0.32s;
        }
        .prc-content.pce { opacity: 0; transform: translateY(12px); }

        .prc-content-sub {
          font-family: var(--font-inter, system-ui);
          font-size: 9px; font-weight: 700;
          letter-spacing: 0.22em; text-transform: uppercase;
          color: var(--prc-col);
          display: flex; align-items: center; gap: 8px;
          margin-bottom: 12px;
          transition: color 0.4s;
        }
        .prc-content-sub::before { content: ''; width: 18px; height: 1.5px; background: currentColor; flex-shrink: 0; }

        .prc-content-title {
          font-family: var(--font-cormorant, Georgia, serif);
          font-size: clamp(30px, 3.5vw, 44px);
          font-weight: 400; line-height: 1.06;
          color: var(--ink); letter-spacing: -0.01em;
          margin-bottom: 14px;
        }
        .prc-content-body {
          font-family: var(--font-inter, system-ui);
          font-size: 14px; font-weight: 300;
          color: var(--ink3); line-height: 1.85;
        }

        /* Right: orbit */
        .prc-right {
          display: flex; align-items: center; justify-content: center;
        }
        .prc-svg-wrap {
          width: 100%; max-width: 500px;
          transition: opacity 0.5s;
        }

        /* SVG orbit label transitions */
        .orb-label { transition: opacity 0.5s ease; }
        .orb-dot   { transition: opacity 0.5s ease, r 0.4s ease; }

        /* Bottom progress track */
        .prc-prog-track {
          height: 2px;
          background: rgba(74,14,24,0.08);
          border-radius: 2px;
          overflow: hidden;
          margin-top: 20px;
        }
        .prc-prog-fill {
          height: 100%; border-radius: 2px;
          transition: background 0.5s;
        }

        /* Dot nav */
        .prc-dots { display: flex; gap: 8px; align-items: center; margin-top: 16px; justify-content: flex-start; }
        .prc-dot {
          width: 7px; height: 7px; border-radius: 50%;
          border: none; cursor: pointer; padding: 0;
          background: rgba(74,14,24,0.18);
          transition: all 0.3s;
        }
        .prc-dot.pda {
          transform: scale(1.7);
          background: var(--prc-col);
          box-shadow: 0 0 8px color-mix(in srgb, var(--prc-col) 50%, transparent);
        }

        @media (max-width: 900px) {
          .prc-body { grid-template-columns: 1fr; gap: 36px; }
          .prc-right { order: -1; }
          .prc-svg-wrap { max-width: 360px; }
        }
        @media (max-width: 540px) {
          .prc-svg-wrap { max-width: 300px; }
          .prc-tab { padding: 14px 16px; }
          .prc-tab-label { font-size: 15px; }
        }
      `}</style>

      <section
        className="prc rv"
        ref={secRef}
        style={{ '--prc-col': s.color }}
      >
        <div className="dot-grid" style={{ opacity: 0.25 }}/>
        <div style={{ position: 'relative', zIndex: 1 }}>

          {/* Header */}
          <div className="prc-hdr">
            <div className="sec-label center">How It Works</div>
            <h2 className="sec-title">Our Process, <em>Your Results</em></h2>
          </div>

          <div className="prc-body">

            {/* LEFT: tabs + content */}
            <div className="prc-left">
              <div className="prc-tabs">
                {STEPS.map((step, i) => (
                  <div
                    key={step.n}
                    className={`prc-tab${active === i ? ' pta' : ''}`}
                    style={{ '--prc-col': step.color }}
                    onClick={() => goTo(i)}
                  >
                    <div
                      className="prc-tab-prog"
                      style={{
                        width:      active === i ? progress + '%' : i < active ? '100%' : '0%',
                        background: step.color,
                      }}
                    />
                    <div className="prc-tab-dot" style={{
                      background:  active === i ? step.color : 'rgba(74,14,24,0.18)',
                      boxShadow:   active === i ? `0 0 8px ${step.color}80` : 'none',
                    }}/>
                    <span className="prc-tab-n">0{step.n}</span>
                    <span className="prc-tab-label">{step.title}</span>
                  </div>
                ))}
              </div>

              <div className={`prc-content${entering ? ' pce' : ''}`}>
                <div className="prc-content-sub" style={{ color: s.color }}>{s.sub}</div>
                <h3 className="prc-content-title">{s.title}</h3>
                <p className="prc-content-body">{s.body}</p>
              </div>

              {/* Progress + dots */}
              <div className="prc-prog-track">
                <div
                  className="prc-prog-fill"
                  style={{
                    width:      progress + '%',
                    background: `linear-gradient(90deg, ${s.color}, ${STEPS[(active + 1) % 4].color})`,
                  }}
                />
              </div>
              <div className="prc-dots">
                {STEPS.map((step, i) => (
                  <button
                    key={i}
                    className={`prc-dot${active === i ? ' pda' : ''}`}
                    style={{ '--prc-col': step.color }}
                    onClick={() => goTo(i)}
                    aria-label={`Step ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* RIGHT: orbit SVG */}
            <div className="prc-right">
              <div className="prc-svg-wrap">
                <svg
                  viewBox={`0 0 ${SZ} ${SZ}`}
                  width="100%" height="100%"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ display: 'block' }}
                >
                  {/* Outer orbit circle — draws itself when visible */}
                  <circle
                    cx={CX} cy={CY} r={R}
                    stroke={`${s.color}45`}
                    strokeWidth="1.2"
                    strokeDasharray="1069"
                    strokeDashoffset={visible ? 0 : 1069}
                    style={{ transition: `stroke-dashoffset 1.8s cubic-bezier(0.22,1,0.36,1), stroke 0.5s` }}
                  />

                  {/* Inner circle */}
                  <circle
                    cx={CX} cy={CY} r={R * 0.55}
                    stroke={`${s.color}20`}
                    strokeWidth="0.8"
                    strokeDasharray="587"
                    strokeDashoffset={visible ? 0 : 587}
                    style={{ transition: `stroke-dashoffset 2s 0.2s cubic-bezier(0.22,1,0.36,1), stroke 0.5s` }}
                  />

                  {/* Satellite dots + labels */}
                  {PTS.map((pt, i) => {
                    const px = CX + R * pt.dx
                    const py = CY + R * pt.dy
                    const LR = 238
                    const lx = CX + LR * pt.dx
                    const ly = CY + LR * pt.dy
                    const anchor = pt.dx < -0.1 ? 'end' : pt.dx > 0.1 ? 'start' : 'middle'

                    return (
                      <g key={i} className="orb-dot" style={{ opacity: visible ? 1 : 0, transitionDelay: `${0.3 + i * 0.08}s` }}>
                        <circle
                          cx={px} cy={py} r="6.5"
                          stroke={`${s.color}70`}
                          strokeWidth="1.2"
                          fill="rgba(245,240,232,0.95)"
                          style={{ transition: 'stroke 0.5s' }}
                        />
                        <text
                          x={lx} y={ly}
                          textAnchor={anchor}
                          dominantBaseline="middle"
                          fontSize="9"
                          fontFamily="system-ui, sans-serif"
                          fontWeight="700"
                          letterSpacing="1.4"
                          fill="rgba(74,14,24,0.50)"
                          className="orb-label"
                          style={{ opacity: visible ? 1 : 0, transitionDelay: `${0.5 + i * 0.08}s` }}
                        >
                          {s.labels[i]}
                        </text>
                      </g>
                    )
                  })}

                  {/* Center text */}
                  <text
                    x={CX} y={CY - 20}
                    textAnchor="middle" dominantBaseline="middle"
                    fontSize="34" fontFamily="Georgia, serif" fontWeight="700" letterSpacing="-1"
                    fill={`rgba(74,14,24,0.82)`}
                    style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.6s 0.6s ease' }}
                  >
                    {s.title.split(' ')[0]}
                  </text>
                  <text
                    x={CX} y={CY + 22}
                    textAnchor="middle" dominantBaseline="middle"
                    fontSize="34" fontFamily="Georgia, serif" fontWeight="700" letterSpacing="-1"
                    fill={`rgba(74,14,24,0.82)`}
                    style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.6s 0.7s ease' }}
                  >
                    THE {(active + 1) === 1 ? 'RESEARCH' : (active + 1) === 2 ? 'STRATEGY' : (active + 1) === 3 ? 'BUILD' : 'GROWTH'}
                  </text>
                </svg>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}
