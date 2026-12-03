import { useEffect, useRef, useState } from 'react'
import Sticker from './Sticker.jsx'

// Decorative floating stickers scattered around the art — same vibe as Why You're Amazing
const FLOATING = [
  { name: 'heart',     size: 32, sizeMobile: 22, pos: { top: '10%',  left: '14%' },  dur: '5.4s', delay: '0s'   },
  { name: 'rose',      size: 34, sizeMobile: 24, pos: { top: '18%',  right: '16%' }, dur: '6s',   delay: '0.3s' },
  { name: 'sparkle',   size: 22, sizeMobile: 16, pos: { top: '28%',  left: '8%' },   dur: '4.8s', delay: '0.5s' },
  { name: 'star',      size: 28, sizeMobile: 20, pos: { top: '32%',  right: '8%' },  dur: '5.6s', delay: '0.7s' },
  { name: 'heart',     size: 26, sizeMobile: 18, pos: { bottom: '18%', left: '18%' }, dur: '6.2s', delay: '0.4s' },
  { name: 'envelope',  size: 32, sizeMobile: 22, pos: { bottom: '20%', right: '14%' }, dur: '5.8s', delay: '0.9s' },
  { name: 'sparkle',   size: 20, sizeMobile: 14, pos: { bottom: '10%', left: '48%' }, dur: '4.5s', delay: '0.2s' },
  { name: 'heart',     size: 20, sizeMobile: 14, pos: { top: '46%',  left: '3%' },   dur: '7s',   delay: '0.6s' },
  { name: 'rose',      size: 22, sizeMobile: 16, pos: { top: '50%',  right: '4%' },  dur: '6.6s', delay: '0.1s' },
]

export default function ILoveYou() {
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative bg-bgdark overflow-hidden px-4 md:px-5 pt-20 md:pt-28 pb-24 md:pb-32"
    >
      {/* Soft red + gold glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(255,75,110,0.1) 0%, rgba(233,196,106,0.05) 40%, transparent 72%)',
        }}
        aria-hidden
      />

      {/* Floating stickers */}
      <div className="absolute inset-0 pointer-events-none z-10" aria-hidden>
        {FLOATING.map((s, i) => (
          <span
            key={i}
            className="absolute"
            style={{
              ...s.pos,
              animation: `floaty ${s.dur} ease-in-out ${s.delay} infinite`,
              opacity: visible ? 1 : 0,
              transition: 'opacity 0.8s ease',
              transitionDelay: `${0.4 + i * 0.1}s`,
            }}
          >
            <Sticker name={s.name} size={s.size} sizeMobile={s.sizeMobile} />
          </span>
        ))}
      </div>

      {/* Header kicker */}
      <div className="relative z-20 text-center mb-10 md:mb-14">
        <div
          className="inline-block animate-floaty"
          style={{
            filter:
              'drop-shadow(0 0 20px rgba(255,75,110,0.55)) drop-shadow(0 6px 10px rgba(0,0,0,0.5))',
          }}
        >
          <Sticker name="heart" size={36} sizeMobile={28} />
        </div>
        <p className="mt-4 text-gold/70 tracking-[0.4em] text-[11px] md:text-xs uppercase">
          Three Words
        </p>
      </div>

      {/* The I love you art */}
      <div className="relative z-20 flex items-center justify-center">
        <div
          className="relative inline-flex items-center justify-center"
          style={{ fontFamily: '"Great Vibes", "Playfair Display", cursive' }}
        >
          {/* Word: I */}
          <span className={`iLoveYou-word ${visible ? 'is-in' : ''}`} style={{ animationDelay: '0.3s' }}>
            I
          </span>

          {/* First heart — pops after "I" */}
          <span
            className={`iLoveYou-heart ${visible ? 'is-in' : ''}`}
            style={{ animationDelay: '0.9s' }}
          >
            <Sticker name="heart" size={78} sizeMobile={48} />
          </span>

          {/* Word: love */}
          <span className={`iLoveYou-word ${visible ? 'is-in' : ''}`} style={{ animationDelay: '1.2s' }}>
            love
          </span>

          {/* Second heart — pops after "love" */}
          <span
            className={`iLoveYou-heart ${visible ? 'is-in' : ''}`}
            style={{ animationDelay: '1.9s' }}
          >
            <Sticker name="heart" size={78} sizeMobile={48} />
          </span>

          {/* Word: you */}
          <span className={`iLoveYou-word ${visible ? 'is-in' : ''}`} style={{ animationDelay: '2.2s' }}>
            you
          </span>

          {/* Signature swash — SVG path draws itself under the words */}
          <svg
            className="absolute left-0 right-0 mx-auto pointer-events-none"
            viewBox="0 0 800 60"
            preserveAspectRatio="none"
            style={{
              bottom: '-18px',
              width: '100%',
              height: '42px',
            }}
            aria-hidden
          >
            <path
              d="M 10 40
                 C 80 10, 180 55, 280 30
                 S 460 10, 560 35
                 S 720 55, 790 20"
              fill="none"
              stroke="url(#iLoveYouSwash)"
              strokeWidth="2.5"
              strokeLinecap="round"
              className={`iLoveYou-swash ${visible ? 'is-in' : ''}`}
            />
            <defs>
              <linearGradient id="iLoveYouSwash" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%"   stopColor="#fff6d6" />
                <stop offset="50%"  stopColor="#e9c46a" />
                <stop offset="100%" stopColor="#b58633" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Subtle signature line */}
      <div
        className={`relative z-20 mt-20 md:mt-24 text-center transition-opacity duration-700`}
        style={{
          opacity: visible ? 1 : 0,
          transitionDelay: '2.8s',
        }}
      >
        <div className="mx-auto w-20 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent mb-4" />
        <p
          className="text-white/70 italic"
          style={{
            fontFamily: '"Playfair Display", serif',
            fontSize: 'clamp(15px, 1.6vw, 20px)',
          }}
        >
          — and I always will, Bhavani.
        </p>
      </div>
    </section>
  )
}
