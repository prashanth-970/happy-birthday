import { useEffect, useRef } from 'react'
import PremiumIcon from './PremiumIcon.jsx'
import useIsMobile from '../hooks/useIsMobile.js'

const coupleImg = `${import.meta.env.BASE_URL}assets/couple.png`

// Phones: the photo is landscape (1672×941), so "cover" would crop to one face.
// Instead zoom to 170% and shift to 53% so the frame runs from his outer
// shoulder (~22% across the photo) to hers (~81%). The photo is then
// 170% × 941/1672 ≈ 96vw tall; fade its lower third into the page.
const MOBILE_PHOTO_SIZE = '170% auto'
const MOBILE_PHOTO_POSITION = '53% top'
const MOBILE_PHOTO_FADE = 'linear-gradient(to bottom, #000 0, #000 62vw, transparent 96vw)'

const STICKERS = [
  { icon: 'heart',    color: 'red',   size: 34, style: { top: '8%',    left:  '4%'  }, dur: '5.5s', delay: '0s'   },
  { icon: 'party',    color: 'gold',  size: 38, style: { top: '14%',   right: '9%'  }, dur: '7s',   delay: '0.4s' },
  { icon: 'flower',   color: 'red',   size: 34, style: { top: '19%',   right: '3%'  }, dur: '6.2s', delay: '0.8s' },
  { icon: 'star',     color: 'gold',  size: 26, style: { top: '46%',   left:  '3%'  }, dur: '5s',   delay: '0.2s' },
  { icon: 'heart',    color: 'red',   size: 30, style: { top: '44%',   right: '5%'  }, dur: '6.4s', delay: '0.6s' },
  { icon: 'cookie',   color: 'gold',  size: 44, style: { bottom:'12%', left:  '6%'  }, dur: '5.8s', delay: '1s'   },
  { icon: 'gift',     color: 'gold',  size: 36, style: { bottom:'14%', right: '6%'  }, dur: '6.6s', delay: '0.3s' },
  { icon: 'sparkles', color: 'gold',  size: 22, style: { top: '66%',   left:  '46%' }, dur: '4.5s', delay: '0.9s' },
  { icon: 'heart',    color: 'pink',  size: 28, style: { top: '28%',   left:  '9%'  }, dur: '7s',   delay: '0.1s' },
  { icon: 'star',     color: 'gold',  size: 20, style: { bottom:'26%', right: '20%' }, dur: '5.2s', delay: '0.7s' },
]

// `revealed` starts the entrance animation when the gift gate melts away (the
// hero is already drawn behind the gate, so it must not animate any earlier).
export default function Hero({ revealed = true }) {
  const bgRef = useRef(null)
  const overlayRef = useRef(null)
  const isMobile = useIsMobile()

  // Parallax: background moves at 0.4x the scroll speed on desktop. Skipped on small
  // screens where scroll perf is tighter and the effect reads as jitter.
  useEffect(() => {
    const isSmall = window.matchMedia('(max-width: 767px)').matches
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (isSmall || prefersReduced) return

    let raf = 0
    const PARALLAX = 0.4
    const update = () => {
      const y = window.scrollY
      if (bgRef.current) {
        bgRef.current.style.transform = `translate3d(0, ${y * PARALLAX}px, 0) scale(1.1)`
      }
      if (overlayRef.current) {
        overlayRef.current.style.transform = `translate3d(0, ${y * PARALLAX}px, 0)`
      }
    }
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => { update(); raf = 0 })
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-end bg-bgdark">
      {/* Couple photo — blurred and dimmed like earlier.
          On mobile: zoomed so both people fill the width, shoulder to shoulder. */}
      <div
        ref={bgRef}
        className="absolute inset-0 will-change-transform"
        style={{
          backgroundImage: `url(${coupleImg})`,
          backgroundSize: isMobile ? MOBILE_PHOTO_SIZE : 'cover',
          backgroundPosition: isMobile ? MOBILE_PHOTO_POSITION : 'center top',
          backgroundRepeat: 'no-repeat',
          WebkitMaskImage: isMobile ? MOBILE_PHOTO_FADE : undefined,
          maskImage: isMobile ? MOBILE_PHOTO_FADE : undefined,
          filter: isMobile
            ? 'brightness(0.72) blur(1.5px) saturate(1.1)'
            : 'brightness(0.55) blur(3.5px) saturate(1.1)',
          transform: isMobile ? 'none' : 'scale(1.1)',
          backgroundColor: '#0a0407',
        }}
      />

      {/* Overlay — no vignette on desktop. Just a soft fade near the bottom so
          the wave divider and the next section blend cleanly. */}
      <div
        ref={overlayRef}
        className="absolute inset-0 will-change-transform"
        style={{
          background: isMobile
            ? 'linear-gradient(to bottom, transparent 0%, transparent 25%, rgba(10,4,7,0.5) 55%, rgba(10,4,7,0.95) 85%, #0a0407 100%)'
            : 'linear-gradient(to bottom, transparent 0%, transparent 55%, rgba(10,4,7,0.55) 80%, rgba(10,4,7,0.95) 96%, #0a0407 100%)',
        }}
      />

      {/* Floating premium icon stickers */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden" aria-hidden>
        {STICKERS.map((s, i) => (
          <span
            key={i}
            className="absolute select-none"
            style={{ ...s.style, animation: `floaty ${s.dur} ease-in-out ${s.delay} infinite` }}
          >
            <PremiumIcon name={s.icon} color={s.color} size={s.size} />
          </span>
        ))}
      </div>

      {/* Hero content — sits in the LOWER half (dark area) so it never overlaps faces */}
      <div
        className={`relative z-20 text-center px-4 md:px-5 w-full max-w-3xl pb-[max(72px,10vh)] md:pb-[14vh] ${revealed ? 'animate-fade-up' : 'opacity-0'}`}
        style={{
          filter: 'drop-shadow(0 4px 22px rgba(0,0,0,0.85))',
        }}
      >
        {/* Avatar */}
        <div
          className="w-20 h-20 md:w-36 md:h-36 mx-auto mb-5 md:mb-7 rounded-full overflow-hidden border-[3px] border-gold/60 animate-floaty"
          style={{
            boxShadow:
              '0 0 0 4px rgba(0,0,0,0.3), 0 16px 50px rgba(0,0,0,0.6), 0 0 32px rgba(233,196,106,0.3)',
          }}
        >
          <img src={coupleImg} alt="Bhavani" className="w-full h-full object-cover" />
        </div>

        {/* Badge — with a tiny heart sticker before the text, matching the reference */}
        <div
          className="inline-flex items-center gap-2 px-4 md:px-5 py-2 md:py-2.5 mb-6 md:mb-9 rounded-full text-[10px] md:text-xs font-medium tracking-[0.2em] md:tracking-[0.25em] uppercase text-cream border border-gold/35"
          style={{
            background: 'rgba(20,15,18,0.55)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
          }}
        >
          <img
            src={`${import.meta.env.BASE_URL}assets/stickers/item-heart.webp`}
            alt=""
            aria-hidden
            draggable={false}
            style={{ width: 14, height: 14, display: 'inline-block' }}
          />
          Hope Your Year Be Amazing
        </div>

        {/* Greeting */}
        <h1
          className="font-script text-cream"
          style={{
            fontSize: 'clamp(40px, 5.5vw, 72px)',
            lineHeight: 1.1,
            textShadow: '0 2px 20px rgba(0,0,0,0.8), 0 0 50px rgba(233,196,106,0.3)',
          }}
        >
          Happy Birthday
        </h1>

        {/* Name */}
        <h2
          className="font-script mb-6 inline-flex items-start gap-1 gold-text"
          style={{ fontSize: 'clamp(60px, 9vw, 120px)', lineHeight: 1.15, marginTop: '0.35em', overflow: 'visible' }}
        >
          My Love
          <span className="inline-block animate-beat" style={{ marginTop: '0.1em' }}>
            <PremiumIcon name="heart" color="red" size={22} />
          </span>
        </h2>

        <p
          className="text-white/85 font-light"
          style={{
            fontSize: 'clamp(14px, 1.6vw, 18px)',
            textShadow: '0 2px 12px rgba(0,0,0,0.8)',
          }}
        >
          Sending you oceans of love and constellations of wishes.
        </p>
      </div>

      {/* Wave divider */}
      <svg
        className="absolute bottom-[-1px] left-0 w-full h-[120px] z-20 block"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path
          fill="#0a0407"
          d="M0,80 C320,120 720,20 1080,60 C1260,80 1360,100 1440,70 L1440,120 L0,120 Z"
        />
      </svg>
    </section>
  )
}
