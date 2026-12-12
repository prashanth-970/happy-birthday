import { useEffect, useState } from 'react'

/**
 * Full-screen cinematic gate. Shows a 3D CSS gift box + "Open your surprise"
 * button; on click, plays a shake → ribbon split → lid fly-off → burst → flash
 * sequence (~2.4s), then calls onReveal so the real site + confetti mount.
 *
 * Pure CSS 3D (perspective + preserve-3d). No external 3D lib.
 */
export default function GiftReveal({ onReveal }) {
  const [phase, setPhase] = useState('idle') // idle → opening → flashing → gone

  // Preload the image assets the hero needs during the intro so they're
  // already decoded by the time we reveal.
  useEffect(() => {
    const base = import.meta.env.BASE_URL
    const preload = ['assets/couple.png', 'assets/stickers/item-heart.webp']
    preload.forEach((p) => {
      const img = new Image()
      img.src = `${base}${p}`
    })
  }, [])

  // Skip the whole gate for reduced-motion users — they shouldn't miss the site.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onReveal()
    }
  }, [onReveal])

  const open = () => {
    if (phase !== 'idle') return
    setPhase('opening')
    // Timings match the keyframes in index.css (gift-* animations)
    setTimeout(() => setPhase('flashing'), 1700) // right before lid fully gone
    setTimeout(() => setPhase('gone'), 2400)
    setTimeout(() => onReveal(), 2600)
  }

  if (phase === 'gone') return null

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse at 50% 40%, #2a1420 0%, #0f070c 55%, #050205 100%)',
        animation: phase === 'flashing' ? 'giftFadeOut 0.8s ease-out forwards' : undefined,
      }}
    >
      {/* Ambient drifting blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
        <div
          className="absolute rounded-full"
          style={{
            width: 520, height: 520, top: '-10%', left: '-10%',
            background: 'radial-gradient(circle, rgba(233,196,106,0.18), transparent 60%)',
            filter: 'blur(40px)',
            animation: 'giftBlob 14s ease-in-out infinite',
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: 460, height: 460, bottom: '-8%', right: '-10%',
            background: 'radial-gradient(circle, rgba(255,75,110,0.20), transparent 60%)',
            filter: 'blur(40px)',
            animation: 'giftBlob 18s ease-in-out infinite reverse',
          }}
        />
      </div>

      {/* Floating sparkles — tiny gold dots drifting up */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            className="absolute block rounded-full"
            style={{
              left: `${(i * 37) % 100}%`,
              bottom: `-10px`,
              width: 3 + (i % 3),
              height: 3 + (i % 3),
              background: i % 3 === 0 ? '#ff8ca6' : '#f3d68a',
              opacity: 0.0,
              boxShadow: '0 0 8px currentColor',
              color: i % 3 === 0 ? '#ff8ca6' : '#f3d68a',
              animation: `giftSparkle ${8 + (i % 7)}s linear ${i * 0.4}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Burst — only during opening */}
      {phase !== 'idle' && (
        <div
          className="absolute left-1/2 top-1/2 pointer-events-none"
          style={{ transform: 'translate(-50%, -50%)' }}
          aria-hidden
        >
          <div
            className="rounded-full"
            style={{
              width: 20, height: 20,
              background: 'radial-gradient(circle, #fff6d6 0%, #f3d68a 35%, rgba(233,196,106,0) 70%)',
              boxShadow: '0 0 60px 20px rgba(233,196,106,0.6)',
              animation: 'giftBurst 1.1s 1.1s cubic-bezier(.2,.8,.2,1) forwards',
              opacity: 0,
            }}
          />
          {/* Radial rays */}
          {Array.from({ length: 12 }).map((_, i) => (
            <span
              key={i}
              className="absolute left-1/2 top-1/2 block"
              style={{
                width: 2, height: 160,
                background: 'linear-gradient(to top, rgba(255,246,214,0), #fff6d6)',
                transformOrigin: 'center bottom',
                transform: `translate(-50%, -100%) rotate(${i * 30}deg) scaleY(0)`,
                animation: `giftRay 0.9s ${1.15 + i * 0.015}s cubic-bezier(.2,.8,.2,1) forwards`,
                opacity: 0,
              }}
            />
          ))}
        </div>
      )}

      {/* The gift box (3D) */}
      <div
        className="relative"
        style={{
          perspective: '1200px',
          width: 220, height: 220,
          marginBottom: 56,
          animation: phase === 'idle'
            ? 'giftFloat 4s ease-in-out infinite'
            : 'giftShake 0.5s ease-in-out, giftLift 1.2s 0.5s cubic-bezier(.2,.8,.2,1) forwards',
        }}
      >
        <div
          className="relative w-full h-full"
          style={{
            transformStyle: 'preserve-3d',
            transform: 'rotateX(-18deg) rotateY(-28deg)',
          }}
        >
          {/* Box body — 6 faces */}
          <BoxFace side="front"  />
          <BoxFace side="back"   />
          <BoxFace side="right"  />
          <BoxFace side="left"   />
          <BoxFace side="bottom" />

          {/* Vertical ribbon — front */}
          <div
            className="absolute"
            style={{
              width: 26, height: 150, left: '50%', top: 0,
              transform: 'translate(-50%, 0) translateZ(76px)',
              background: 'linear-gradient(90deg, #a01233 0%, #ff4b6e 50%, #a01233 100%)',
              boxShadow: 'inset 0 0 8px rgba(0,0,0,0.5)',
            }}
          />
          {/* Vertical ribbon — back */}
          <div
            className="absolute"
            style={{
              width: 26, height: 150, left: '50%', top: 0,
              transform: 'translate(-50%, 0) translateZ(-76px) rotateY(180deg)',
              background: 'linear-gradient(90deg, #a01233 0%, #ff4b6e 50%, #a01233 100%)',
            }}
          />
          {/* Horizontal ribbon — right side */}
          <div
            className="absolute"
            style={{
              width: 152, height: 26, top: 62, left: 34,
              transform: 'rotateY(90deg) translateZ(76px)',
              background: 'linear-gradient(0deg, #a01233 0%, #ff4b6e 50%, #a01233 100%)',
            }}
          />
          {/* Horizontal ribbon — left side */}
          <div
            className="absolute"
            style={{
              width: 152, height: 26, top: 62, left: 34,
              transform: 'rotateY(-90deg) translateZ(76px)',
              background: 'linear-gradient(0deg, #a01233 0%, #ff4b6e 50%, #a01233 100%)',
            }}
          />

          {/* Lid group — flies off during opening */}
          <div
            className="absolute"
            style={{
              width: 220, height: 40, top: 0, left: 0,
              transformStyle: 'preserve-3d',
              transformOrigin: 'center bottom',
              animation: phase !== 'idle'
                ? 'giftLidOff 1.3s 0.6s cubic-bezier(.4,.1,.3,1) forwards'
                : undefined,
            }}
          >
            {/* Lid — 5 faces (no bottom, it sits on the box) */}
            <LidFace side="top"    />
            <LidFace side="front"  />
            <LidFace side="back"   />
            <LidFace side="right"  />
            <LidFace side="left"   />

            {/* Bow on top */}
            <div
              className="absolute"
              style={{
                left: '50%', top: 0,
                transform: 'translate(-50%, -34px) translateZ(0)',
              }}
            >
              <Bow />
            </div>
          </div>
        </div>

        {/* Ground shadow */}
        <div
          className="absolute rounded-full"
          style={{
            width: 180, height: 22,
            left: '50%', bottom: -30,
            transform: 'translateX(-50%)',
            background: 'radial-gradient(ellipse, rgba(0,0,0,0.55), transparent 70%)',
            filter: 'blur(8px)',
            animation: 'giftShadow 4s ease-in-out infinite',
          }}
        />
      </div>

      {/* Title + button */}
      <div
        className="relative z-10 text-center px-6"
        style={{
          animation: phase !== 'idle' ? 'giftFadeOut 0.4s ease-out forwards' : undefined,
        }}
      >
        <p
          className="font-script text-cream text-3xl md:text-5xl mb-5"
          style={{ textShadow: '0 2px 20px rgba(0,0,0,0.6), 0 0 40px rgba(233,196,106,0.4)' }}
        >
          A little something for you
        </p>
        <p className="text-cream/70 text-xs md:text-sm tracking-[0.25em] uppercase mb-8">
          Tap to open your surprise
        </p>

        <button
          onClick={open}
          disabled={phase !== 'idle'}
          className="group relative inline-flex items-center gap-2 px-7 md:px-9 py-3.5 md:py-4 rounded-full text-sm md:text-base font-medium tracking-[0.18em] uppercase text-[#2a1420] overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #fff6d6 0%, #f3d68a 50%, #e9c46a 100%)',
            boxShadow:
              '0 10px 40px rgba(233,196,106,0.55), 0 0 0 1px rgba(255,246,214,0.4), inset 0 1px 0 rgba(255,255,255,0.6)',
            animation: 'giftPulse 2.2s ease-in-out infinite',
          }}
        >
          <span
            aria-hidden
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(110deg, transparent 20%, rgba(255,255,255,0.6) 50%, transparent 80%)',
              transform: 'translateX(-100%)',
              animation: 'giftShine 2.6s ease-in-out infinite',
            }}
          />
          <span className="relative">🎁 Surprise</span>
        </button>
      </div>
    </div>
  )
}

function BoxFace({ side }) {
  const base = {
    position: 'absolute',
    background:
      'linear-gradient(135deg, #3a1324 0%, #5c1f3a 40%, #3a1324 100%)',
    border: '1px solid rgba(233,196,106,0.35)',
    boxShadow: 'inset 0 0 40px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.05)',
  }
  // Cube half-size = 110 (220 / 2) on X/Y, 76 on Z (box is a bit shallower)
  const map = {
    front:  { width: 220, height: 180, left: 0,  top: 40, transform: 'translateZ(76px)' },
    back:   { width: 220, height: 180, left: 0,  top: 40, transform: 'translateZ(-76px) rotateY(180deg)' },
    right:  { width: 152, height: 180, left: 34, top: 40, transform: 'rotateY(90deg) translateZ(76px)' },
    left:   { width: 152, height: 180, left: 34, top: 40, transform: 'rotateY(-90deg) translateZ(76px)' },
    bottom: { width: 220, height: 152, left: 0,  top: 64, transform: 'rotateX(-90deg) translateZ(76px)' },
  }
  return <div style={{ ...base, ...map[side] }} />
}

function LidFace({ side }) {
  const base = {
    position: 'absolute',
    background:
      'linear-gradient(135deg, #e9c46a 0%, #fff6d6 30%, #e9c46a 60%, #b58633 100%)',
    border: '1px solid rgba(181,134,51,0.6)',
    boxShadow: 'inset 0 -2px 6px rgba(0,0,0,0.25), inset 0 2px 4px rgba(255,255,255,0.4)',
  }
  // Lid: 236x52x160 (slightly wider than the box so it reads as sitting on top)
  const map = {
    top:   { width: 236, height: 160, left: -8, top: -56, transform: 'rotateX(-90deg) translateZ(26px)' },
    front: { width: 236, height: 52,  left: -8, top: -8,  transform: 'translateZ(80px)' },
    back:  { width: 236, height: 52,  left: -8, top: -8,  transform: 'translateZ(-80px) rotateY(180deg)' },
    right: { width: 160, height: 52,  left: 30, top: -8,  transform: 'rotateY(90deg) translateZ(78px)' },
    left:  { width: 160, height: 52,  left: 30, top: -8,  transform: 'rotateY(-90deg) translateZ(78px)' },
  }
  return <div style={{ ...base, ...map[side] }} />
}

function Bow() {
  return (
    <div className="relative" style={{ width: 90, height: 56 }}>
      {/* left loop */}
      <div
        className="absolute rounded-full"
        style={{
          width: 44, height: 44, left: -6, top: 0,
          background: 'radial-gradient(circle at 35% 30%, #ff8ca6, #c4193e 70%)',
          boxShadow: 'inset 0 -4px 10px rgba(0,0,0,0.3), 0 4px 10px rgba(0,0,0,0.4)',
          transform: 'rotate(-18deg)',
        }}
      />
      {/* right loop */}
      <div
        className="absolute rounded-full"
        style={{
          width: 44, height: 44, right: -6, top: 0,
          background: 'radial-gradient(circle at 65% 30%, #ff8ca6, #c4193e 70%)',
          boxShadow: 'inset 0 -4px 10px rgba(0,0,0,0.3), 0 4px 10px rgba(0,0,0,0.4)',
          transform: 'rotate(18deg)',
        }}
      />
      {/* center knot */}
      <div
        className="absolute rounded-md"
        style={{
          width: 22, height: 22, left: '50%', top: 10,
          transform: 'translateX(-50%)',
          background: 'radial-gradient(circle at 40% 30%, #ff4b6e, #8e0f2a)',
          boxShadow: 'inset 0 -2px 6px rgba(0,0,0,0.4), 0 2px 6px rgba(0,0,0,0.5)',
        }}
      />
      {/* tails */}
      <div
        className="absolute"
        style={{
          width: 14, height: 30, left: 32, top: 30,
          background: 'linear-gradient(180deg, #ff4b6e, #8e0f2a)',
          clipPath: 'polygon(0 0, 100% 0, 100% 70%, 50% 100%, 0 70%)',
          transform: 'rotate(-10deg)',
        }}
      />
      <div
        className="absolute"
        style={{
          width: 14, height: 30, right: 32, top: 30,
          background: 'linear-gradient(180deg, #ff4b6e, #8e0f2a)',
          clipPath: 'polygon(0 0, 100% 0, 100% 70%, 50% 100%, 0 70%)',
          transform: 'rotate(10deg)',
        }}
      />
    </div>
  )
}
