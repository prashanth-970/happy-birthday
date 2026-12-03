import { useEffect, useRef, useState } from 'react'
import PremiumIcon from './PremiumIcon.jsx'
import Sticker from './Sticker.jsx'

const LETTER_TEXT = `Happy Birthday, Bhavani ❤  Today I didn't want to just send a normal wish. I wanted to write something that actually captures you — who you are, the way you think, and the way you make people feel.

You're not just someone people come across every day. There's something about you that feels calm, real, and rare. The way you care — it's genuine. The way you handle things — it's strong, even when it's quiet. The way you stay yourself — that's what makes you different.

And honestly, not everyone has that. You might not always realize it, but your presence matters more than you think. The way you listen, the way you exist in someone's life — it leaves an impact.

Not loud. Not dramatic. But real. And that's exactly what makes it special.

I don't know where life is taking you next, but I do know one thing — you're growing. Maybe slowly, maybe quietly, maybe in ways even you don't notice yet — but you are. And that growth is going to take you somewhere beautiful.

So on your birthday, I don't just wish you happiness. I wish you clarity. I wish you confidence. I wish you moments where you look at your life and feel proud of how far you've come.

Even on days when things feel uncertain, I hope you remember — you're doing better than you think. You don't need to have everything figured out right now. You just need to keep going.

Happy Birthday once again ❤  Stay the way you are — because that's your best version.`

export default function LoveLetter() {
  const [open, setOpen] = useState(false)
  const paperRef = useRef(null)
  const [paperHeight, setPaperHeight] = useState(0)

  // Measure the full natural height of the letter contents so the transition is exact
  useEffect(() => {
    const el = paperRef.current
    if (!el) return
    const measure = () => setPaperHeight(el.scrollHeight)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <section className="bg-bgdark text-center px-4 md:px-5 pt-14 md:pt-20 pb-16 md:pb-24 relative overflow-hidden">
      <div className="mb-4 inline-block animate-floaty">
        <PremiumIcon name="mail" color="gold" size={48} />
      </div>

      <h3
        className="font-script text-cream"
        style={{ fontSize: 'clamp(42px, 5vw, 72px)', lineHeight: 1 }}
      >
        My Heart to Yours
      </h3>

      <p className="text-gold/70 tracking-[0.3em] text-[11px] md:text-xs mt-3 mb-10 uppercase">
        Every Word, A Little Piece of Me
      </p>

      {/* Letter wrapper — grows end-to-end when unfolded */}
      <div
        className="relative mx-auto"
        style={{
          width: '100%',
          maxWidth: open ? '1240px' : '620px',
          transition:
            'max-width 1.1s cubic-bezier(.4,0,.2,1), filter 0.4s ease',
          willChange: 'max-width',
        }}
      >
        {/* Floating decorative stickers around the paper */}
        <span
          className="absolute -top-6 -right-5 md:-top-8 md:-right-10 z-20 animate-floaty"
          style={{ animationDuration: '5s' }}
          aria-hidden
        >
          <Sticker name="heart" size={42} sizeMobile={28} />
        </span>
        <span
          className="absolute -bottom-6 -left-5 md:-bottom-8 md:-left-10 z-20 animate-floaty"
          style={{ animationDuration: '6.2s', animationDelay: '0.4s' }}
          aria-hidden
        >
          <Sticker name="rose" size={42} sizeMobile={28} />
        </span>
        <span
          className="absolute -top-8 left-1/4 z-20 animate-floaty"
          style={{ animationDuration: '5.6s', animationDelay: '0.8s' }}
          aria-hidden
        >
          <Sticker name="sparkle" size={28} sizeMobile={18} />
        </span>

        {/* Tablet frame */}
        <div
          className="relative rounded-[22px] md:rounded-[28px] p-2 md:p-3"
          style={{
            background: 'linear-gradient(145deg, #1c1c1c, #0a0a0a)',
            boxShadow:
              '0 30px 60px rgba(0,0,0,0.6), inset 0 0 0 1px rgba(255,255,255,0.05)',
          }}
        >
          {/* Letter paper — generous buffer so signature never clips */}
          <div
            className="relative rounded-[16px] md:rounded-[20px] p-5 md:p-10 text-left overflow-hidden"
            style={{
              background: 'linear-gradient(to bottom, #f5e9c9, #efdfae)',
              color: '#4a3528',
              transition:
                'max-height 1.1s cubic-bezier(.4,0,.2,1), min-height 1.1s cubic-bezier(.4,0,.2,1)',
              maxHeight: open ? `${Math.max(paperHeight + 340, 600)}px` : '440px',
              minHeight: '440px',
              paddingBottom: open ? 'clamp(80px, 8vw, 120px)' : undefined,
            }}
          >
            {/* Header */}
            <div className="flex justify-between items-center text-[10px] md:text-xs tracking-[0.25em] opacity-70 uppercase mb-6 font-medium">
              <span>Personal Letter</span>
              <span>A Letter For You</span>
            </div>

            <div className="text-center mb-6 tracking-[0.5em] text-base opacity-70">
              ❤ ✒ ❤
            </div>

            {/* Letter body — fades at bottom when folded */}
            <div
              ref={paperRef}
              style={{
                fontFamily: '"Caveat", "Patrick Hand", cursive',
                fontSize: 'clamp(19px, 2vw, 25px)',
                lineHeight: 1.65,
                whiteSpace: 'pre-line',
                WebkitMaskImage: open
                  ? 'linear-gradient(to bottom, black 100%, black 100%)'
                  : 'linear-gradient(to bottom, black 55%, transparent 98%)',
                maskImage: open
                  ? 'linear-gradient(to bottom, black 100%, black 100%)'
                  : 'linear-gradient(to bottom, black 55%, transparent 98%)',
                transition: 'mask-image 0.8s ease, -webkit-mask-image 0.8s ease',
              }}
            >
              {LETTER_TEXT}

              {open && (
                <div
                  className="mt-8 text-right"
                  style={{
                    fontFamily: '"Caveat", cursive',
                    fontSize: 'clamp(19px, 2vw, 25px)',
                  }}
                >
                  With all my love,
                  <br />
                  <span style={{ color: '#a04a6a', fontSize: '1.1em' }}>
                    Prashanth
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Unfold / Fold button — sits OUTSIDE the clipped paper so it's always visible */}
          <div className="flex items-center justify-center -mt-7 relative z-10">
            <button
              onClick={() => setOpen((v) => !v)}
              className="inline-flex items-center gap-2 px-6 md:px-7 py-3 rounded-full text-[11px] md:text-xs uppercase font-semibold tracking-[0.25em] transition-all duration-500 hover:scale-105"
              style={{
                background: '#2a3148',
                color: '#f5e9c9',
                boxShadow: '0 10px 24px rgba(0,0,0,0.45), 0 0 0 4px rgba(42,49,72,0.25)',
              }}
            >
              {open ? 'Fold it back' : 'Unfold the rest'}
              <span
                className="inline-flex"
                style={{
                  transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.6s cubic-bezier(.4,0,.2,1)',
                }}
              >
                ▾
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
