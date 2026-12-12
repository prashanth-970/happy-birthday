import { useCallback, useEffect, useState } from 'react'
import Hero from './components/Hero.jsx'
import Countdown from './components/Countdown.jsx'
import LoveLetter from './components/LoveLetter.jsx'
import ILoveYou from './components/ILoveYou.jsx'
import Memories from './components/Memories.jsx'
import OurBond from './components/OurBond.jsx'
import LettersForYou from './components/LettersForYou.jsx'
import Finale from './components/Finale.jsx'
import FingerHeart from './components/FingerHeart.jsx'
import HeartCursor from './components/HeartCursor.jsx'
import Confetti from './components/Confetti.jsx'
import GiftReveal from './components/GiftReveal.jsx'
import { IconGradients } from './components/PremiumIcon.jsx'

export default function App() {
  // revealed: the gift gate has started melting away; the site is live.
  // gateDone: the gate is fully transparent and can be removed.
  const [revealed, setRevealed] = useState(false)
  const [gateDone, setGateDone] = useState(false)

  // Lock body scroll while the gate is up and disable Chrome/Safari's auto
  // scroll restoration — so reveal always lands on the Hero, not where the
  // page was scrolled to before refresh.
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
    if (!revealed) {
      const prev = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      window.scrollTo(0, 0)
      return () => { document.body.style.overflow = prev }
    }
  }, [revealed])

  const handleReveal = useCallback(() => {
    window.scrollTo(0, 0)
    setRevealed(true)
  }, [])
  const handleGateDone = useCallback(() => setGateDone(true), [])

  return (
    <>
      <IconGradients />
      {/* The site is fully drawn from the start, hidden behind the opaque gift
          gate. When the gift opens, the gate melts straight into it: no fade
          to black, and no stutter from painting the page for the first time. */}
      <div style={{ pointerEvents: revealed ? 'auto' : 'none' }}>
        <main className="relative min-h-screen bg-bgdark">
          <Hero revealed={revealed} />
          <OurBond />
          <Countdown />
          <LoveLetter />
          <ILoveYou />
          <Memories />
          <LettersForYou />
          <Finale />
          <FingerHeart />
        </main>
        {revealed && <Confetti />}
      </div>

      {/* Heart cursor is global — visible on the gift screen AND the site. */}
      <HeartCursor />

      {!gateDone && <GiftReveal onReveal={handleReveal} onDone={handleGateDone} />}
    </>
  )
}
