import { useState, useEffect, useRef } from 'react'
import PremiumIcon from './PremiumIcon.jsx'

const REASONS = [
  { text: 'You make every day feel like a celebration', icon: 'wine',      color: 'gold' },
  { text: 'You have the best laugh',                    icon: 'candy',     color: 'gold' },
  { text: 'Simply you — everything that makes you you', icon: 'flower',    color: 'red' },
  { text: 'Your heart is the softest place I know',     icon: 'heart',     color: 'red' },
]

const CARD_STICKERS = [
  { icon: 'heart',    color: 'red',   size: 32, sizeMobile: 22, style: { top: '-18px', left: '18%' },    dur: '5.4s' },
  { icon: 'flower',   color: 'red',   size: 38, sizeMobile: 26, style: { top: '-24px', left: '44%' },    dur: '6.2s' },
  { icon: 'mail',     color: 'gold',  size: 32, sizeMobile: 22, style: { top: '-18px', right: '22%' },   dur: '5.8s' },
  { icon: 'star',     color: 'gold',  size: 26, sizeMobile: 18, style: { top: '-8px',  right: '8%' },    dur: '4.8s' },
  { icon: 'candy',    color: 'gold',  size: 30, sizeMobile: 20, style: { top: '28%',   right: '-12px' }, dur: '6.5s' },
  { icon: 'cookie',   color: 'gold',  size: 30, sizeMobile: 22, style: { bottom: '-14px', right: '18%' }, dur: '5.6s' },
  { icon: 'wine',     color: 'gold',  size: 30, sizeMobile: 22, style: { bottom: '-14px', left: '16%' }, dur: '6s' },
  { icon: 'sparkles', color: 'gold',  size: 22, sizeMobile: 16, style: { top: '38%',   left: '-10px' },  dur: '4.5s' },
]

const AUTOPLAY_MS = 3400

export default function WhyAmazing() {
  const [i, setI] = useState(0)
  const [autoplay, setAutoplay] = useState(true)
  const n = REASONS.length
  const timerRef = useRef(null)

  const next = () => setI((x) => (x + 1) % n)
  const prev = () => setI((x) => (x - 1 + n) % n)

  useEffect(() => {
    if (!autoplay) return
    timerRef.current = setInterval(() => {
      setI((x) => (x + 1) % n)
    }, AUTOPLAY_MS)
    return () => clearInterval(timerRef.current)
  }, [autoplay, n])

  const toggleAutoplay = () => setAutoplay((v) => !v)

  // Visible peek cards: left (prev) and right (next). Everything else hidden.
  const prevIdx = (i - 1 + n) % n
  const nextIdx = (i + 1) % n

  const renderCard = (reason, idx, role) => {
    const isActive = role === 'active'
    const isPeek = role !== 'active'
    const translate = role === 'prev' ? '-72%' : role === 'next' ? '72%' : '0%'
    const scale = isActive ? 1 : 0.82
    const rotate = role === 'prev' ? 8 : role === 'next' ? -8 : 0

    return (
      <div
        key={`${role}-${idx}`}
        className="absolute inset-0 rounded-3xl flex flex-col justify-center items-center p-8 md:p-10 transition-all duration-500 ease-out"
        style={{
          transform: `translateX(${translate}) scale(${scale}) rotate(${rotate}deg)`,
          opacity: isActive ? 1 : 0.18,
          pointerEvents: isActive ? 'auto' : 'none',
          zIndex: isActive ? 3 : 1,
          background: isActive
            ? 'linear-gradient(135deg, rgba(58,45,10,0.6), rgba(15,10,3,0.9))'
            : 'linear-gradient(135deg, rgba(20,20,20,0.5), rgba(10,10,10,0.9))',
          border: '1px solid rgba(233,196,106,0.22)',
          boxShadow: isActive ? '0 30px 60px rgba(0,0,0,0.6)' : 'none',
          backgroundImage: isActive
            ? 'repeating-linear-gradient(45deg, rgba(233,196,106,0.08) 0, rgba(233,196,106,0.08) 2px, transparent 2px, transparent 22px)'
            : undefined,
        }}
      >
        {/* Counter (always shown subtly) */}
        <div className="absolute top-4 right-5 text-[10px] md:text-xs text-gold/80 tracking-widest border border-gold/40 rounded-full px-3 py-1 font-medium">
          {String(idx + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
        </div>

        {/* Quote marks — subtle on peek cards */}
        <div className="absolute top-3 left-5 text-3xl md:text-4xl text-gold/40 font-serif">❝</div>
        <div className="absolute bottom-3 right-5 text-3xl md:text-4xl text-gold/40 font-serif">❞</div>

        {/* Text — only on ACTIVE card (fixes the double-text ghosting) */}
        {isActive && (
          <>
            <div
              className="text-white font-serif text-center px-4"
              style={{ fontSize: 'clamp(18px, 2.2vw, 28px)', lineHeight: 1.35 }}
            >
              {reason.text}
            </div>
            <svg width="90" height="14" viewBox="0 0 90 14" className="mt-4" fill="none">
              <path
                d="M0 7 Q 11 1 22 7 T 44 7 T 66 7 T 90 7"
                stroke="#e9c46a"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <div className="mt-3 text-gold/70 tracking-[0.3em] text-[10px] md:text-xs uppercase">
              Admit One
            </div>
            <div className="absolute bottom-5 left-5">
              <PremiumIcon name={reason.icon} color={reason.color} size={28} />
            </div>
          </>
        )}
      </div>
    )
  }

  return (
    <section className="bg-bgdark text-center px-4 md:px-5 pt-14 md:pt-20 pb-20 md:pb-28 relative">
      <div className="mb-5 inline-block animate-beat">
        <PremiumIcon name="heart" color="red" size={46} />
      </div>

      <h3
        className="font-script text-cream"
        style={{ fontSize: 'clamp(42px, 5vw, 72px)', lineHeight: 1 }}
      >
        Why You're Amazing
      </h3>
      <p className="text-gold/70 tracking-[0.3em] text-[11px] md:text-xs mt-3 mb-14 uppercase">
        Each One Of These Is So True
      </p>

      <div className="relative max-w-2xl mx-auto px-2 md:px-4">
        {/* Arrows */}
        <button
          onClick={prev}
          className="absolute -left-1 md:-left-16 top-1/2 -translate-y-1/2 w-9 h-9 md:w-11 md:h-11 rounded-full bg-black/60 border border-white/10 text-white text-lg md:text-xl flex items-center justify-center hover:bg-black/70 transition z-40"
          aria-label="Previous"
        >
          ‹
        </button>
        <button
          onClick={next}
          className="absolute -right-1 md:-right-16 top-1/2 -translate-y-1/2 w-9 h-9 md:w-11 md:h-11 rounded-full bg-black/60 border border-white/10 text-white text-lg md:text-xl flex items-center justify-center hover:bg-black/70 transition z-40"
          aria-label="Next"
        >
          ›
        </button>

        {/* Cards stage — only 3 cards rendered: prev, active, next */}
        <div className="relative h-64 md:h-80">
          {renderCard(REASONS[prevIdx], prevIdx, 'prev')}
          {renderCard(REASONS[i], i, 'active')}
          {renderCard(REASONS[nextIdx], nextIdx, 'next')}

          {/* Premium icon stickers pinned to the ACTIVE card area */}
          <div className="pointer-events-none absolute inset-0 z-20" aria-hidden>
            {CARD_STICKERS.map((s, k) => (
              <span
                key={k}
                className="absolute select-none"
                style={{ ...s.style, animation: `floaty ${s.dur} ease-in-out ${(k * 0.2).toFixed(1)}s infinite` }}
              >
                <PremiumIcon name={s.icon} color={s.color} size={s.size} sizeMobile={s.sizeMobile} />
              </span>
            ))}
          </div>
        </div>

        {/* Pagination dots */}
        <div className="flex justify-center gap-2 mt-8">
          {REASONS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              className={`h-1.5 rounded-full transition-all ${
                idx === i ? 'w-6 bg-gold' : 'w-2 bg-white/20'
              }`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>

        <button
          onClick={toggleAutoplay}
          className="mt-5 text-gold/60 tracking-[0.3em] text-[10px] md:text-xs uppercase flex items-center justify-center gap-2 mx-auto hover:text-gold transition"
          aria-label={autoplay ? 'Pause autoplay' : 'Resume autoplay'}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${autoplay ? 'bg-green-400 animate-pulse' : 'bg-gold/50'}`}
          />
          {autoplay ? 'Auto Playing' : 'Paused'}
        </button>
      </div>
    </section>
  )
}
