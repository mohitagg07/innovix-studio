'use client'
import { useState } from 'react'
import Link from 'next/link'
import CtaBand from '@/components/sections/CtaBand'

const SVCS = [
  {
    n:'01', color:'#B8874A',
    t:'Social Media Handling',
    short:'Full ownership — strategy, content, community growth, and monthly analytics.',
    desc:'Complete social media management informed by how your audience actually consumes content and what drives real engagement. Every post is planned, designed, and measured.',
    tags:['Instagram','Facebook','LinkedIn','YouTube','Reels','Content Calendars'],
    points:['Monthly content calendar planned 30 days in advance','Custom graphics, Reel production, and caption writing','Hashtag research and algorithm optimisation','Community management and DM handling','Monthly analytics report with actionable insights'],
    cards:[{t:'Platforms',p:'Instagram, Facebook, LinkedIn, YouTube Shorts. Specialised in Instagram and LinkedIn for the Indian market.'},{t:'Delivery',p:'Starter: 12 posts/month. Growth: 20 posts/month. All content approved before publishing.'},{t:'Outcome',p:'Follower growth, engagement rate improvement, and enquiries from ideal customers.'}],
    icon:(
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="21" cy="6" r="3"/><circle cx="7" cy="14" r="3"/><circle cx="21" cy="22" r="3"/>
        <line x1="9.6" y1="15.6" x2="18.4" y2="20.4"/><line x1="18.4" y1="7.6" x2="9.6" y2="12.4"/>
      </svg>
    ),
  },
  {
    n:'02', color:'#5A8FD4',
    t:'Web Development',
    short:'Fast, SEO-ready websites built to convert — backed by user behaviour science.',
    desc:'Every design decision is backed by how users actually navigate and decide online. We build sites that rank, convert, and grow with your business.',
    tags:['Next.js','React','Shopify','WordPress','E-Commerce','Landing Pages'],
    points:['Custom UI/UX design based on conversion-focused principles','Mobile-first, fully responsive across all devices','Built-in SEO foundation — clean code, fast loading','Google Analytics and conversion tracking setup','3 months free bug fixes post-launch'],
    cards:[{t:'What We Build',p:'Business sites, landing pages, e-commerce stores, portfolios, booking platforms, and custom web apps.'},{t:'Timeline',p:'5-page site: 2–3 weeks. E-commerce: 4–6 weeks. Custom app: 8–12 weeks.'},{t:'Speed Promise',p:'Sub-2 second load time on every project. Fast sites rank higher and convert more visitors.'}],
    icon:(
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="24" height="16" rx="2"/><line x1="9" y1="24" x2="19" y2="24"/><line x1="14" y1="20" x2="14" y2="24"/>
        <polyline points="8,12 12,15.5 8,19"/><line x1="14" y1="19" x2="20" y2="19"/>
      </svg>
    ),
  },
  {
    n:'03', color:'#C0564A',
    t:'Performance Marketing',
    short:'Google & Meta Ads engineered for profitable ROAS from day one.',
    desc:'Paid advertising built to be profitable from day one. We combine data-driven targeting with creative that understands why people actually click and buy.',
    tags:['Google Ads','Meta Ads','Retargeting','Audience Research','A/B Testing'],
    points:['Full Google Ads — Search, Shopping, Display, YouTube','Meta Ads campaign setup and management','Creative direction and ad copywriting','Audience research, segmentation, and lookalike building','Detailed weekly reports — ROAS, CPA, conversion rate'],
    cards:[{t:'Track Record',p:'Average 5× ROAS across active client campaigns. Highest: 6.4× for an e-commerce brand in 90 days.'},{t:'Ad Budget',p:'We recommend ₹15,000/month minimum for meaningful results. Management fee discussed at your strategy call.'},{t:'Reporting',p:'No vanity metrics. Just revenue, ROAS, and conversion rate — numbers that matter.'}],
    icon:(
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="14" cy="14" r="11"/><circle cx="14" cy="14" r="7"/><circle cx="14" cy="14" r="3"/>
        <line x1="14" y1="3" x2="14" y2="7"/>
      </svg>
    ),
  },
  {
    n:'04', color:'#4AAA7A',
    t:'SEO & Growth Strategy',
    short:'Page 1 rankings for Jammu and beyond — compounding month after month.',
    desc:'Long-term organic search visibility that compounds. Technical SEO excellence paired with content written to rank for what your customers actually search.',
    tags:['Technical SEO','Local SEO','Keyword Research','Link Building','Google My Business'],
    points:['Full technical SEO audit and implementation','Keyword research focused on buyer intent','On-page optimisation for every page','Local SEO and Google My Business optimisation','High-authority backlink acquisition and monthly reports'],
    cards:[{t:'When to Expect Results',p:'Ranking movements: 30–60 days. Page 1 for targeted keywords: 3–6 months. Compounding traffic: ongoing.'},{t:'Local SEO Jammu',p:'We specialise in ranking J&K businesses locally. When customers search for your services, we make sure you appear first.'},{t:'Content Strategy',p:'Content that satisfies Google AND persuades real humans — rankings and conversions together.'}],
    icon:(
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="4,20 10,13 15,17 24,7"/>
        <polyline points="19,7 24,7 24,12"/>
      </svg>
    ),
  },
  {
    n:'05', color:'#9B6ABF',
    t:'AI Product Shoot',
    short:'AI-enhanced product photography and Reels that are built to sell.',
    desc:'Professional product photography powered by AI-enhanced editing — delivering e-commerce catalogues, lifestyle content, and Reels that are sharper, faster, and built to convert.',
    tags:['E-Commerce Photography','Lifestyle Shoots','AI Enhancement','Reel Production','Catalogue'],
    points:['E-commerce photography — white background and lifestyle variants','Instagram and social-ready content shoots','Short-form video and Reel production','AI-enhanced editing for sharpness and consistency','Bulk packages available for catalogues'],
    cards:[{t:'Where We Shoot',p:'In-studio in Jammu or on-location across J&K. Remote direction available for outstation brands.'},{t:'AI Advantage',p:'AI-assisted post-production delivers cleaner, more consistent results in a fraction of the turnaround time.'},{t:'Delivery',p:'48-hour edited image delivery for standard shoots. Web-ready and print-ready formats included.'}],
    icon:(
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 9a2 2 0 012-2h3l2-3h6l2 3h3a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2z"/>
        <circle cx="14" cy="15" r="4"/>
      </svg>
    ),
  },
  {
    n:'06', color:'#4A0E18',
    t:'Brand & Creative Strategy',
    short:'The psychology-driven thinking that shapes every deliverable we produce.',
    desc:'Every service is underpinned by the same belief — understanding how your audience thinks is the most powerful advantage your brand can have. This is our lens.',
    tags:['Consumer Behaviour','Brand Psychology','Decision Architecture','Emotional Resonance'],
    points:['Consumer behaviour research and audience psychology profiling','Decision architecture — designing how customers journey toward purchase','Emotional brand positioning and narrative development','Cognitive trigger identification for your specific audience','Applied across every service — social, web, ads, SEO, photography'],
    cards:[{t:'Why Psychology?',p:"Most agencies optimise for visibility. We optimise for decision-making. Knowing why people choose brands — not just which ones — is our edge."},{t:'How It Applies',p:"It shapes how we write captions, design websites, target ads, and frame photography. It's not a separate service — it's our lens."},{t:'First in Jammu',p:"The first creative agency in J&K to formalise consumer psychology as a core practice, giving clients a genuine competitive advantage."}],
    isBadge: true,
    icon:(
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 3C9.03 3 5 7.03 5 12c0 3.1 1.5 5.84 3.8 7.6V22h10.4v-2.4C21.5 17.84 23 15.1 23 12c0-4.97-4.03-9-9-9z"/>
        <line x1="10" y1="22" x2="18" y2="22"/><line x1="11" y1="26" x2="17" y2="26"/>
      </svg>
    ),
  },
]

function ServiceCard({ s, isOpen, onToggle }) {
  return (
    <div className={`sc-wrap${isOpen?' sc-open':''}`} style={{'--sc-col':s.color}}>
      {/* Card header — always visible */}
      <div className="sc-head" onClick={onToggle}>
        {/* Sheen sweep on open */}
        <div className="sc-sheen"/>
        <div className="sc-head-left">
          <div className="sc-icon-box">{s.icon}</div>
          <div>
            <div className="sc-n">{s.n}</div>
            <h3 className="sc-title">{s.t}</h3>
            <p className="sc-short">{s.short}</p>
            <div className="sc-tags">
              {s.tags.slice(0,4).map(tag=>(
                <span key={tag} className="sc-tag">{tag}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="sc-toggle-btn" aria-label="expand">
          <span className="sc-plus">{isOpen?'−':'+'}</span>
        </div>
      </div>

      {/* Expandable body */}
      <div className="sc-body">
        <div className="sc-body-inner">
          <div className="sc-body-left">
            <p className="sc-desc">{s.desc}</p>
            <ul className="sc-points">
              {s.points.map(p=>(
                <li key={p}>
                  <span className="sc-arrow">→</span>{p}
                </li>
              ))}
            </ul>
            <button className="sc-close-btn" onClick={onToggle}>Close ↑</button>
          </div>
          <div className="sc-body-right">
            {s.cards.map(c=>(
              <div key={c.t} className="sc-info-card">
                <div className="sc-info-t">{c.t}</div>
                <p className="sc-info-p">{c.p}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ServicesClient() {
  const [open, setOpen] = useState(null)
  const toggle = id => setOpen(p => p===id ? null : id)

  return (
    <>
      <style>{`
        @keyframes svcSheen { 0%,100%{transform:translateX(-150%) skewX(-15deg);opacity:0} 30%{opacity:1} 70%{opacity:1} 99%{transform:translateX(150%) skewX(-15deg);opacity:0} }
        @keyframes heroGlow  { 0%,100%{opacity:.06} 50%{opacity:.12} }
        @keyframes fadeSlide { from{opacity:0;transform:translateY(-12px)} to{opacity:1;transform:translateY(0)} }

        /* HERO */
        .sv-hero {
          min-height: 52vh;
          background: linear-gradient(135deg,#2E0810 0%,#4A0E18 55%,#3A0A12 100%);
          padding: clamp(120px,18vw,160px) var(--pad-h) clamp(60px,8vw,90px);
          position: relative; overflow: hidden; display: flex; align-items: center;
        }
        .sv-hero::before {
          content: '';
          position: absolute; inset: 0;
          background-image: linear-gradient(rgba(245,240,232,.03) 1px,transparent 1px),
                            linear-gradient(90deg,rgba(245,240,232,.03) 1px,transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse 80% 80% at 50% 50%,black,transparent);
        }
        .sv-hero-sheen {
          position: absolute; inset: 0; pointer-events: none;
          background: linear-gradient(105deg,transparent 25%,rgba(207,160,104,.09) 50%,transparent 75%);
          animation: svcSheen 7s ease-in-out infinite;
        }
        .sv-hero-orb {
          position: absolute; border-radius: 50%;
          background: radial-gradient(circle,rgba(207,160,104,.14),transparent 70%);
          pointer-events: none; animation: heroGlow 6s ease-in-out infinite;
        }
        .sv-hero-content { position: relative; z-index: 2; }
        .sv-badge {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(245,240,232,.08); border: 1px solid rgba(245,240,232,.15);
          color: rgba(245,240,232,.65); font-size: 9px; font-weight: 700;
          letter-spacing: .22em; text-transform: uppercase;
          padding: 7px 18px; border-radius: 100px; margin-bottom: 22px;
          backdrop-filter: blur(8px);
        }
        .sv-badge::before { content:''; width:5px; height:5px; background:#CFA068; border-radius:50%; flex-shrink:0; }
        .sv-h1 {
          font-family: var(--font-cormorant,Georgia,serif);
          font-size: clamp(40px,7vw,78px); font-weight: 400; line-height: 1.0;
          color: #F5F0E8; letter-spacing: -0.02em; margin-bottom: 18px;
          max-width: 620px;
        }
        .sv-h1 em { font-style: italic; color: #CFA068; }
        .sv-sub { font-size: 14px; font-weight: 300; color: rgba(245,240,232,.5); line-height: 1.8; max-width: 420px; }

        /* SERVICE CARDS LIST */
        .sc-list {
          background: var(--ow);
        }

        /* Each card wrapper */
        .sc-wrap {
          border-bottom: 1px solid rgba(74,14,24,.08);
          transition: background .3s;
          position: relative;
        }
        .sc-wrap:first-child { border-top: none; }
        .sc-wrap.sc-open { background: var(--ow2); }

        /* Sheen effect */
        .sc-sheen {
          position: absolute; inset: 0; pointer-events: none; z-index: 0; overflow: hidden;
          opacity: 0; transition: opacity .3s;
        }
        .sc-wrap.sc-open .sc-sheen { opacity: 1; }
        .sc-sheen::before {
          content: '';
          position: absolute; inset: 0;
          background: linear-gradient(105deg,transparent 30%,rgba(207,160,104,.05) 50%,transparent 70%);
          animation: svcSheen 5s ease-in-out infinite;
        }

        /* Left color bar */
        .sc-wrap::before {
          content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 3px;
          background: var(--sc-col); transform: scaleY(0); transform-origin: top;
          transition: transform .5s cubic-bezier(.22,1,.36,1);
        }
        .sc-wrap.sc-open::before,
        .sc-wrap:hover::before { transform: scaleY(1); }

        /* Header row */
        .sc-head {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 20px; align-items: center;
          padding: clamp(28px,4vw,40px) var(--pad-h) clamp(28px,4vw,40px) calc(var(--pad-h) + 3px);
          cursor: pointer;
          position: relative; z-index: 1;
          user-select: none;
        }
        .sc-head-left { display: flex; gap: clamp(18px,3vw,32px); align-items: flex-start; }

        /* Icon box */
        .sc-icon-box {
          width: clamp(48px,6vw,60px); height: clamp(48px,6vw,60px);
          border-radius: 12px;
          border: 1px solid rgba(74,14,24,.10);
          background: var(--ow2);
          display: flex; align-items: center; justify-content: center;
          color: var(--sc-col); flex-shrink: 0;
          transition: all .4s cubic-bezier(.22,1,.36,1);
        }
        .sc-open .sc-icon-box {
          background: var(--sc-col); color: #F5F0E8;
          box-shadow: 0 8px 24px color-mix(in srgb,var(--sc-col) 30%,transparent);
          transform: rotate(-4deg) scale(1.06);
        }

        .sc-n {
          font-family: var(--font-inter,system-ui);
          font-size: 8.5px; font-weight: 700; letter-spacing: .22em; text-transform: uppercase;
          color: rgba(74,14,24,.3); margin-bottom: 6px; transition: color .3s;
        }
        .sc-open .sc-n { color: var(--sc-col); }

        .sc-title {
          font-family: var(--font-cormorant,Georgia,serif);
          font-size: clamp(20px,3vw,30px); font-weight: 400; color: var(--ink);
          line-height: 1.1; margin-bottom: 8px; transition: all .3s;
        }
        .sc-open .sc-title { font-style: italic; color: var(--sc-col); }

        .sc-short {
          font-size: 13px; font-weight: 300; color: var(--ink3); line-height: 1.7;
          max-width: 480px; margin-bottom: 12px;
        }

        .sc-tags { display: flex; flex-wrap: wrap; gap: 6px; }
        .sc-tag {
          font-size: 9px; font-weight: 600; letter-spacing: .1em; text-transform: uppercase;
          color: var(--ink3); border: 1px solid rgba(74,14,24,.11);
          background: var(--ow2); padding: 3.5px 10px; border-radius: 100px;
          transition: all .3s;
        }
        .sc-open .sc-tag {
          border-color: color-mix(in srgb,var(--sc-col) 30%,transparent);
          color: var(--sc-col);
          background: color-mix(in srgb,var(--sc-col) 6%,transparent);
        }

        /* Toggle button */
        .sc-toggle-btn {
          width: 44px; height: 44px; border-radius: 50%;
          border: 1.5px solid rgba(74,14,24,.14);
          background: transparent;
          display: flex; align-items: center; justify-content: center;
          transition: all .35s cubic-bezier(.22,1,.36,1); flex-shrink: 0;
        }
        .sc-open .sc-toggle-btn {
          background: var(--sc-col); border-color: var(--sc-col);
          box-shadow: 0 4px 16px color-mix(in srgb,var(--sc-col) 40%,transparent);
        }
        .sc-plus {
          font-size: 22px; line-height: 1; color: rgba(74,14,24,.4);
          font-weight: 200; transition: all .35s; display: block;
        }
        .sc-open .sc-plus { color: #F5F0E8; transform: rotate(180deg); }

        /* Body — accordion */
        .sc-body {
          display: grid; grid-template-rows: 0fr;
          transition: grid-template-rows .5s cubic-bezier(.22,1,.36,1);
        }
        .sc-open .sc-body { grid-template-rows: 1fr; }
        .sc-body-inner {
          overflow: hidden;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(32px,5vw,64px);
          padding: 0 var(--pad-h) 0 calc(var(--pad-h) + 3px);
        }
        .sc-open .sc-body-inner { padding-bottom: clamp(36px,5vw,52px); }

        .sc-desc { font-size: 13.5px; font-weight: 300; color: var(--ink3); line-height: 1.85; margin-bottom: 20px; }

        .sc-points { list-style: none; display: flex; flex-direction: column; gap: 10px; margin-bottom: 24px; }
        .sc-points li { font-size: 13px; color: var(--ink2); display: flex; gap: 10px; font-weight: 300; line-height: 1.65; }
        .sc-arrow { color: var(--sc-col); flex-shrink: 0; font-weight: 600; }

        .sc-close-btn {
          background: transparent; border: 1.5px solid rgba(74,14,24,.18);
          color: var(--ink3); font-size: 11px; font-family: var(--font-inter,system-ui);
          font-weight: 600; letter-spacing: .10em; text-transform: uppercase;
          padding: 9px 22px; border-radius: 100px; cursor: pointer;
          transition: all .25s;
        }
        .sc-close-btn:hover { background: var(--ow2); border-color: rgba(74,14,24,.3); color: var(--ink); }

        .sc-body-right { display: flex; flex-direction: column; gap: 10px; padding-top: 4px; }
        .sc-info-card {
          background: rgba(74,14,24,.03); border: 1px solid rgba(74,14,24,.08);
          padding: 16px 18px; border-radius: 10px; transition: all .3s;
        }
        .sc-info-card:hover { border-color: rgba(74,14,24,.18); background: rgba(74,14,24,.05); }
        .sc-info-t {
          font-size: 9.5px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase;
          color: var(--sc-col); margin-bottom: 5px;
        }
        .sc-info-p { font-size: 12.5px; color: var(--ink3); line-height: 1.7; font-weight: 300; }

        /* ── RESPONSIVE ── */
        @media (max-width:900px) {
          .sv-hero { padding: 120px 24px 60px; }
          .sc-head { padding: 24px 24px 24px 27px; }
          .sc-body-inner { grid-template-columns: 1fr; padding: 0 24px 0 27px; gap: 24px; }
        }
        @media (max-width:540px) {
          .sv-hero { padding: 100px 18px 50px; min-height: auto; }
          .sc-head { padding: 20px 18px 20px 21px; gap: 12px; }
          .sc-head-left { gap: 14px; }
          .sc-icon-box { width: 44px; height: 44px; border-radius: 10px; }
          .sc-toggle-btn { width: 38px; height: 38px; }
          .sc-plus { font-size: 18px; }
          .sc-body-inner { padding: 0 18px 0 21px; }
          .sc-open .sc-body-inner { padding-bottom: 28px; }
          .sc-tags { display: none; }
        }
      `}</style>

      {/* ── HERO ── */}
      <section className="sv-hero">
        <div className="sv-hero-sheen"/>
        <div className="sv-hero-orb" style={{width:'450px',height:'450px',right:'-80px',top:'-80px'}}/>
        <div className="sv-hero-content">
          <div className="sv-badge rv">Our Services</div>
          <h1 className="sv-h1 rv d1">Six Services,<br/><em>One Roof</em></h1>
          <p className="sv-sub rv d2">Click any service to see full details. All enquiries go directly to our team.</p>
          <div style={{marginTop:'28px',display:'flex',gap:'12px',flexWrap:'wrap'}} className="rv d3">
            <a href="mailto:hello@innovixstudio.com" className="btn-mar" style={{background:'#CFA068',borderColor:'#CFA068',color:'#1C0A0F'}}>Book Free Call</a>
            <Link href="/about" className="btn-outline" style={{borderColor:'rgba(245,240,232,.25)',color:'rgba(245,240,232,.7)'}}>About Us</Link>
          </div>
        </div>
      </section>

      {/* ── SERVICES LIST ── */}
      <div className="sc-list">
        {SVCS.map(s=>(
          <ServiceCard
            key={s.n}
            s={s}
            isOpen={open===s.n}
            onToggle={()=>toggle(s.n)}
          />
        ))}
      </div>

      <CtaBand
        title="Let's Build Your"
        em="Strategy"
        sub="All enquiries go directly to our team. Free 30-minute strategy call to begin."
        cta1={{label:'Start a Project',href:'mailto:hello@innovixstudio.com'}}
        cta2={{label:'About Us',href:'/about'}}
      />
    </>
  )
}
