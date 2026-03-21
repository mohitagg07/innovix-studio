const ITEMS = [
  'Social Media Handling',
  'Web Development',
  'Performance Marketing',
  'SEO & Growth Strategy',
  'AI Product Shoot',
  'Brand Strategy',
  'Creative Direction',
  'Consumer Research',
]

export default function Ticker() {
  return (
    <div style={{
      background: '#2E0810',
      overflow: 'hidden',
      padding: '11px 0',
      borderTop:    '1px solid rgba(245,240,232,0.06)',
      borderBottom: '1px solid rgba(245,240,232,0.06)',
      position: 'relative',
      zIndex: 10,
    }}>
      {/* Left/right fade masks */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 2,
        background: 'linear-gradient(90deg, #2E0810 0%, transparent 8%, transparent 92%, #2E0810 100%)',
      }}/>
      <div className="animate-ticker" style={{ display: 'flex', width: 'max-content' }}>
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <span key={i} style={{
            fontFamily: 'var(--font-inter, system-ui)',
            fontSize: '11px',
            fontWeight: 500,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'rgba(245,240,232,0.38)',
            padding: '0 28px',
            whiteSpace: 'nowrap',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}>
            {item}
            {/* SVG diamond separator */}
            <svg width="6" height="6" viewBox="0 0 6 6" fill="none">
              <path d="M3 0 L6 3 L3 6 L0 3 Z" fill="rgba(207,160,104,0.6)"/>
            </svg>
          </span>
        ))}
      </div>
    </div>
  )
}
