import Sticker from './Sticker.jsx'

// Divider row at the very top: hairline — 5 stickers — hairline
const DIVIDER_ICONS = [
  { name: 'teddy',     size: 24 },
  { name: 'champagne', size: 24 },
  { name: 'heart',     size: 24 },
  { name: 'envelope',  size: 24 },
  { name: 'rose',      size: 24 },
]

// Small icons shown INSIDE the card, under the subtitle
const INLINE_ROW_ICONS = [
  { name: 'heart',    size: 26 },
  { name: 'star',     size: 24 },
  { name: 'envelope', size: 26 },
  { name: 'star',     size: 24 },
  { name: 'rose',     size: 26 },
]

// Stickers floating AROUND the card — each bobs on its own timing
const CARD_STICKERS = [
  { name: 'balloon',   size: 46, sizeMobile: 32, pos: { top: '10%',    left: '-30px' },  dur: '5.4s', delay: '0s'   },
  { name: 'party',     size: 54, sizeMobile: 36, pos: { top: '2%',     right: '-10px' }, dur: '6.2s', delay: '0.3s' },
  { name: 'star',      size: 42, sizeMobile: 28, pos: { top: '28%',    right: '-30px' }, dur: '5.8s', delay: '0.6s' },
  { name: 'heart',     size: 38, sizeMobile: 26, pos: { top: '46%',    right: '-26px' }, dur: '5s',   delay: '0.1s' },
  { name: 'gift',      size: 46, sizeMobile: 32, pos: { bottom: '18%', left: '-28px' },  dur: '6.5s', delay: '0.9s' },
  { name: 'champagne', size: 38, sizeMobile: 26, pos: { bottom: '32%', left: '-18px' },  dur: '6s',   delay: '0.4s' },
  { name: 'sparkle',   size: 30, sizeMobile: 22, pos: { bottom: '10%', left: '18%' },    dur: '4.5s', delay: '1s'   },
  { name: 'rose',      size: 42, sizeMobile: 28, pos: { bottom: '-14px', right: '20%' }, dur: '5.6s', delay: '0.7s' },
  { name: 'heart',     size: 26, sizeMobile: 18, pos: { top: '32%',    left: '-14px' },  dur: '7s',   delay: '0.5s' },
]

export default function Finale() {
  return (
    <section className="relative bg-bgdark overflow-hidden px-4 md:px-5 pt-20 md:pt-28 pb-20 md:pb-24">
      {/* Subtle neutral glow — not warm — so the card doesn't read orange */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 55%, rgba(255,75,110,0.04) 0%, rgba(233,196,106,0.03) 45%, transparent 75%)',
        }}
        aria-hidden
      />

      {/* Top icon divider: line — 5 icons — line */}
      <div className="relative z-10 flex items-center justify-center gap-4 md:gap-5 max-w-xl mx-auto mb-14 md:mb-16">
        <span className="flex-1 h-px bg-gradient-to-r from-transparent to-gold/40" />
        <div className="flex items-center gap-3 md:gap-4">
          {DIVIDER_ICONS.map((ic, i) => (
            <span
              key={i}
              className="animate-floaty"
              style={{
                animationDuration: `${5 + (i % 3) * 0.5}s`,
                animationDelay: `${i * 0.15}s`,
              }}
            >
              <Sticker name={ic.name} size={ic.size} sizeMobile={18} />
            </span>
          ))}
        </div>
        <span className="flex-1 h-px bg-gradient-to-l from-transparent to-gold/40" />
      </div>

      {/* Teddy mascot peeks over the top of the card */}
      <div className="relative z-20 flex justify-center -mb-10 md:-mb-14">
        <div
          className="animate-floaty inline-flex items-center justify-center"
          style={{ animationDuration: '5s' }}
        >
          <Sticker name="mascot" size={140} sizeMobile={96} />
        </div>
      </div>

      {/* Card wrapper — holds the stickers in its coordinate space */}
      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Floating stickers around the card */}
        <div className="pointer-events-none absolute inset-0 z-20" aria-hidden>
          {CARD_STICKERS.map((s, i) => (
            <span
              key={i}
              className="absolute"
              style={{
                ...s.pos,
                animation: `floaty ${s.dur} ease-in-out ${s.delay} infinite`,
              }}
            >
              <Sticker name={s.name} size={s.size} sizeMobile={s.sizeMobile} />
            </span>
          ))}
        </div>

        {/* The card itself — NEUTRAL dark, matches Why You're Amazing */}
        <div
          className="relative rounded-3xl pt-16 md:pt-20 pb-10 md:pb-12 px-6 md:px-14 text-center"
          style={{
            background:
              'linear-gradient(145deg, rgba(25,22,28,0.6), rgba(10,8,12,0.9))',
            border: '1px solid rgba(233,196,106,0.2)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            boxShadow:
              '0 30px 70px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,244,214,0.05)',
          }}
        >
          {/* Script closing title — cream gradient, not warm-orange */}
          <h3
            className="font-script"
            style={{
              fontSize: 'clamp(38px, 5vw, 68px)',
              lineHeight: 1.15,
              background:
                'linear-gradient(180deg, #fff4d6 0%, #f3d68a 65%, #c79e52 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            Here's to another year of<br />
            making memories.
          </h3>

          {/* Subtitle */}
          <p
            className="mt-8 md:mt-10 text-white/80 leading-relaxed max-w-2xl mx-auto"
            style={{ fontSize: 'clamp(14px, 1.5vw, 18px)' }}
          >
            If this page made you smile even once, then it already did what it was meant to do.<br />
            Happy Birthday!
          </p>

          {/* Row of small icons */}
          <div className="flex items-center justify-center gap-3 md:gap-4 mt-8 md:mt-10">
            {INLINE_ROW_ICONS.map((ic, i) => (
              <span
                key={i}
                className="animate-floaty"
                style={{
                  animationDuration: `${4.8 + (i % 3) * 0.4}s`,
                  animationDelay: `${i * 0.12}s`,
                }}
              >
                <Sticker name={ic.name} size={ic.size} sizeMobile={18} />
              </span>
            ))}
          </div>

          {/* Hairline divider */}
          <div className="mt-10 md:mt-12 mx-auto w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

          {/* Footer */}
          <div className="mt-6 text-gold/70 tracking-[0.3em] text-[10px] md:text-xs uppercase flex items-center justify-center gap-2">
            <Sticker name="heart" size={16} sizeMobile={14} />
            Made With Love, For Bhavani
            <Sticker name="heart" size={16} sizeMobile={14} />
          </div>
        </div>
      </div>
    </section>
  )
}
