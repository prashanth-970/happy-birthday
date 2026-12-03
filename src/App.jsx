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
import { IconGradients } from './components/PremiumIcon.jsx'

export default function App() {
  return (
    <>
      <IconGradients />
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
      <HeartCursor />
      <Confetti />
    </>
  )
}
