'use client'
import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)
  const labelRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(hover: none)').matches) return

    let mx = 0, my = 0
    let rx = 400, ry = 300
    let raf, frame = 0
    let hovered = false, clicked = false
    const trails = []

    const moveDot = () => {
      const d = dotRef.current
      if (d) { d.style.left = mx + 'px'; d.style.top = my + 'px' }
    }

    const onMove = (e) => {
      mx = e.clientX; my = e.clientY
      moveDot()

      /* Spawn glitter trail every 4 frames */
      if (frame % 4 === 0) {
        const el = document.createElement('div')
        const sz = 2.5 + Math.random() * 4
        /* Gold/maroon/cream palette */
        const cols = ['#CFA068','#B8874A','#F5F0E8','rgba(207,160,104,0.7)','#4A0E18']
        const col  = cols[Math.floor(Math.random() * cols.length)]
        const vx   = (Math.random() - 0.5) * 2
        const vy   = (Math.random() - 0.5) * 1.8 - 0.8
        /* Random shape: circle or tiny diamond */
        const isD  = Math.random() > 0.6
        el.style.cssText = [
          'position:fixed', 'pointer-events:none', 'z-index:9990',
          `left:${mx}px`, `top:${my}px`,
          `width:${sz}px`, `height:${sz}px`,
          `background:${col}`,
          isD ? 'transform:translate(-50%,-50%) rotate(45deg)' : `border-radius:50%;transform:translate(-50%,-50%)`,
          'transition:none',
        ].join(';')
        document.body.appendChild(el)
        trails.push({ el, vx, vy, life: 1 })
      }
      frame++
    }

    const onDown = () => {
      clicked = true
      dotRef.current?.classList.add('click')
      ringRef.current?.classList.add('click')
    }
    const onUp = () => {
      clicked = false
      dotRef.current?.classList.remove('click')
      ringRef.current?.classList.remove('click')
    }

    const getLabel = (el) => {
      if (!el) return ''
      const a = el.closest('a')
      const b = el.closest('button')
      const t = (a || b)?.textContent?.trim() || ''
      return t.length > 0 && t.length < 18 ? t : ''
    }

    const onOver = (e) => {
      const target = e.target
      if (target.closest('a,button,[data-hover]')) {
        hovered = true
        dotRef.current?.classList.add('hov')
        ringRef.current?.classList.add('hov')
        const lbl = getLabel(target)
        if (labelRef.current) {
          labelRef.current.textContent = lbl
          labelRef.current.style.opacity = lbl ? '1' : '0'
        }
      }
    }
    const onOut = (e) => {
      if (e.target.closest('a,button,[data-hover]')) {
        hovered = false
        dotRef.current?.classList.remove('hov')
        ringRef.current?.classList.remove('hov')
        if (labelRef.current) { labelRef.current.style.opacity = '0' }
      }
    }

    document.addEventListener('mousemove',  onMove,  { passive: true })
    document.addEventListener('mousedown',  onDown)
    document.addEventListener('mouseup',    onUp)
    document.addEventListener('mouseover',  onOver)
    document.addEventListener('mouseout',   onOut)

    const loop = () => {
      /* Smooth-lag ring */
      rx += (mx - rx) * 0.1
      ry += (my - ry) * 0.1
      const r = ringRef.current
      if (r) { r.style.left = rx + 'px'; r.style.top = ry + 'px' }
      const l = labelRef.current
      if (l) { l.style.left = (rx + 22) + 'px'; l.style.top = (ry - 22) + 'px' }

      /* Animate trail particles */
      for (let i = trails.length - 1; i >= 0; i--) {
        const t = trails[i]
        t.life -= 0.06
        t.vy   += 0.06   /* gravity */
        const x = parseFloat(t.el.style.left)  + t.vx
        const y = parseFloat(t.el.style.top)   + t.vy
        t.el.style.left    = x + 'px'
        t.el.style.top     = y + 'px'
        t.el.style.opacity = Math.max(0, t.life)
        t.el.style.transform = t.el.style.transform.replace(/scale\([^)]*\)/, '') + ` scale(${t.life * 0.7 + 0.15})`
        if (t.life <= 0) { t.el.remove(); trails.splice(i, 1) }
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('mousemove',  onMove)
      document.removeEventListener('mousedown',  onDown)
      document.removeEventListener('mouseup',    onUp)
      document.removeEventListener('mouseover',  onOver)
      document.removeEventListener('mouseout',   onOut)
      trails.forEach(t => t.el?.remove())
    }
  }, [])

  return (
    <>
      <style>{`
        @media (hover: none) { .cur-dot, .cur-ring, .cur-lbl { display: none !important; } }

        /* ── DOT: small 4-point star ── */
        .cur-dot {
          position: fixed;
          pointer-events: none;
          z-index: 99999;
          transform: translate(-50%, -50%);
          width: 14px; height: 14px;
          transition: transform 0.15s;
        }
        .cur-dot svg {
          display: block;
          filter: drop-shadow(0 0 5px rgba(207,160,104,0.9));
          transition: transform 0.2s cubic-bezier(0.22,1,0.36,1);
        }
        .cur-dot.hov   svg { transform: scale(2.2) rotate(45deg); filter: drop-shadow(0 0 9px rgba(207,160,104,1)); }
        .cur-dot.click svg { transform: scale(0.5); }

        /* ── RING: conic gradient that rotates ── */
        .cur-ring {
          position: fixed;
          pointer-events: none;
          z-index: 99998;
          border-radius: 50%;
          transform: translate(-50%, -50%);
          transition:
            width  0.35s cubic-bezier(0.22,1,0.36,1),
            height 0.35s cubic-bezier(0.22,1,0.36,1),
            opacity 0.3s;
          /* Conic gradient masked to thin ring */
          background: conic-gradient(
            rgba(74,14,24,0.0)   0deg,
            rgba(207,160,104,0.9) 90deg,
            rgba(184,135,74,0.5)  180deg,
            rgba(74,14,24,0.0)   360deg
          );
          -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 2px), #000 0);
          mask:         radial-gradient(farthest-side, transparent calc(100% - 2px), #000 0);
          animation: curSpin 2.2s linear infinite;
        }
        .cur-ring.hov   { width: 56px !important; height: 56px !important; opacity: 1 !important; }
        .cur-ring.click { width: 16px !important; height: 16px !important; }
        @keyframes curSpin {
          from { transform: translate(-50%,-50%) rotate(0deg);   }
          to   { transform: translate(-50%,-50%) rotate(360deg); }
        }

        /* ── LABEL: shows link text on hover ── */
        .cur-lbl {
          position: fixed;
          pointer-events: none;
          z-index: 99997;
          font-family: var(--font-inter, system-ui);
          font-size: 9px; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: #CFA068;
          background: rgba(28,4,10,0.82);
          border: 1px solid rgba(207,160,104,0.25);
          padding: 3px 8px; border-radius: 100px;
          white-space: nowrap;
          opacity: 0;
          transition: opacity 0.2s;
          transform: translate(0, -50%);
          backdrop-filter: blur(6px);
        }
      `}</style>

      {/* Star dot — exact cursor position */}
      <div ref={dotRef} className="cur-dot">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path
            d="M7 0.5 L8 5.5 L13 7 L8 8.5 L7 13.5 L6 8.5 L1 7 L6 5.5 Z"
            fill="#CFA068"
            stroke="rgba(245,230,210,0.5)"
            strokeWidth="0.3"
          />
        </svg>
      </div>

      {/* Spinning gradient ring — lags behind */}
      <div
        ref={ringRef}
        className="cur-ring"
        style={{ width: '40px', height: '40px', opacity: 0.65 }}
      />

      {/* Label tooltip on link hover */}
      <div ref={labelRef} className="cur-lbl"/>
    </>
  )
}
