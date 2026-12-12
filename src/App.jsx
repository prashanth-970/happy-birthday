import { useState } from 'react'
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
  const [revealed, setRevealed] = useState(false)

  return (
    <>
      <IconGradients />
      {/* Site mounts underneath the gate but stays invisible + non-interactive
          until the gift is opened, so it's warm and ready the moment it's revealed. */}
      <div
        style={{
          opacity: revealed ? 1 : 0,
          pointerEvents: revealed ? 'auto' : 'none',
          transition: 'opacity 0.8s ease-out',
        }}
      >
        <main className="relative min-h-screen bg-bgdark">
          <Hero />
          <OurBond />
          <Countdown />
          <LoveLetter />
          <ILoveYou />
          <Memories />
          <LettersForYou />
          <Finale />
          <FingerHeart />
        </main>
        {revealed && <HeartCursor />}
        {revealed && <Confetti />}
      </div>

      {!revealed && <GiftReveal onReveal={() => setRevealed(true)} />}
    </>
  )
}
