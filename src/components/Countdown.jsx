import { useEffect, useState } from 'react'
import PremiumIcon from './PremiumIcon.jsx'

const TARGET = new Date('2026-12-14T00:00:00').getTime()

function calc() {
  const diff = Math.max(0, TARGET - Date.now())
  return {
    days: Math.floor(diff / 86400000),
    hrs:  Math.floor((diff % 86400000) / 3600000),
    min:  Math.floor((diff % 3600000) / 60000),
    sec:  Math.floor((diff % 60000) / 1000),
  }
}

const BOXES = [
  { key: 'days', label: 'DAYS', icon: 'cake',     color: 'gold' },
  { key: 'hrs',  label: 'HRS',  icon: 'cookie',   color: 'gold' },
  { key: 'min',  label: 'MIN',  icon: 'heart',    color: 'red'  },
  { key: 'sec',  label: 'SEC',  icon: 'sparkles', color: 'gold' },
]

export default function Countdown() {
  const [t, setT] = useState(calc)
  useEffect(() => {
    const i = setInterval(() => setT(calc()), 1000)
    return () => clearInterval(i)
  }, [])

  return (
    <section className="bg-bgdark text-center px-4 md:px-5 pt-14 md:pt-20 pb-16 md:pb-24 relative">
      <div
        className="mb-5 inline-block animate-floaty"
        style={{
          filter:
            'drop-shadow(0 10px 24px rgba(0,0,0,0.6)) drop-shadow(0 0 30px rgba(255,180,200,0.25))',
          animationDuration: '5s',
        }}
      >
        <img
          src={`${import.meta.env.BASE_URL}assets/stickers/item-cake.webp`}
          alt="Birthday cake"
          className="block"
          style={{
            width: 'clamp(70px, 7vw, 96px)',
            height: 'clamp(70px, 7vw, 96px)',
            objectFit: 'contain',
            userSelect: 'none',
          }}
          draggable={false}
        />
      </div>

      <h3
        className="font-script text-cream"
        style={{ fontSize: 'clamp(42px, 5vw, 64px)', lineHeight: 1 }}
      >
        Countdown to the Big Day
      </h3>
      <p className="text-gold/70 tracking-[0.3em] text-[11px] md:text-xs mt-3 mb-8 uppercase">
        For My Pookie
      </p>

      <div className="inline-block animate-beat mb-3">
        <PremiumIcon name="heart" color="red" size={24} />
      </div>

      <div
        className="relative max-w-4xl mx-auto rounded-2xl md:rounded-3xl p-3 md:p-7 border border-gold/20 grid grid-cols-4 gap-2 md:gap-5"
        style={{
          background: 'rgba(20,15,18,0.4)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.03)',
        }}
      >
        {BOXES.map((b) => (
          <div
            key={b.key}
            className="min-w-0 px-1.5 md:px-6 py-4 md:py-7 rounded-xl md:rounded-2xl text-center border border-gold/10"
            style={{ background: 'rgba(0,0,0,0.35)' }}
          >
            <div
              className="text-white font-bold tabular-nums"
              style={{ fontSize: 'clamp(28px, 6vw, 72px)', lineHeight: 1 }}
            >
              {String(t[b.key]).padStart(b.key === 'days' ? 1 : 2, '0')}
            </div>
            <div className="mt-2 text-gold/80 tracking-widest text-[9px] md:text-xs uppercase font-medium flex items-center justify-center gap-1 md:gap-1.5">
              <PremiumIcon name={b.icon} color={b.color} size={14} sizeMobile={11} />
              {b.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
