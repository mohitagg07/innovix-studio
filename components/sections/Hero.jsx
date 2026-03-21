'use client'
import { useEffect, useState, useRef } from 'react'
import Link from 'next/link'

const WORDS = ['Experiences', 'Presence', 'Identity']
const STATS = [
  { v:'40+',  l:'Brands' },
  { v:'98%',  l:'Satisfaction' },
  { v:'5×',   l:'Avg. ROAS' },
]

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0)
  const [visible, setVisible] = useState(true)
  const canvasRef = useRef(null)

  /* Word crossfade */
  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setWordIdx(i => (i + 1) % WORDS.length)
        setVisible(true)
      }, 350)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  /* Magnetic particle canvas */
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let W, H, raf
    let mx = -999, my = -999
    const particles = []
    const shoots = []

    const resize = () => {
      W = canvas.width  = canvas.offsetWidth
      H = canvas.height = canvas.offsetHeight
      particles.length = 0
      for (let i = 0; i < 150; i++) {
        particles.push({
          x:  Math.random() * W,
          y:  Math.random() * H,
          vx: (Math.random()-.5)*.35,
          vy: (Math.random()-.5)*.35,
          r:  .5 + Math.random()*1.6,
          a:  .08 + Math.random()*.52,
          sp: .003 + Math.random()*.01,
          ph: Math.random()*Math.PI*2,
          gold: Math.random() > .68,
        })
      }
    }
    resize()
    window.addEventListener('resize', resize, { passive:true })

    const onMove = e => {
      const r = canvas.getBoundingClientRect()
      mx = e.clientX - r.left
      my = e.clientY - r.top
    }
    window.addEventListener('mousemove', onMove, { passive:true })

    const spawnShoot = () => {
      if (shoots.length >= 2) return
      const sx  = Math.random()*W*.6 + W*.15
      const sy  = Math.random()*H*.3
      const ang = Math.PI/6 + Math.random()*(Math.PI/9)
      shoots.push({ x:sx, y:sy, vx:Math.cos(ang)*5.2, vy:Math.sin(ang)*2.4, len:85+Math.random()*65, life:1 })
    }
    const shootInt = setInterval(spawnShoot, 3400)

    const draw = () => {
      ctx.clearRect(0, 0, W, H)

      /* Centre glow */
      const g = ctx.createRadialGradient(W*.5, H*.42, 0, W*.5, H*.42, W*.55)
      g.addColorStop(0, 'rgba(92,18,32,.20)')
      g.addColorStop(1, 'transparent')
      ctx.fillStyle = g; ctx.fillRect(0,0,W,H)

      const len = particles.length
      for (let i = 0; i < len; i++) {
        const p = particles[i]

        /* Magnetic pull */
        const dx = mx - p.x, dy = my - p.y
        const dist = Math.sqrt(dx*dx+dy*dy)
        if (dist < 160 && dist > 0) {
          const f = (160-dist)/160*.016
          p.vx += dx/dist*f; p.vy += dy/dist*f
        }

        p.vx *= .97; p.vy *= .97
        p.x += p.vx; p.y += p.vy
        if (p.x<0) p.x=W; if (p.x>W) p.x=0
        if (p.y<0) p.y=H; if (p.y>H) p.y=0

        p.ph += p.sp
        const a = p.a*(.5+.5*Math.sin(p.ph))
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2)
        ctx.fillStyle = p.gold ? `rgba(207,160,104,${a})` : `rgba(245,230,210,${a})`
        ctx.fill()

        /* Connections */
        for (let j = i+1; j < len; j++) {
          const q = particles[j]
          const dd = (p.x-q.x)**2+(p.y-q.y)**2
          if (dd < 7500) {
            ctx.beginPath()
            ctx.moveTo(p.x,p.y); ctx.lineTo(q.x,q.y)
            ctx.strokeStyle = `rgba(207,160,104,${(1-dd/7500)*.12})`
            ctx.lineWidth = .5; ctx.stroke()
          }
        }
      }

      /* Shooting stars */
      for (let i = shoots.length-1; i >= 0; i--) {
        const s = shoots[i]
        const gr = ctx.createLinearGradient(s.x-s.vx*(s.len/5), s.y-s.vy*(s.len/5), s.x, s.y)
        gr.addColorStop(0,'transparent')
        gr.addColorStop(1,`rgba(245,230,210,${s.life*.72})`)
        ctx.beginPath()
        ctx.moveTo(s.x-s.vx*(s.len/5), s.y-s.vy*(s.len/5))
        ctx.lineTo(s.x, s.y)
        ctx.strokeStyle = gr; ctx.lineWidth = 1.3; ctx.stroke()
        s.x += s.vx; s.y += s.vy; s.life -= .022
        if (s.life<=0) shoots.splice(i,1)
      }

      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      clearInterval(shootInt)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <>
      <style>{`
        .hw {
          min-height: 100vh;
          position: relative; overflow: hidden;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          text-align: center;
          padding: clamp(110px,16vh,140px) clamp(20px,5vw,80px) clamp(90px,11vh,120px);
          background: radial-gradient(ellipse 105% 95% at 50% 35%,
            #5C1020 0%, #3E0B14 42%, #1C0408 100%);
          cursor: none;
        }

        .hw-canvas {
          position:absolute;inset:0;width:100%;height:100%;
          display:block;z-index:0;pointer-events:none;
        }

        /* Multi-layer overlay */
        .hw-ov {
          position:absolute;inset:0;z-index:1;pointer-events:none;
          background:
            linear-gradient(to bottom,rgba(18,3,8,.55) 0%,transparent 25%,transparent 65%,rgba(18,3,8,.82) 100%),
            radial-gradient(ellipse 75% 70% at 50% 46%,transparent 36%,rgba(10,2,4,.58) 100%);
        }

        /* Gold sheen sweep */
        .hw-sheen {
          position:absolute;inset:0;z-index:1;pointer-events:none;
          background:linear-gradient(110deg,transparent 30%,rgba(207,160,104,.08) 50%,transparent 70%);
          animation:hwSheen 10s ease-in-out infinite;
        }
        @keyframes hwSheen{
          0%,100%{opacity:0;transform:translateX(-110%) skewX(-8deg)}
          38%{opacity:1}62%{opacity:1}
          99%{opacity:0;transform:translateX(110%) skewX(-8deg)}
        }

        /* Ambient orbs */
        .hw-orb{position:absolute;border-radius:50%;pointer-events:none;z-index:1;filter:blur(88px);}
        .hw-orb-1{width:clamp(260px,34vw,500px);height:clamp(260px,34vw,500px);top:-8%;left:10%;
          background:radial-gradient(circle,rgba(92,18,32,.55),transparent 70%);
          animation:hwOrb 13s ease-in-out infinite;}
        .hw-orb-2{width:clamp(200px,26vw,370px);height:clamp(200px,26vw,370px);top:6%;right:6%;
          background:radial-gradient(circle,rgba(207,160,104,.10),transparent 70%);
          animation:hwOrb 17s ease-in-out infinite reverse;}
        .hw-orb-3{width:clamp(160px,20vw,280px);height:clamp(160px,20vw,280px);bottom:3%;left:30%;
          background:radial-gradient(circle,rgba(74,14,24,.44),transparent 70%);
          animation:hwOrb 20s ease-in-out infinite 5s;}
        @keyframes hwOrb{0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-24px) scale(1.08)}}

        /* Grid */
        .hw-grid{
          position:absolute;inset:0;z-index:1;pointer-events:none;
          background-image:
            linear-gradient(rgba(245,230,210,.026) 1px,transparent 1px),
            linear-gradient(90deg,rgba(245,230,210,.026) 1px,transparent 1px);
          background-size:72px 72px;
          mask-image:radial-gradient(ellipse 82% 82% at 50% 50%,black,transparent);
        }

        /* Sparkle dots — static, no JS = no hydration issue */
        .hw-sp{
          position:absolute;border-radius:50%;
          background:rgba(245,230,210,.5);pointer-events:none;z-index:2;
          animation:hwSp linear infinite;
        }
        @keyframes hwSp{
          0%{opacity:0;transform:translateY(0) scale(0)}
          14%{opacity:1} 86%{opacity:.45}
          100%{opacity:0;transform:translateY(-80px) scale(1.3)}
        }

        /* Content */
        .hw-content{
          position:relative;z-index:3;
          display:flex;flex-direction:column;align-items:center;
          width:100%;max-width:960px;
        }

        @keyframes hwUp{
          from{opacity:0;transform:translateY(24px);filter:blur(5px)}
          to{opacity:1;transform:translateY(0);filter:blur(0)}
        }

        /* Badge */
        .hw-badge{
          display:inline-flex;align-items:center;gap:9px;
          background:rgba(245,230,210,.075);
          border:1px solid rgba(245,230,210,.22);
          padding:8px 22px;border-radius:100px;
          font-family:var(--font-inter,system-ui);
          font-size:clamp(8px,.9vw,10px);font-weight:700;
          letter-spacing:.22em;text-transform:uppercase;
          color:rgba(245,230,210,.72);
          margin-bottom:clamp(22px,3vh,32px);
          backdrop-filter:blur(14px);
          animation:hwUp .72s .05s both;
        }
        .hw-bdot{
          width:5px;height:5px;border-radius:50%;background:#CFA068;flex-shrink:0;
          animation:hwPulse 2s ease infinite;
        }
        @keyframes hwPulse{0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.22;transform:scale(.45)}}

        /* LOGO — Inter 900 + Times italic, optically balanced */
        .hw-logo{ margin-bottom:0; animation:hwUp .88s .12s both; }
        .hw-logo-row{display:flex;align-items:baseline;justify-content:center;line-height:.9;}
        .hw-inno{
          font-family:var(--font-inter,system-ui);font-weight:900;
          font-size:clamp(64px,11.8vw,150px);color:#F5F0E8;letter-spacing:-0.03em;
          text-shadow:0 0 100px rgba(245,230,210,.15),0 4px 12px rgba(0,0,0,.55);
        }
        .hw-vix{
          font-family:'Times New Roman',Georgia,serif;font-style:italic;font-weight:400;
          font-size:clamp(78px,14.5vw,184px);color:#F5F0E8;
          letter-spacing:-0.01em;
          text-shadow:0 0 100px rgba(245,230,210,.15),0 4px 12px rgba(0,0,0,.55);
        }
        .hw-sub{
          font-family:var(--font-inter,system-ui);
          font-size:clamp(7px,.9vw,10.5px);letter-spacing:.65em;text-transform:uppercase;
          color:rgba(245,230,210,.28);display:block;text-align:center;
          margin-top:clamp(6px,1vh,12px);
          margin-bottom:clamp(18px,2.5vh,28px);
        }

        /* Tagline — all one line, baseline aligned */
        .hw-tagline{
          display:flex;align-items:baseline;justify-content:center;
          gap:clamp(10px,1.4vw,20px);
          margin-bottom:clamp(28px,4vh,44px);
          animation:hwUp .88s .22s both;
          flex-wrap:nowrap;
        }
        .hw-tw{
          font-family:'Times New Roman',Georgia,serif;
          font-size:clamp(18px,2.5vw,34px);font-weight:400;font-style:italic;
          color:rgba(245,230,210,.42);letter-spacing:.02em;white-space:nowrap;
        }
        /* Flip word — gold, same font family as hw-tw for harmony */
        .hw-flip{
          display:inline-block;
          font-family:'Times New Roman',Georgia,serif;
          font-style:italic;font-weight:400;
          font-size:clamp(18px,2.5vw,34px);
          color:#CFA068;
          white-space:nowrap;
          filter:drop-shadow(0 0 20px rgba(207,160,104,.8));
          position:relative;
          transition:opacity .4s ease, transform .4s cubic-bezier(.22,1,.36,1);
        }
        .hw-flip::after{
          content:'';position:absolute;bottom:-4px;left:0;right:0;height:1px;
          background:linear-gradient(90deg,transparent,rgba(207,160,104,.6),transparent);
        }
        .hw-flip-show{ opacity:1; transform:translateY(0); }
        .hw-flip-hide{ opacity:0; transform:translateY(-6px); }
        /* CTAs */
        .hw-ctas{
          display:flex;gap:clamp(10px,1.5vw,16px);
          margin-bottom:clamp(30px,4.5vh,48px);
          animation:hwUp .88s .34s both;
          flex-wrap:wrap;justify-content:center;
        }
        .hw-bp{
          font-family:var(--font-inter,system-ui);font-size:12.5px;font-weight:700;
          letter-spacing:.1em;text-transform:uppercase;
          background:#F5F0E8;color:#1C0408;
          padding:15px 38px;border-radius:100px;text-decoration:none;
          display:inline-flex;align-items:center;gap:6px;
          transition:all .32s cubic-bezier(.22,1,.36,1);
          box-shadow:0 6px 30px rgba(0,0,0,.4),0 0 0 1px rgba(245,230,210,.12);
        }
        .hw-bp:hover{background:#fff;transform:translateY(-3px);box-shadow:0 12px 42px rgba(0,0,0,.45);}
        .hw-bs{
          font-family:var(--font-inter,system-ui);font-size:12.5px;font-weight:600;
          letter-spacing:.08em;text-transform:uppercase;
          background:transparent;color:rgba(245,230,210,.78);
          padding:14px 34px;border-radius:100px;text-decoration:none;
          display:inline-flex;align-items:center;gap:6px;
          border:1.5px solid rgba(207,160,104,.45);
          transition:all .32s cubic-bezier(.22,1,.36,1);
        }
        .hw-bs:hover{border-color:#CFA068;color:#CFA068;transform:translateY(-3px);box-shadow:0 6px 26px rgba(207,160,104,.22);}

        /* Stats */
        .hw-stats{
          display:flex;gap:0;
          animation:hwUp .88s .48s both;
          flex-wrap:wrap;justify-content:center;
        }
        .hw-stat{
          padding:0 clamp(20px,3.2vw,36px);
          border-right:1px solid rgba(245,230,210,.15);
          text-align:center;
        }
        .hw-stat:first-child{padding-left:0;}
        .hw-stat:last-child{border-right:none;padding-right:0;}
        .hw-sv{
          font-family:var(--font-cormorant,'Times New Roman',Georgia,serif);
          font-size:clamp(28px,3.8vw,46px);font-weight:400;color:#CFA068;
          line-height:1;display:block;margin-bottom:5px;
          text-shadow:0 0 26px rgba(207,160,104,.48);
        }
        .hw-sl{
          font-size:clamp(7.5px,.85vw,9.5px);font-weight:700;
          letter-spacing:.16em;text-transform:uppercase;color:rgba(245,230,210,.35);
        }

        /* Scroll hint */
        .hw-scroll{
          position:absolute;bottom:clamp(18px,2.8vh,30px);left:50%;
          transform:translateX(-50%);
          display:flex;flex-direction:column;align-items:center;gap:6px;z-index:3;
          animation:hwUp 1s .88s both;
        }
        .hw-sline{
          width:1px;height:38px;
          background:linear-gradient(to bottom,#CFA068,transparent);
          animation:hwSline 2.2s ease-in-out infinite;
        }
        @keyframes hwSline{0%,100%{opacity:.5;transform:scaleY(1)} 50%{opacity:.12;transform:scaleY(.42)}}
        .hw-stxt{font-size:7.5px;letter-spacing:.24em;text-transform:uppercase;color:rgba(245,230,210,.38);}

        /* Mobile */
        @media(max-width:768px){
          .hw{padding:96px 20px 80px;}
          .hw-ctas{flex-direction:column;align-items:center;}
          .hw-ctas a{width:100%;max-width:290px;text-align:center;justify-content:center;}
          .hw-tagline{gap:10px;}
          .hw-fw{width:clamp(130px,40vw,180px);}
          .hw-stat{padding:0 14px;}
        }
        @media(prefers-reduced-motion:reduce){
          .hw-sheen,.hw-orb-1,.hw-orb-2,.hw-orb-3{animation:none!important;}
        }
      `}</style>

      <section className="hw">
        {/* Magnetic particle canvas */}
        <canvas ref={canvasRef} className="hw-canvas" aria-hidden="true"/>

        <div className="hw-ov"    aria-hidden="true"/>
        <div className="hw-sheen" aria-hidden="true"/>
        <div className="hw-orb hw-orb-1" aria-hidden="true"/>
        <div className="hw-orb hw-orb-2" aria-hidden="true"/>
        <div className="hw-orb hw-orb-3" aria-hidden="true"/>
        <div className="hw-grid"  aria-hidden="true"/>

        {/* Static sparkles */}
        <div className="hw-sp" style={{left:'9%', bottom:'27%',width:'2.5px',height:'2.5px',animationDuration:'6.2s', animationDelay:'0s'}}   aria-hidden="true"/>
        <div className="hw-sp" style={{left:'25%',bottom:'15%',width:'2px',  height:'2px',  animationDuration:'8.1s', animationDelay:'1.3s'}} aria-hidden="true"/>
        <div className="hw-sp" style={{left:'50%',bottom:'9%', width:'3px',  height:'3px',  animationDuration:'7.2s', animationDelay:'2.2s'}} aria-hidden="true"/>
        <div className="hw-sp" style={{left:'73%',bottom:'21%',width:'2px',  height:'2px',  animationDuration:'9.4s', animationDelay:'0.6s'}} aria-hidden="true"/>
        <div className="hw-sp" style={{left:'87%',bottom:'33%',width:'2.8px',height:'2.8px',animationDuration:'6.8s', animationDelay:'1.7s'}} aria-hidden="true"/>

        <div className="hw-content">

          {/* Badge */}
          <div className="hw-badge">
            <span className="hw-bdot"/>
            Jammu&apos;s First Psychology Creative Agency
          </div>

          {/* Logo */}
          <div className="hw-logo">
            <div className="hw-logo-row">
              <span className="hw-inno">Inno</span>
              <span className="hw-vix">vix</span>
            </div>
            <span className="hw-sub">Branding Studio</span>
          </div>

          {/* Tagline with flip word */}
          <div className="hw-tagline">
            <span className="hw-tw">Where</span>
            <span className="hw-tw">Brands</span>
            <span className="hw-tw">Become</span>
            <span className={`hw-flip ${visible ? 'hw-flip-show' : 'hw-flip-hide'}`}>
              {WORDS[wordIdx]}
            </span>
          </div>

          {/* CTAs */}
          <div className="hw-ctas">
            <Link href="/services" className="hw-bp">Explore Services</Link>
            <a href="mailto:hello@innovixstudio.com" className="hw-bs">Book Free Call →</a>
          </div>

          {/* Stats */}
          <div className="hw-stats">
            {STATS.map(s => (
              <div key={s.l} className="hw-stat">
                <span className="hw-sv">{s.v}</span>
                <span className="hw-sl">{s.l}</span>
              </div>
            ))}
          </div>

        </div>

        {/* Scroll indicator */}
        <div className="hw-scroll" aria-hidden="true">
          <div className="hw-sline"/>
          <span className="hw-stxt">Scroll</span>
        </div>

      </section>
    </>
  )
}