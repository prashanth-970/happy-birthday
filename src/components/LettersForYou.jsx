import { useState, useEffect, useRef } from 'react'
import PremiumIcon from './PremiumIcon.jsx'
import Sticker from './Sticker.jsx'

const LETTERS = [
  {
    id: 'moon',
    title: 'Moon',
    icon: 'moon',
    tag: 'when you need comfort',
    body:
      "Remember that clouds always pass, and after every storm comes a beautiful rainbow. You are stronger than you think, and I believe in you with every piece of my heart.",
  },
  {
    id: 'rose',
    title: 'Rose',
    icon: 'rose-dot',
    tag: 'when you miss me',
    body:
      "I miss you too. Even across any distance, my heart is always with you. Look at our photos, listen to our song, and know that I'm thinking of you every single moment.",
  },
  {
    id: 'angel',
    title: 'Angel Wings',
    icon: 'angel-wings',
    tag: 'when you feel alone',
    body:
      "You are never truly alone. I'm here for you, always and forever. Remember all the people who love you — and I'm first on that list.",
  },
  {
    id: 'sun',
    title: 'Sun',
    icon: 'sun',
    tag: 'when you need strength',
    body:
      "Don't give up. You've already come so far. Every challenge is quietly making you stronger. I believe in you, and I know you can do this.",
  },
  {
    id: 'star',
    title: 'Star',
    icon: 'star',
    tag: 'when you doubt yourself',
    body:
      "You are capable of amazing things. Trust yourself, take it one step at a time. You have everything it takes — and I'm cheering for you.",
  },
  {
    id: 'envelope',
    title: 'Heart-envelope',
    icon: 'mail',
    tag: 'when you need a smile',
    body:
      "Remember that moment when we laughed until our stomachs hurt? You deserve more moments like that every single day.",
  },
]

export default function LettersForYou() {
  const [opened, setOpened] = useState(null)
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)

  // Entrance: cards fade/slide up when section enters viewport (once)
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
      { threshold: 0.12 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Lock body scroll while modal is open
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = opened ? 'hidden' : prev
    return () => { document.body.style.overflow = prev }
  }, [opened])

  // ESC closes modal
  useEffect(() => {
    if (!opened) return
    const onKey = (e) => e.key === 'Escape' && setOpened(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [opened])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden px-4 md:px-5 pt-16 md:pt-24 pb-20 md:pb-28 bg-bgdark"
    >
      {/* Soft gold glow hugging the grid, same palette as the rest of the site */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 55%, rgba(233,196,106,0.08) 0%, rgba(255,75,110,0.03) 40%, transparent 70%)',
        }}
        aria-hidden
      />
      <StarsBg />

      <div className="relative z-10 text-center max-w-6xl mx-auto">
        {/* Mascot — matches reference's bitten cookie + sparkle */}
        <div
          className="mb-4 inline-flex items-center justify-center relative animate-floaty"
          style={{
            filter:
              'drop-shadow(0 0 22px rgba(233,196,106,0.5)) drop-shadow(0 6px 10px rgba(0,0,0,0.5))',
          }}
        >
          <PremiumIcon name="cookie" color="gold" size={56} sizeMobile={40} />
          <span className="absolute -top-2 -right-4">
            <PremiumIcon name="sparkles" color="gold" size={18} sizeMobile={14} />
          </span>
        </div>

        <h3
          className="font-script text-cream letter-reveal"
          style={{
            fontSize: 'clamp(42px, 5vw, 72px)',
            lineHeight: 1,
            animationDelay: '0.1s',
          }}
        >
          Letters for You
        </h3>

        <div
          className="mt-3 mb-12 md:mb-14 flex items-center justify-center gap-2 text-gold/70 tracking-[0.3em] text-[11px] md:text-xs uppercase letter-reveal"
          style={{ animationDelay: '0.3s' }}
        >
          Open When You Need These Words
          <PremiumIcon name="sparkles" color="gold" size={14} sizeMobile={12} />
        </div>

        {/* Grid of letter cards */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {LETTERS.map((l, i) => (
            <LetterCard
              key={l.id}
              letter={l}
              index={i}
              visible={visible}
              onOpen={() => setOpened(l)}
            />
          ))}

          {/* Floating decorative sticker between the rows — matches the red heart in the ref */}
          <span
            className="hidden lg:block absolute pointer-events-none z-30"
            style={{
              top: '50%',
              left: '66.3%',
              transform: 'translate(-50%, -50%)',
              animation: 'floaty 5.2s ease-in-out infinite',
              filter:
                'drop-shadow(0 0 14px rgba(255,75,110,0.55)) drop-shadow(0 4px 8px rgba(0,0,0,0.55))',
              opacity: visible ? 1 : 0,
              transition: 'opacity 0.8s ease',
              transitionDelay: '800ms',
            }}
            aria-hidden
          >
            <img
              src={`${import.meta.env.BASE_URL}assets/stickers/item-heart.webp`}
              alt=""
              width={28}
              height={28}
              draggable={false}
              style={{ display: 'block' }}
            />
          </span>
        </div>
      </div>

      {opened && <LetterModal letter={opened} onClose={() => setOpened(null)} />}
    </section>
  )
}

/* ---------- Card ---------- */

function LetterCard({ letter, index, visible, onOpen }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative text-left rounded-2xl p-7 md:p-9 cursor-pointer transition-all duration-700 ease-out hover:-translate-y-1 hover:shadow-[0_28px_60px_rgba(0,0,0,0.55)]"
      style={{
        background:
          'linear-gradient(145deg, rgba(40,30,15,0.65), rgba(14,8,3,0.95))',
        border: '1px solid rgba(233,196,106,0.18)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        boxShadow:
          '0 20px 50px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,244,214,0.06)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transitionDelay: `${index * 110}ms`,
      }}
    >
      {/* Glossy top light sweep — warm gold tint instead of cool white */}
      <div className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <div
        className="pointer-events-none absolute left-5 right-5 top-2 h-20 rounded-t-2xl opacity-70"
        style={{
          background:
            'linear-gradient(180deg, rgba(233,196,106,0.08), transparent)',
        }}
      />

      {/* Corner pins */}
      {[
        'top-3 left-3',
        'top-3 right-3',
        'bottom-3 left-3',
        'bottom-3 right-3',
      ].map((pos) => (
        <span
          key={pos}
          className={`absolute ${pos} w-1 h-1 rounded-full bg-gold/60 shadow-[0_0_6px_rgba(233,196,106,0.6)]`}
        />
      ))}

      {/* Icon box */}
      <div
        className="w-16 h-16 md:w-[72px] md:h-[72px] mx-auto mb-5 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-105"
        style={{
          background:
            'linear-gradient(160deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))',
          border: '1px solid rgba(233,196,106,0.3)',
          boxShadow:
            'inset 0 1px 0 rgba(255,255,255,0.08), 0 8px 20px rgba(0,0,0,0.4)',
        }}
      >
        <PremiumIcon
          name={letter.icon}
          color="gold"
          size={32}
          sizeMobile={26}
          filled={false}
        />
      </div>

      {/* Title + subtitle — italic bold serif to match the reference */}
      <h4
        className="text-center text-white mb-2"
        style={{
          fontFamily: '"Playfair Display", serif',
          fontStyle: 'italic',
          fontWeight: 900,
          fontSize: 'clamp(22px, 2.2vw, 30px)',
          lineHeight: 1.1,
          letterSpacing: '-0.005em',
        }}
      >
        {letter.title}
      </h4>
      <p
        className="text-center text-white/75 mb-7"
        style={{
          fontFamily: '"Playfair Display", serif',
          fontStyle: 'italic',
          fontSize: 'clamp(13px, 1.1vw, 15px)',
        }}
      >
        Open when you need these words
      </p>

      {/* OPEN button */}
      <div className="flex justify-center">
        <span className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-gold/40 text-gold text-[11px] md:text-xs tracking-[0.3em] font-medium uppercase transition-all duration-300 group-hover:gap-3 group-hover:border-gold/80 group-hover:bg-gold/10">
          Open <span className="text-sm">→</span>
        </span>
      </div>
    </button>
  )
}

/* ---------- Modal ---------- */

function LetterModal({ letter, onClose }) {
  const today = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center px-4 py-10 overflow-y-auto"
      style={{
        background: 'rgba(10,4,24,0.85)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        animation: 'letterFade 0.3s ease-out both',
      }}
      onClick={onClose}
    >
      {/* Floating decorative heart outside paper */}
      <span
        className="absolute left-[8%] md:left-[18%] top-1/3 z-10 pointer-events-none animate-floaty"
        style={{ animationDuration: '4s' }}
      >
        <PremiumIcon name="heart" color="red" size={30} sizeMobile={22} />
      </span>

      <div
        className="relative w-full max-w-md md:max-w-lg"
        style={{ animation: 'letterScale 0.45s cubic-bezier(.2,.8,.2,1) both' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="relative rounded-2xl p-7 md:p-10"
          style={{
            background:
              'linear-gradient(145deg, #faeccb 0%, #efdfae 100%)',
            color: '#5a4228',
            boxShadow:
              '0 30px 80px rgba(0,0,0,0.7), 0 0 60px rgba(233,196,106,0.18), inset 0 1px 0 rgba(255,255,255,0.4)',
            border: '1px solid rgba(233,196,106,0.5)',
          }}
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition hover:bg-black/10"
            style={{ border: '1px solid rgba(90,66,40,0.3)' }}
            aria-label="Close"
          >
            <span className="text-base leading-none opacity-60">×</span>
          </button>

          {/* Corner sparkles */}
          <span className="absolute top-5 left-6 opacity-55">✦</span>
          <span className="absolute top-5 right-14 opacity-55">✦</span>
          <span className="absolute bottom-5 left-6 opacity-55">✦</span>
          <span className="absolute bottom-5 right-6 opacity-55">✦</span>

          {/* Date — step 1 */}
          <p
            className="letter-reveal text-sm md:text-[15px] italic opacity-70 mb-7"
            style={{
              fontFamily: '"Playfair Display", serif',
              animationDelay: '0.15s',
            }}
          >
            {today}
          </p>

          {/* Icon box — step 2 */}
          <div
            className="letter-reveal w-16 h-16 mx-auto mb-5 rounded-2xl flex items-center justify-center"
            style={{
              background: 'rgba(90,66,40,0.08)',
              border: '1px solid rgba(90,66,40,0.2)',
              animationDelay: '0.3s',
            }}
          >
            <PremiumIcon
              name={letter.icon}
              color="gold"
              size={28}
              sizeMobile={24}
              filled={false}
            />
          </div>

          {/* Title — step 3 */}
          <h4
            className="letter-reveal text-center font-semibold mb-4"
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: 'clamp(28px, 4vw, 40px)',
              lineHeight: 1.1,
              animationDelay: '0.45s',
            }}
          >
            {letter.title}
          </h4>
          <div
            className="letter-reveal mx-auto w-20 h-px mb-8"
            style={{
              background: 'rgba(90,66,40,0.3)',
              animationDelay: '0.6s',
            }}
          />

          {/* Body — step 4 */}
          <p
            className="letter-reveal text-center leading-relaxed mb-10"
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: 'clamp(15px, 1.5vw, 18px)',
              animationDelay: '0.75s',
            }}
          >
            {letter.body}
          </p>

          <div
            className="letter-reveal w-full h-px mb-6"
            style={{
              background: 'rgba(90,66,40,0.2)',
              animationDelay: '0.95s',
            }}
          />

          {/* Signature — step 5 */}
          <div
            className="letter-reveal text-right"
            style={{
              fontFamily: '"Playfair Display", serif',
              animationDelay: '1.1s',
            }}
          >
            <div className="italic text-base md:text-lg">With all my love,</div>
            <div className="font-bold text-xl md:text-2xl mt-1">Always</div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------- Twinkling stars background ---------- */

function StarsBg() {
  // Pre-computed star positions — fixed so React doesn't jitter on re-render
  const stars = [
    { top: '4%',  left: '8%',  size: 2, opacity: 0.8, delay: '0s' },
    { top: '10%', left: '38%', size: 1, opacity: 0.6, delay: '1.4s' },
    { top: '14%', left: '72%', size: 2, opacity: 0.7, delay: '2s' },
    { top: '22%', left: '18%', size: 1, opacity: 0.4, delay: '0.6s' },
    { top: '28%', left: '58%', size: 2, opacity: 0.8, delay: '1.1s' },
    { top: '36%', left: '88%', size: 1, opacity: 0.5, delay: '2.3s' },
    { top: '44%', left: '6%',  size: 2, opacity: 0.6, delay: '0.4s' },
    { top: '52%', left: '92%', size: 1, opacity: 0.7, delay: '1.9s' },
    { top: '62%', left: '48%', size: 1, opacity: 0.4, delay: '2.6s' },
    { top: '70%', left: '14%', size: 2, opacity: 0.7, delay: '0.9s' },
    { top: '78%', left: '78%', size: 1, opacity: 0.5, delay: '1.6s' },
    { top: '86%', left: '32%', size: 2, opacity: 0.6, delay: '2.2s' },
    { top: '92%', left: '66%', size: 1, opacity: 0.4, delay: '0.3s' },
  ]
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden>
      {stars.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            top: s.top,
            left: s.left,
            width: `${s.size}px`,
            height: `${s.size}px`,
            opacity: s.opacity,
            boxShadow: `0 0 ${s.size * 2}px rgba(255,255,255,0.6)`,
            animation: `twinkle 3s ease-in-out ${s.delay} infinite`,
          }}
        />
      ))}
    </div>
  )
}
