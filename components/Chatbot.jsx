'use client'
import { useState, useRef, useEffect } from 'react'

/* ── Groq direct call — no server route needed ──────────────
   Key is hardcoded below. To use your own, set:
   NEXT_PUBLIC_GROQ_API_KEY=gsk_xxx in .env.local
   and restart: npm run dev
──────────────────────────────────────────────────────────── */
const GROQ_KEY = process.env.NEXT_PUBLIC_GROQ_API_KEY || ''

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions'

const SYSTEM = `You are the AI assistant for Innovix Studio — a creative marketing agency in Jammu, India. You represent the brand professionally.

RULES:
- For greetings (hi, hello, how are you) — reply warmly but briefly, then ask what you can help with
- Keep replies to 2-3 sentences max
- Sound professional and helpful, like a knowledgeable agency rep — NOT overly casual or slang
- When someone asks about starting a business or marketing — give specific, actionable advice relevant to Innovix's services
- Mention the free strategy call only once per conversation, only when genuinely relevant
- Never list all services unprompted

About Innovix Studio (use when relevant):
- Jammu's first psychology-driven creative agency
- Services: Social Media Management, Web Development (Next.js/React/Shopify), Google & Meta Ads, SEO, AI Product Shoots
- 40+ brands, 98% satisfaction, 5× average ROAS
- Free 30-min strategy call available
- Contact: hello@innovixstudio.com | +91 98765 43210
- Pricing: always custom based on scope`

async function sendMessage(messages) {
  const res = await fetch(GROQ_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + GROQ_KEY,
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'system', content: SYSTEM }, ...messages],
      max_tokens: 220,
      temperature: 0.65,
    }),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    const code = res.status
    if (code === 401) throw new Error('Invalid API key — check NEXT_PUBLIC_GROQ_API_KEY')
    if (code === 429) throw new Error('Rate limit hit — try again in a moment')
    throw new Error(err?.error?.message || 'Error ' + code)
  }

  const data = await res.json()
  return (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content
    ? data.choices[0].message.content.trim()
    : "I'm having trouble right now — please email hello@innovixstudio.com!")
}

/* ── Innovix "I✦" Avatar SVG ── */
function IxAvatar({ size = 38 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', flexShrink: 0,
      background: 'linear-gradient(135deg, #5C1220 0%, #3A0A12 100%)',
      border: '1.5px solid rgba(207,160,104,0.55)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      position: 'relative',
      boxShadow: '0 0 12px rgba(207,160,104,0.25)',
    }}>
      <svg width={size * 0.52} height={size * 0.52} viewBox="0 0 24 24" fill="none">
        <text x="3" y="17" fontFamily="Georgia,serif" fontSize="14" fontWeight="400"
          fontStyle="italic" fill="rgba(245,240,232,0.9)">I</text>
        <path d="M17 5 L18.2 7.8 L21 9 L18.2 10.2 L17 13 L15.8 10.2 L13 9 L15.8 7.8Z"
          fill="rgba(207,160,104,0.9)"/>
      </svg>
    </div>
  )
}

/* ── Toggle button SVG icon ── */
function ToggleIcon({ open }) {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <defs>
        <linearGradient id="tb-g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5F0E8"/>
          <stop offset="100%" stopColor="#CFA068"/>
        </linearGradient>
      </defs>
      {open ? (
        /* X icon */
        <>
          <line x1="7" y1="7" x2="19" y2="19" stroke="url(#tb-g)" strokeWidth="2" strokeLinecap="round"/>
          <line x1="19" y1="7" x2="7"  y2="19" stroke="url(#tb-g)" strokeWidth="2" strokeLinecap="round"/>
        </>
      ) : (
        /* Chat bubble icon */
        <>
          <path d="M4 5 C4 3.9 4.9 3 6 3 L20 3 C21.1 3 22 3.9 22 5 L22 16 C22 17.1 21.1 18 20 18 L10 18 L5 23 L6 18 C4.9 18 4 17.1 4 16 Z"
            stroke="url(#tb-g)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          <path d="M19 8 L19 8.5" stroke="rgba(207,160,104,0.7)" strokeWidth="2.5" strokeLinecap="round"/>
          <circle cx="13" cy="11.5" r="1" fill="rgba(245,240,232,0.6)"/>
          <circle cx="9"  cy="11.5" r="1" fill="rgba(245,240,232,0.6)"/>
        </>
      )}
    </svg>
  )
}

/* ── Typing dots ── */
function TypingDots() {
  return (
    <div style={{ display:'flex', gap:'4px', padding:'10px 14px',
      background:'rgba(74,14,24,0.35)', borderRadius:'12px', borderBottomLeftRadius:'4px',
      border:'1px solid rgba(74,14,24,0.3)' }}>
      {[0,1,2].map(i => (
        <span key={i} style={{
          width:'6px', height:'6px', borderRadius:'50%', background:'#CFA068',
          display:'block',
          animation:`tdot 1.4s ease-in-out ${i*0.18}s infinite`,
        }}/>
      ))}
    </div>
  )
}

const CHIPS = ['Our services', 'How to start?', 'Results timeline', 'SEO in Jammu', 'Get in touch']

export default function Chatbot() {
  const [open,    setOpen]    = useState(false)
  const [msgs,    setMsgs]    = useState([
    { role:'assistant', content:"Hey! I'm the Innovix AI assistant. What can I help you with?" }
  ])
  const [inp,     setInp]     = useState('')
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')
  const bottomRef = useRef(null)
  const inputRef  = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [msgs, loading])

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 200)
  }, [open])

  const send = async (text) => {
    const txt = (text || inp).trim()
    if (!txt || loading) return
    setInp('')
    setError('')

    const newMsgs = [...msgs, { role: 'user', content: txt }]
    setMsgs(newMsgs)
    setLoading(true)

    try {
      const reply = await sendMessage(
        newMsgs.map(m => ({ role: m.role, content: m.content }))
      )
      setMsgs(prev => [...prev, { role: 'assistant', content: reply }])
    } catch (e) {
      const msg = e.message?.includes('401')
        ? 'API key invalid. Please check the key in Chatbot.jsx line 10.'
        : e.message?.includes('429')
        ? 'Rate limit hit — wait a moment and try again!'
        : e.message?.includes('Failed to fetch') || e.message?.includes('NetworkError')
        ? 'Network error — make sure you have internet. Error: ' + e.message
        : ('Error: ' + (e.message || 'Unknown. Check browser console for details.'))
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  const onKey = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }

  return (
    <>
      <style>{`
        @keyframes tdot    { 0%,80%,100%{transform:scale(0.45);opacity:0.3} 40%{transform:scale(1);opacity:1} }
        @keyframes cbIn    { from{opacity:0;transform:scale(0.9) translateY(12px)} to{opacity:1;transform:scale(1) translateY(0)} }
        @keyframes cbRipple{ 0%{transform:scale(1);opacity:0.6} 70%{transform:scale(2);opacity:0} 100%{transform:scale(2);opacity:0} }
        @keyframes cbBob   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-3px)} }
        @keyframes msgIn   { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        @keyframes cbGlow  { 0%,100%{box-shadow:0 0 18px rgba(74,14,24,0.5),0 0 0 0 rgba(207,160,104,0.3)} 50%{box-shadow:0 0 28px rgba(74,14,24,0.7),0 0 0 6px rgba(207,160,104,0)} }

        /* ── WINDOW ── */
        .cb-win {
          position: absolute;
          bottom: 74px; right: 0;
          width: min(380px, calc(100vw - 16px));
          border-radius: 20px;
          overflow: hidden;
          animation: cbIn 0.32s cubic-bezier(0.34,1.56,0.64,1);
          background: rgba(24, 5, 10, 0.82);
          backdrop-filter: blur(32px) saturate(1.8);
          -webkit-backdrop-filter: blur(32px) saturate(1.8);
          border: 1px solid rgba(207,160,104,0.2);
          box-shadow:
            0 24px 60px rgba(6,1,3,0.7),
            0 0 0 1px rgba(207,160,104,0.08),
            inset 0 1px 0 rgba(245,240,232,0.06);
          /* Max height so it fits Chrome at 100% zoom on any screen */
          max-height: calc(100vh - 120px);
          display: flex;
          flex-direction: column;
        }

        @media (max-width: 480px) {
          .cb-win {
            position: fixed;
            bottom: 88px; right: 8px; left: 8px;
            width: auto;
            border-radius: 16px;
          }
        }

        /* ── HEADER ── */
        .cb-hdr {
          background: linear-gradient(135deg, rgba(74,14,24,0.55) 0%, rgba(40,6,14,0.7) 100%);
          padding: 16px 18px;
          display: flex; align-items: center; justify-content: space-between;
          border-bottom: 1px solid rgba(207,160,104,0.12);
        }
        .cb-hdr-title {
          font-size: 15px;
          display: flex; align-items: baseline; gap: 0;
          letter-spacing: -0.01em;
        }
        .cb-hdr-inno {
          font-family: var(--font-inter, system-ui);
          font-weight: 900;
          font-size: 16px;
          color: rgba(245,240,232,0.95);
          letter-spacing: -0.03em;
        }
        .cb-hdr-vix {
          font-family: 'Times New Roman', Georgia, serif;
          font-weight: 400;
          font-style: italic;
          font-size: 18px;
          color: rgba(245,240,232,0.95);
        }
        .cb-hdr-ai {
          font-family: var(--font-inter, system-ui);
          font-weight: 300;
          font-size: 13px;
          color: #CFA068;
          letter-spacing: 0.08em;
          margin-left: 6px;
          align-self: center;
        }
        .cb-hdr-spark {
          font-size: 13px;
          animation: cbBob 2.5s ease-in-out infinite;
          display: inline-block;
          color: #CFA068;
          margin-right: 6px;
          align-self: center;
        }
        .cb-online {
          display: flex; align-items: center; gap: 5px;
          font-family: var(--font-inter, system-ui);
          font-size: 10px; color: rgba(245,240,232,0.38);
          margin-top: 2px;
        }
        .cb-online-dot {
          width: 5px; height: 5px; border-radius: 50%;
          background: #4ade80;
          animation: cbGlow 2s ease infinite;
          box-shadow: 0 0 6px rgba(74,222,128,0.6);
        }
        .cb-close {
          width: 30px; height: 30px; border-radius: 50%;
          background: rgba(245,240,232,0.07);
          border: 1px solid rgba(245,240,232,0.1);
          color: rgba(245,240,232,0.5);
          font-size: 18px; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: all 0.2s;
          font-family: system-ui;
          flex-shrink: 0;
        }
        .cb-close:hover { background: rgba(245,240,232,0.15); color: rgba(245,240,232,0.9); }

        /* ── MESSAGES ── */
        .cb-msgs {
          flex: 1;
          min-height: 0;
          overflow-y: auto;
          padding: 14px 14px;
          display: flex; flex-direction: column; gap: 11px;
          scroll-behavior: smooth;
        }
        .cb-msgs::-webkit-scrollbar { width: 2px; }
        .cb-msgs::-webkit-scrollbar-thumb { background: rgba(207,160,104,0.3); border-radius: 2px; }

        .cb-msg-row {
          display: flex; gap: 10px; align-items: flex-end;
          animation: msgIn 0.28s ease-out;
        }
        .cb-msg-row.user { flex-direction: row-reverse; }

        .cb-bubble {
          max-width: 80%;
          padding: 10px 14px;
          font-family: var(--font-inter, system-ui);
          font-size: 13px; line-height: 1.65;
          border-radius: 14px;
        }
        .cb-bubble-ai {
          background: rgba(74,14,24,0.4);
          border: 1px solid rgba(74,14,24,0.35);
          border-bottom-left-radius: 4px;
          color: rgba(245,240,232,0.88);
        }
        .cb-bubble-user {
          background: linear-gradient(135deg, rgba(207,160,104,0.22), rgba(184,135,74,0.15));
          border: 1px solid rgba(207,160,104,0.22);
          border-bottom-right-radius: 4px;
          color: rgba(245,240,232,0.92);
          font-weight: 500;
          text-align: right;
        }

        /* Error */
        .cb-error {
          font-family: var(--font-inter, system-ui);
          font-size: 11.5px; color: rgba(245,100,100,0.8);
          text-align: center; padding: 6px 14px;
        }

        /* ── CHIPS ── */
        .cb-chips {
          padding: 8px 14px 4px;
          display: flex; gap: 6px; flex-wrap: wrap;
          border-top: 1px solid rgba(245,240,232,0.05);
          background: rgba(14,3,8,0.4);
        }
        .cb-chip {
          font-family: var(--font-inter, system-ui);
          font-size: 10.5px; font-weight: 400;
          border: 1px solid rgba(245,240,232,0.12);
          color: rgba(245,240,232,0.45);
          padding: 4px 12px; border-radius: 100px;
          background: rgba(245,240,232,0.04);
          cursor: pointer;
          transition: all 0.2s;
          white-space: nowrap;
        }
        .cb-chip:hover {
          border-color: rgba(207,160,104,0.5);
          color: #CFA068;
          background: rgba(207,160,104,0.06);
        }

        /* ── INPUT AREA ── */
        .cb-inp-area {
          display: flex; gap: 8px; align-items: center;
          padding: 10px 14px 14px;
          background: rgba(10,2,6,0.55);
          border-top: 1px solid rgba(245,240,232,0.05);
        }
        .cb-inp {
          flex: 1;
          background: rgba(245,240,232,0.06);
          border: 1px solid rgba(245,240,232,0.1);
          color: rgba(245,240,232,0.88);
          padding: 10px 14px;
          font-family: var(--font-inter, system-ui);
          font-size: 13px; font-weight: 300;
          border-radius: 10px; outline: none;
          transition: all 0.28s;
          resize: none;
        }
        .cb-inp::placeholder { color: rgba(245,240,232,0.28); }
        .cb-inp:focus {
          border-color: rgba(207,160,104,0.45);
          background: rgba(245,240,232,0.09);
          box-shadow: 0 0 0 3px rgba(207,160,104,0.07);
        }
        .cb-send {
          width: 40px; height: 40px; border-radius: 10px; flex-shrink: 0;
          background: linear-gradient(135deg, #5C1220, #4A0E18);
          border: 1px solid rgba(207,160,104,0.3);
          cursor: pointer; display: flex; align-items: center; justify-content: center;
          transition: all 0.22s;
        }
        .cb-send:hover:not(:disabled) {
          background: linear-gradient(135deg, #7A1A2E, #5C1220);
          border-color: rgba(207,160,104,0.55);
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(74,14,24,0.4);
        }
        .cb-send:disabled { opacity: 0.35; cursor: not-allowed; }
        .cb-send svg { color: rgba(245,240,232,0.85); }

        /* ── POWERED BY ── */
        .cb-powered {
          font-family: var(--font-inter, system-ui);
          font-size: 9px; letter-spacing: 0.12em;
          color: rgba(245,240,232,0.18);
          text-align: center; padding: 0 14px 10px;
          background: rgba(10,2,6,0.55);
        }

        /* ── TOGGLE BUTTON ── */
        .cb-toggle-wrap { position: relative; }
        .cb-btn {
          width: 58px; height: 58px; border-radius: 50%;
          background: linear-gradient(135deg, #5C1220 0%, #3A0A12 100%);
          border: 1.5px solid rgba(207,160,104,0.45);
          cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: all 0.28s cubic-bezier(0.22,1,0.36,1);
          animation: cbGlow 3s ease-in-out infinite;
          box-shadow: 0 4px 20px rgba(74,14,24,0.5);
          position: relative; z-index: 1;
        }
        .cb-btn:hover {
          transform: scale(1.08) translateY(-2px);
          border-color: rgba(207,160,104,0.7);
          box-shadow: 0 8px 30px rgba(74,14,24,0.6);
          animation: none;
        }
        /* Ripple ring — only when closed */
        .cb-ripple {
          position: absolute; inset: 0; border-radius: 50%;
          border: 1.5px solid rgba(207,160,104,0.35);
          animation: cbRipple 2.8s ease-out infinite;
          pointer-events: none;
        }
        .cb-ripple-2 {
          position: absolute; inset: 0; border-radius: 50%;
          border: 1.5px solid rgba(207,160,104,0.2);
          animation: cbRipple 2.8s ease-out 0.7s infinite;
          pointer-events: none;
        }
        /* Notification badge */
        .cb-badge {
          position: absolute; top: -3px; right: -3px;
          width: 20px; height: 20px; border-radius: 50%;
          background: #CFA068; color: #3A0A12;
          font-family: var(--font-inter, system-ui);
          font-size: 10px; font-weight: 800;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 0 10px rgba(207,160,104,0.6);
          animation: cbIn 0.4s cubic-bezier(0.34,1.56,0.64,1);
          z-index: 2;
        }
      `}</style>

      <div style={{
        position: 'fixed', bottom: '24px', right: '24px',
        zIndex: 500, display: 'flex', flexDirection: 'column', alignItems: 'flex-end',
      }}>
        {/* ── CHAT WINDOW ── */}
        {open && (
          <div className="cb-win">

            {/* Header */}
            <div className="cb-hdr">
              <div style={{ display:'flex', alignItems:'center', gap:'11px' }}>
                <IxAvatar size={40}/>
                <div>
                  <div className="cb-hdr-title">
                    <span className="cb-hdr-spark">✦</span>
                    <span className="cb-hdr-inno">Inno</span><span className="cb-hdr-vix">vix</span>
                    <span className="cb-hdr-ai">AI</span>
                  </div>
                  <div className="cb-online">
                    <span className="cb-online-dot"/>
                    Online · AI-powered · Replies instantly
                  </div>
                </div>
              </div>
              <button className="cb-close" onClick={() => setOpen(false)} aria-label="Close">×</button>
            </div>

            {/* Messages */}
            <div className="cb-msgs">
              {msgs.map((m, i) => (
                <div key={i} className={`cb-msg-row${m.role === 'user' ? ' user' : ''}`}>
                  {m.role === 'assistant' && <IxAvatar size={30}/>}
                  <div className={`cb-bubble ${m.role === 'assistant' ? 'cb-bubble-ai' : 'cb-bubble-user'}`}>
                    {m.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="cb-msg-row">
                  <IxAvatar size={30}/>
                  <TypingDots/>
                </div>
              )}
              {error && <div className="cb-error">{error}</div>}
              <div ref={bottomRef}/>
            </div>

            {/* Quick chips */}
            <div className="cb-chips">
              {CHIPS.map(c => (
                <button key={c} className="cb-chip"
                  onClick={() => { setInp(c); send(c) }}
                  disabled={loading}>
                  {c}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="cb-inp-area">
              <input
                ref={inputRef}
                className="cb-inp"
                value={inp}
                onChange={e => setInp(e.target.value)}
                onKeyDown={onKey}
                placeholder="Type your message..."
                disabled={loading}
                maxLength={400}
              />
              <button
                className="cb-send"
                onClick={() => send()}
                disabled={!inp.trim() || loading}
                aria-label="Send"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none"
                  stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="16" y1="2"  x2="7.5" y2="10.5"/>
                  <polyline points="16,2 10.5,16 7.5,10.5 2,7.5"/>
                </svg>
              </button>
            </div>

            <div className="cb-powered">Powered by Groq · Llama 3 · Innovix AI</div>
          </div>
        )}



        {/* ── TOGGLE BUTTON ── */}
        <div className="cb-toggle-wrap">
          {!open && <div className="cb-ripple"/>}
          {!open && <div className="cb-ripple-2"/>}
          <button className="cb-btn" onClick={() => setOpen(o => !o)} aria-label="Chat with Innovix AI">
            <ToggleIcon open={open}/>
          </button>
          {!open && <div className="cb-badge">1</div>}
        </div>
      </div>
    </>
  )
}