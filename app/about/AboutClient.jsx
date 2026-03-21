'use client'
import Link from 'next/link'
import { useEffect, useRef, useState, useCallback } from 'react'
import CtaBand from '@/components/sections/CtaBand'

/* ── Data ── */
const VALUES = [
  { n:'01', t:'Consumer Understanding First', p:'Before any creative output, we understand how your audience thinks, feels, and decides. This informs everything.' },
  { n:'02', t:'Creative Excellence',           p:'Average work does not move markets. We hold everything to a standard that makes your brand genuinely stand out.' },
  { n:'03', t:'Radical Transparency',          p:'No jargon, no smoke. Clear reporting, honest conversations, and actionable insights every single month.' },
  { n:'04', t:'Results That Compound',         p:'Strategies designed to grow over time. Every action tied to a measurable business outcome.' },
  { n:'05', t:'Jammu Pride',                   p:'Proudly from Jammu, determined to prove that world-class creative work is built right here.' },
  { n:'06', t:'True Partnership',              p:'We work with you, not for you. When your brand grows, we grow. Invested in your success as our own.' },
]
const TEAM = [
  { i:'A', n:'Aarav Sharma',   r:'Founder & CEO',          b:'Strategist, creative thinker, and the force behind Innovix. 6 years in digital marketing.' },
  { i:'P', n:'Priya Malhotra', r:'Creative Director',       b:'Turns brand visions into stunning visual identities informed by consumer behaviour.' },
  { i:'R', n:'Rohan Gupta',    r:'Performance Lead',        b:'Manages ₹50L+ monthly ad spend. Consistently delivers 5×+ ROAS for every client.' },
  { i:'M', n:'Meera Kaul',     r:'Content & Strategy Lead', b:'Storyteller behind campaigns that stop scrolls and start real conversations.' },
]
const TIMELINE = [
  { y:'2020', t:'Founded in Jammu',             d:'Started with 3 local clients, a clear vision, and a belief that Jammu brands deserved better.' },
  { y:'2021', t:'Performance Marketing Launch', d:'Added Google and Meta Ads. First campaign delivered 4× ROAS. Team grew to 5 people.' },
  { y:'2022', t:'Pan-India Expansion',          d:'30+ active clients across India. Moved into a dedicated studio in Jammu.' },
  { y:'2023', t:'₹1Cr+ Ad Spend Managed',       d:'Crossed ₹1 Crore in total client ad budgets. Average ROAS held at 5.2×.' },
  { y:'2025', t:'Where We Are Today',           d:"40+ brand partnerships, 200+ projects delivered. Jammu's first agency to formalise consumer psychology." },
]
const STATS = [
  { v:40,  s:'+', l:'Brands Transformed' },
  { v:200, s:'+', l:'Projects Delivered' },
  { v:98,  s:'%', l:'Client Satisfaction' },
  { v:5,   s:'+', l:'Years in Industry' },
]

/* ── Counter ── */
function Counter({ end, suffix }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null); const done = useRef(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !done.current) {
        done.current = true
        const t0 = Date.now()
        const tick = () => {
          const p = Math.min((Date.now()-t0)/1500,1)
          setVal(Math.floor((1-Math.pow(1-p,3))*end))
          if (p<1) requestAnimationFrame(tick); else setVal(end)
        }
        requestAnimationFrame(tick)
      }
    },{ threshold:0.5 })
    if (ref.current) obs.observe(ref.current)
    return ()=>obs.disconnect()
  },[end])
  return <span ref={ref}>{val}{suffix}</span>
}

/* ── MAGNETIC PARTICLE CANVAS ── */
function MagneticCanvas() {
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let W, H, raf
    let mx = -1000, my = -1000

    const resize = () => {
      W = canvas.width  = canvas.offsetWidth
      H = canvas.height = canvas.offsetHeight
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    /* Create particles */
    const N = 120
    const particles = Array.from({ length: N }, (_, i) => ({
      x:  Math.random() * (W || 600),
      y:  Math.random() * (H || 400),
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r:  1.5 + Math.random() * 2.5,
      opacity: 0.15 + Math.random() * 0.45,
      // color alternates gold/maroon/cream
      col: [
        'rgba(207,160,104,',
        'rgba(74,14,24,',
        'rgba(184,135,74,',
        'rgba(245,230,210,',
      ][i % 4],
    }))

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mx = e.clientX - rect.left
      my = e.clientY - rect.top
    }
    canvas.addEventListener('mousemove', onMove, { passive: true })

    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      const len = particles.length

      for (let i = 0; i < len; i++) {
        const p = particles[i]

        /* Magnetic pull toward cursor */
        const dx = mx - p.x, dy = my - p.y
        const dist = Math.sqrt(dx*dx + dy*dy)
        if (dist < 140 && dist > 0) {
          const force = (140 - dist) / 140 * 0.018
          p.vx += dx / dist * force
          p.vy += dy / dist * force
        }

        /* Damping + drift */
        p.vx *= 0.97; p.vy *= 0.97
        p.x += p.vx;  p.y += p.vy

        /* Wrap */
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0

        /* Draw particle */
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.col + p.opacity + ')'
        ctx.fill()

        /* Draw connections */
        for (let j = i + 1; j < len; j++) {
          const q = particles[j]
          const ddx = p.x - q.x, ddy = p.y - q.y
          const d2 = ddx*ddx + ddy*ddy
          if (d2 < 8000) {
            const alpha = (1 - d2 / 8000) * 0.18
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `rgba(74,14,24,${alpha})`
            ctx.lineWidth = 0.6
            ctx.stroke()
          }
        }
      }
      raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      canvas.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position:'absolute', inset:0,
        width:'100%', height:'100%',
        display:'block',
      }}
    />
  )
}

/* ── TEXT SCRAMBLE ── */
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
function ScrambleText({ text, className, style, trigger }) {
  const [display, setDisplay] = useState(text)
  const raf = useRef(null)
  const frame = useRef(0)

  useEffect(() => {
    if (!trigger) return
    frame.current = 0
    const totalFrames = text.length * 3
    const step = () => {
      frame.current++
      const progress = frame.current / totalFrames
      setDisplay(text.split('').map((char, i) => {
        if (char === ' ') return ' '
        if (i / text.length < progress) return char
        return CHARS[Math.floor(Math.random() * CHARS.length)]
      }).join(''))
      if (frame.current < totalFrames) raf.current = requestAnimationFrame(step)
      else setDisplay(text)
    }
    raf.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf.current)
  }, [trigger, text])

  return <span className={className} style={style}>{display}</span>
}

/* ── MORPHING SVG BLOB ── */
function MorphBlob({ color }) {
  const pathRef = useRef(null)
  const raf = useRef(null)
  useEffect(() => {
    let t = 0
    const animate = () => {
      t += 0.008
      const s = Math.sin
      const c = Math.cos
      const r = (base, amp, freq) => base + amp * s(t * freq)
      /* 8 control points forming a blob */
      const pts = [
        [250 + r(0,40,1.1),   250 + r(-140,20,0.7)],
        [250 + r(99,25,0.8),  250 + r(-99,25,1.3)],
        [250 + r(140,20,1.5), 250 + r(0,30,0.9)],
        [250 + r(99,30,0.6),  250 + r(99,20,1.7)],
        [250 + r(0,35,1.2),   250 + r(140,25,0.8)],
        [250 + r(-99,25,1.0), 250 + r(99,30,1.1)],
        [250 + r(-140,22,0.7),250 + r(0,25,1.4)],
        [250 + r(-99,30,1.3), 250 + r(-99,20,0.6)],
      ]
      /* Build smooth curve */
      let d = `M ${pts[0][0]} ${pts[0][1]}`
      for (let i = 0; i < pts.length; i++) {
        const curr = pts[i]
        const next = pts[(i+1) % pts.length]
        const mx = (curr[0]+next[0])/2
        const my = (curr[1]+next[1])/2
        d += ` Q ${curr[0]} ${curr[1]} ${mx} ${my}`
      }
      d += ' Z'
      if (pathRef.current) pathRef.current.setAttribute('d', d)
      raf.current = requestAnimationFrame(animate)
    }
    animate()
    return () => cancelAnimationFrame(raf.current)
  }, [])

  return (
    <svg
      viewBox="0 0 500 500"
      style={{ position:'absolute', inset:0, width:'100%', height:'100%', opacity:0.12 }}
    >
      <path ref={pathRef} fill={color} />
    </svg>
  )
}

/* ── SCROLL-REVEAL COUNTER ── */
function AnimStat({ v, s, l, delay }) {
  const [vis, setVis] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true) },{ threshold:0.5 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  },[])
  return (
    <div
      ref={ref}
      style={{
        opacity: vis?1:0, transform: vis?'translateY(0)':'translateY(20px)',
        transition: `all 0.8s ${delay}s cubic-bezier(.22,1,.36,1)`,
        textAlign:'center', padding:'clamp(22px,3vw,36px) clamp(14px,2vw,24px)',
        borderRight:'1px solid rgba(245,240,232,0.08)',
      }}
    >
      <span style={{
        fontFamily:'var(--font-cormorant,Georgia,serif)',
        fontSize:'clamp(34px,5vw,54px)',fontWeight:400,lineHeight:1,
        color:'#CFA068',display:'block',marginBottom:6,
      }}>
        <Counter end={v} suffix={s}/>
      </span>
      <span style={{fontSize:'9px',fontWeight:700,letterSpacing:'.18em',textTransform:'uppercase',color:'rgba(245,240,232,0.38)'}}>
        {l}
      </span>
    </div>
  )
}


export default function AboutClient() {
  const [heroVis, setHeroVis] = useState(false)
  const [scramble, setScramble] = useState(false)
  const heroRef = useRef(null)

  useEffect(() => {
    const t = setTimeout(() => { setHeroVis(true); setScramble(true) }, 200)
    return () => clearTimeout(t)
  },[])

  return (
    <>
      <style>{`
        @keyframes ab-sheen   { 0%,100%{opacity:0;transform:translateX(-100%) skewX(-15deg)} 40%{opacity:1} 60%{opacity:1} 99%{opacity:0;transform:translateX(100%) skewX(-15deg)} }
        @keyframes ab-spin    { to{transform:translate(-50%,-50%) rotate(360deg)} }
        @keyframes ab-spinr   { to{transform:translate(-50%,-50%) rotate(-360deg)} }
        @keyframes ab-pulse   { 0%,100%{transform:scale(1);opacity:.12} 50%{transform:scale(1.06);opacity:.18} }
        @keyframes ab-scan    { 0%{top:0;opacity:0} 5%{opacity:1} 95%{opacity:1} 100%{top:100%;opacity:0} }
        @keyframes ab-float   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes ab-fade-up { from{opacity:0;transform:translateY(32px);filter:blur(6px)} to{opacity:1;transform:translateY(0);filter:blur(0)} }

        /* ── HERO ── */
        .about-hero {
          min-height: 100vh;
          background: linear-gradient(135deg,#1C0A0F 0%,#4A0E18 55%,#2E0810 100%);
          display: flex; align-items: center;
          padding: clamp(100px,15vh,140px) var(--pad-h) clamp(60px,8vh,100px);
          position: relative; overflow: hidden;
        }
        .about-hero-grid {
          position:absolute;inset:0;
          background-image: linear-gradient(rgba(245,240,232,.028) 1px,transparent 1px),
                            linear-gradient(90deg,rgba(245,240,232,.028) 1px,transparent 1px);
          background-size:72px 72px;
          mask-image:radial-gradient(ellipse 90% 90% at 50% 50%,black,transparent);
        }
        .about-hero-sheen {
          position:absolute;inset:0;pointer-events:none;
          background:linear-gradient(105deg,transparent 20%,rgba(207,160,104,.10) 50%,transparent 80%);
          animation:ab-sheen 8s ease-in-out infinite;
        }
        .about-hero-content { position:relative;z-index:2;max-width:680px; }

        .ab-eyebrow {
          display:inline-flex;align-items:center;gap:8px;
          background:rgba(245,240,232,.08);border:1px solid rgba(245,240,232,.15);
          color:rgba(245,240,232,.65);font-size:9px;font-weight:700;
          letter-spacing:.24em;text-transform:uppercase;
          padding:7px 18px;border-radius:100px;margin-bottom:28px;
          backdrop-filter:blur(10px);
        }
        .ab-eyebrow::before{content:'';width:5px;height:5px;background:#CFA068;border-radius:50%;animation:ab-pulse 2s ease-in-out infinite;}

        .ab-h1 {
          font-family:var(--font-cormorant,Georgia,serif);
          font-size:clamp(48px,9vw,96px);font-weight:400;line-height:.98;
          color:#F5F0E8;letter-spacing:-0.03em;margin-bottom:24px;
        }
        .ab-h1 em{font-style:italic;color:#CFA068;}

        .ab-hero-sub{font-size:15px;font-weight:300;color:rgba(245,240,232,.5);line-height:1.85;max-width:420px;margin-bottom:36px;}

        .ab-ctas{display:flex;gap:14px;flex-wrap:wrap;}
        .ab-cta-gold{
          background:#CFA068;border:none;color:#1C0A0F;
          font-family:var(--font-inter,system-ui);font-size:12px;font-weight:700;
          letter-spacing:.12em;text-transform:uppercase;
          padding:14px 32px;border-radius:100px;cursor:pointer;
          text-decoration:none;display:inline-flex;align-items:center;gap:8px;
          transition:all .3s cubic-bezier(.22,1,.36,1);
          box-shadow:0 6px 24px rgba(207,160,104,.35);
        }
        .ab-cta-gold:hover{transform:translateY(-2px);box-shadow:0 10px 32px rgba(207,160,104,.45);}
        .ab-cta-ghost{
          background:transparent;border:1.5px solid rgba(245,240,232,.2);color:rgba(245,240,232,.65);
          font-family:var(--font-inter,system-ui);font-size:12px;font-weight:600;
          letter-spacing:.12em;text-transform:uppercase;
          padding:13px 28px;border-radius:100px;cursor:pointer;
          text-decoration:none;display:inline-flex;align-items:center;gap:8px;
          transition:all .3s;backdrop-filter:blur(8px);
        }
        .ab-cta-ghost:hover{border-color:rgba(245,240,232,.4);color:#F5F0E8;}

        /* Floating stats in hero */
        .ab-hero-stats{
          position:absolute;right:var(--pad-h);top:50%;
          transform:translateY(-50%);
          display:flex;flex-direction:column;gap:12px;
          z-index:2;
        }
        .ab-hero-stat{
          background:rgba(28,10,15,.7);backdrop-filter:blur(20px);
          border:1px solid rgba(207,160,104,.2);border-radius:12px;
          padding:14px 20px;min-width:170px;
          display:flex;align-items:center;gap:12px;
          animation:ab-float 4s ease-in-out infinite;
        }
        .ab-hero-stat:nth-child(2){animation-delay:-2s;}
        .ab-hero-stat:nth-child(3){animation-delay:-1s;}

        /* ── STATS BAR ── */
        .ab-stats-bar{
          display:grid;grid-template-columns:repeat(4,1fr);
          background:#4A0E18;border-bottom:1px solid rgba(245,240,232,.06);
        }

        /* ── PARTICLE SECTION ── */
        .ab-particle-sec{
          position:relative;overflow:hidden;
          background:var(--ow);
          padding:var(--pad-v) var(--pad-h);
          display:grid;grid-template-columns:1fr 1fr;
          gap:clamp(40px,6vw,80px);align-items:center;
          min-height:600px;
        }
        .ab-particle-bg{
          position:absolute;inset:0;
          pointer-events:none;
        }
        /* Particle canvas takes left side */
        .ab-canvas-wrap{
          position:relative;
          height:clamp(360px,45vw,520px);
          border-radius:20px;
          overflow:hidden;
          border:1px solid rgba(74,14,24,.08);
          background:linear-gradient(145deg,#EDE8DF,#E4DBCA);
          box-shadow:0 30px 80px rgba(74,14,24,.10);
        }
        .ab-canvas-overlay{
          position:absolute;inset:0;z-index:2;
          display:flex;align-items:center;justify-content:center;
          pointer-events:none;
        }
        .ab-canvas-label{
          font-family:var(--font-cormorant,Georgia,serif);
          font-size:clamp(22px,3vw,32px);font-weight:400;
          color:rgba(74,14,24,.7);text-align:center;
          letter-spacing:-0.01em;
        }
        .ab-canvas-sub{
          font-size:8px;font-weight:700;letter-spacing:.28em;
          text-transform:uppercase;color:rgba(74,14,24,.35);
          margin-top:6px;text-align:center;
        }

        /* Text side */
        .ab-story-p{font-size:14px;font-weight:300;color:var(--ink3);line-height:1.92;margin-bottom:12px;}

        /* ── VALUES ── */
        .ab-vals{padding:var(--pad-v) var(--pad-h);background:var(--ow2);position:relative;overflow:hidden;}
        .ab-val-grid{
          display:grid;grid-template-columns:repeat(3,1fr);
          gap:1px;background:rgba(74,14,24,.09);
          border:1px solid rgba(74,14,24,.09);border-radius:16px;
          overflow:hidden;margin-top:48px;
        }
        .ab-val-card{
          background:var(--ow);
          padding:clamp(24px,3vw,36px) clamp(20px,2.5vw,30px);
          position:relative;overflow:hidden;transition:background .3s;
        }
        .ab-val-card:hover{background:var(--ow2);}
        .ab-val-card::after{
          content:'';position:absolute;top:0;left:0;right:0;height:2.5px;
          background:linear-gradient(90deg,var(--mar),var(--gold),transparent);
          transform:scaleX(0);transform-origin:left;
          transition:transform .55s cubic-bezier(.22,1,.36,1);
        }
        .ab-val-card:hover::after{transform:scaleX(1);}
        .ab-val-n{font-family:var(--font-cormorant,Georgia,serif);font-size:48px;font-weight:300;color:rgba(74,14,24,.07);line-height:1;margin-bottom:-6px;}
        .ab-val-t{font-family:var(--font-cormorant,Georgia,serif);font-size:19px;font-weight:400;color:var(--ink);margin-bottom:10px;line-height:1.2;}
        .ab-val-p{font-size:12.5px;color:var(--ink3);line-height:1.75;font-weight:300;}

        /* ── TEAM ── */
        .ab-team{padding:var(--pad-v) var(--pad-h);background:var(--ow);position:relative;overflow:hidden;}
        .ab-team-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:48px;position:relative;z-index:1;}
        .ab-tc{
          background:var(--ow2);border:1px solid rgba(74,14,24,.08);
          border-radius:16px;padding:clamp(22px,3vw,30px) clamp(16px,2vw,22px);
          text-align:center;transition:all .4s cubic-bezier(.22,1,.36,1);
          position:relative;overflow:hidden;
        }
        .ab-tc:hover{transform:translateY(-6px);box-shadow:0 20px 48px rgba(74,14,24,.11);border-color:rgba(74,14,24,.22);}
        .ab-tc::before{
          content:'';position:absolute;top:0;left:0;right:0;height:2px;
          background:linear-gradient(90deg,transparent,var(--mar),transparent);
          opacity:0;transition:opacity .4s;
        }
        .ab-tc:hover::before{opacity:1;}
        .ab-av{
          width:62px;height:62px;border-radius:50%;
          background:linear-gradient(135deg,#4A0E18,#3A0A12);
          display:flex;align-items:center;justify-content:center;
          font-family:var(--font-cormorant,Georgia,serif);font-size:22px;font-style:italic;color:#F5F0E8;
          margin:0 auto 14px;border:2.5px solid rgba(207,160,104,.3);
          box-shadow:0 4px 16px rgba(74,14,24,.22);
          transition:transform .4s;
        }
        .ab-tc:hover .ab-av{transform:scale(1.08);}

        /* ── TIMELINE ── */
        .ab-tl{padding:var(--pad-v) var(--pad-h);background:var(--ow2);}
        .ab-tl-list{margin-top:40px;position:relative;}
        .ab-tl-list::before{
          content:'';position:absolute;left:calc(60px + 16px);top:0;bottom:0;width:1px;
          background:linear-gradient(to bottom,rgba(74,14,24,.2),transparent);
        }
        .ab-tl-row{display:flex;gap:20px;padding:28px 0;border-bottom:1px solid rgba(74,14,24,.07);}
        .ab-tl-year{font-family:var(--font-cormorant,Georgia,serif);font-size:24px;font-weight:400;color:#4A0E18;width:60px;flex-shrink:0;padding-top:4px;}
        .ab-tl-dot{width:32px;height:32px;border-radius:50%;border:1.5px solid rgba(74,14,24,.22);background:var(--ow2);display:flex;align-items:center;justify-content:center;flex-shrink:0;z-index:1;margin-top:2px;transition:all .3s;}
        .ab-tl-row:hover .ab-tl-dot{background:#4A0E18;border-color:#4A0E18;}
        .ab-tl-di{width:8px;height:8px;border-radius:50%;background:#4A0E18;transition:background .3s;}
        .ab-tl-row:hover .ab-tl-di{background:#F5F0E8;}
        .ab-tl-t{font-family:var(--font-cormorant,Georgia,serif);font-size:20px;font-weight:400;color:var(--ink);margin-bottom:5px;}
        .ab-tl-d{font-size:13px;color:var(--ink3);line-height:1.75;font-weight:300;}

        /* ── RESPONSIVE ── */
        @media(max-width:1100px){
          .ab-hero-stats{display:none;}
        }
        @media(max-width:900px){
          .about-hero{padding:120px 24px 60px;min-height:auto;}
          .ab-stats-bar{grid-template-columns:1fr 1fr;}
          .ab-stats-bar > div{border-bottom:1px solid rgba(245,240,232,.08);}
          .ab-stats-bar > div:nth-child(2){border-right:none;}
          .ab-particle-sec{grid-template-columns:1fr;gap:36px;padding:52px 24px;}
          .ab-canvas-wrap{height:320px;}
          .ab-vals{padding:52px 24px;}
          .ab-val-grid{grid-template-columns:1fr 1fr;}
          .ab-team{padding:52px 24px;}
          .ab-team-grid{grid-template-columns:1fr 1fr;}
          .ab-tl{padding:52px 24px;}
          .ab-tl-list::before{left:calc(48px + 16px);}
          .ab-tl-year{width:48px;font-size:20px;}
        }
        @media(max-width:540px){
          .about-hero{padding:100px 18px 50px;}
          .ab-h1{font-size:clamp(40px,12vw,60px);}
          .ab-stats-bar{grid-template-columns:1fr 1fr;}
          .ab-val-grid{grid-template-columns:1fr;}
          .ab-team-grid{grid-template-columns:1fr 1fr;}
          .ab-tl-list::before{display:none;}
          .ab-tl-year{width:40px;font-size:18px;}
          .ab-hero-stat{min-width:140px;}
        }
      `}</style>

      <div className="dot-grid" style={{position:'absolute',inset:0,opacity:.18,pointerEvents:'none',zIndex:0}}/>

      {/* ═══ HERO ═══ */}
      <section className="about-hero" ref={heroRef}>
        <div className="about-hero-grid"/>
        <div className="about-hero-sheen"/>

        {/* Morphing blob BG */}
        <div style={{position:'absolute',inset:0,pointerEvents:'none',zIndex:0}}>
          <MorphBlob color="#CFA068"/>
        </div>

        <div className="about-hero-content">
          <div
            className="ab-eyebrow"
            style={{
              opacity: heroVis?1:0,
              transform: heroVis?'translateY(0)':'translateY(20px)',
              transition:'all 0.7s cubic-bezier(.22,1,.36,1)',
            }}
          >
            Our Story
          </div>

          <h1 className="ab-h1" style={{
            opacity: heroVis?1:0,
            transform: heroVis?'translateY(0)':'translateY(28px)',
            filter: heroVis?'blur(0)':'blur(8px)',
            transition:'all 0.9s 0.1s cubic-bezier(.22,1,.36,1)',
          }}>
            We Are<br/>
            <span style={{display:'inline-flex',alignItems:'baseline',gap:0}}>
              <ScrambleText
                text="Inno"
                trigger={scramble}
                style={{
                  fontFamily:'var(--font-inter,system-ui)',fontWeight:900,
                  fontStyle:'normal',color:'#CFA068',
                  letterSpacing:'-0.03em',fontSize:'inherit',
                }}
              />
              <ScrambleText
                text="vix Studio"
                trigger={scramble}
                style={{
                  fontFamily:"'Times New Roman',Georgia,serif",fontWeight:400,
                  fontStyle:'italic',color:'#CFA068',fontSize:'inherit',
                }}
              />
            </span>
          </h1>

          <p className="ab-hero-sub" style={{
            opacity: heroVis?1:0,
            transform: heroVis?'translateY(0)':'translateY(20px)',
            transition:'all 0.8s 0.25s cubic-bezier(.22,1,.36,1)',
          }}>
            A creative marketing agency born in Jammu with one ambition — to build brands that endure by understanding how people think.
          </p>

          <div className="ab-ctas" style={{
            opacity: heroVis?1:0,
            transform: heroVis?'translateY(0)':'translateY(16px)',
            transition:'all 0.7s 0.4s cubic-bezier(.22,1,.36,1)',
          }}>
            <Link href="/services" className="ab-cta-gold">Our Services →</Link>
            <Link href="mailto:hello@innovixstudio.com" className="ab-cta-ghost">Free Strategy Call</Link>
          </div>
        </div>

        {/* Floating stats — desktop only */}
        <div className="ab-hero-stats">
          {[['40+','Brands'],['200+','Projects'],['98%','Satisfaction']].map(([v,l],i)=>(
            <div key={l} className="ab-hero-stat" style={{
              opacity: heroVis?1:0,
              transform: heroVis?'translateX(0)':'translateX(30px)',
              transition:`all 0.8s ${0.5+i*0.12}s cubic-bezier(.22,1,.36,1)`,
            }}>
              <span style={{fontFamily:'var(--font-cormorant,Georgia,serif)',fontSize:'28px',fontWeight:400,color:'#CFA068',lineHeight:1}}>{v}</span>
              <span style={{fontSize:'10px',fontWeight:600,letterSpacing:'.12em',textTransform:'uppercase',color:'rgba(245,240,232,.45)'}}>{l}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ STATS BAR ═══ */}
      <div className="ab-stats-bar">
        {STATS.map((s,i)=>(
          <AnimStat key={s.l} v={s.v} s={s.s} l={s.l} delay={i*0.1}/>
        ))}
      </div>

      {/* ═══ PARTICLE + STORY ═══ */}
      <section className="ab-particle-sec">
        {/* Canvas on the LEFT */}
        <div className="rv from-left">
          <div className="ab-canvas-wrap">
            <MagneticCanvas/>
            <div className="ab-canvas-overlay">
              <div>
                <div className="ab-canvas-label">
                  <span style={{fontFamily:'var(--font-inter,system-ui)',fontWeight:900,letterSpacing:'-0.03em',fontStyle:'normal'}}>Inno</span><span style={{fontFamily:"'Times New Roman',Georgia,serif",fontStyle:'italic',fontWeight:400}}>vix</span>
                </div>
                <div className="ab-canvas-sub">Move your cursor &nbsp;·&nbsp; Est. 2020 · Jammu</div>
              </div>
            </div>
            {/* Morphing blob inside canvas */}
            <div style={{position:'absolute',inset:0,opacity:0.35,pointerEvents:'none'}}>
              <MorphBlob color="#4A0E18"/>
            </div>
          </div>
        </div>

        {/* Story text on the RIGHT */}
        <div className="rv from-right d1">
          <div className="sec-label">Who We Are</div>
          <h2 className="sec-title" style={{marginBottom:'14px'}}>Built on a<br/><em>Single Belief</em></h2>
          <div className="divider"/>
          <p className="ab-story-p">Innovix Studio was founded in Jammu in 2020 with one mission — to be the creative marketing partner that brands actually deserve. One that thinks like an owner and executes like a world-class agency.</p>
          <p className="ab-story-p">We noticed most marketing in J&K was produced without truly understanding why people buy. So we built something different — a studio where consumer psychology is the foundation of everything.</p>
          <p className="ab-story-p">Proud to be from Jammu. Proud to be raising the standard here.</p>
          <div style={{marginTop:'28px',display:'flex',gap:'12px',flexWrap:'wrap'}}>
            <Link href="/services" className="btn-mar">Our Services →</Link>
          </div>
        </div>
      </section>

      {/* ═══ VALUES ═══ */}
      <section className="ab-vals">
        <div className="rv" style={{textAlign:'center'}}>
          <div className="sec-label center">What Drives Us</div>
          <h2 className="sec-title">Our Core <em>Values</em></h2>
        </div>
        <div className="ab-val-grid">
          {VALUES.map((v,i)=>(
            <div key={v.n} className={`ab-val-card rv d${(i%3)+1}`}>
              <div className="ab-val-n">{v.n}</div>
              <div className="ab-val-t">{v.t}</div>
              <p className="ab-val-p">{v.p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ TEAM ═══ */}
      <section className="ab-team">
        <div className="dot-grid" style={{opacity:.26}}/>
        <div style={{position:'relative',zIndex:1}}>
          <div className="rv" style={{textAlign:'center'}}>
            <div className="sec-label center">The Team</div>
            <h2 className="sec-title">People Behind the <em>Magic</em></h2>
          </div>
          <div className="ab-team-grid">
            {TEAM.map((m,i)=>(
              <div key={m.n} className={`ab-tc rv d${i+1}`}>
                <div className="ab-av">{m.i}</div>
                <div style={{fontFamily:'var(--font-cormorant,Georgia,serif)',fontSize:'17px',fontWeight:400,color:'var(--ink)',marginBottom:'3px'}}>{m.n}</div>
                <div style={{fontSize:'8px',letterSpacing:'.14em',textTransform:'uppercase',color:'#4A0E18',marginBottom:'10px'}}>{m.r}</div>
                <p style={{fontSize:'12px',color:'var(--ink3)',lineHeight:1.7,fontWeight:300}}>{m.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TIMELINE ═══ */}
      <section className="ab-tl">
        <div className="rv">
          <div className="sec-label">Our Journey</div>
          <h2 className="sec-title">How We Got <em>Here</em></h2>
        </div>
        <div className="ab-tl-list">
          {TIMELINE.map((t,i)=>(
            <div key={t.y} className={`ab-tl-row rv d${(i%4)+1}`}>
              <div className="ab-tl-year">{t.y}</div>
              <div className="ab-tl-dot"><div className="ab-tl-di"/></div>
              <div>
                <div className="ab-tl-t">{t.t}</div>
                <p className="ab-tl-d">{t.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBand
        title="Let's Write Your"
        em="Success Story"
        cta1={{label:'Start a Project',href:'mailto:hello@innovixstudio.com'}}
        cta2={{label:'Our Services',href:'/services'}}
      />
    </>
  )
}
