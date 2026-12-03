import {
  Heart,
  Star,
  Gift,
  Sparkles,
  Flower2,
  PartyPopper,
  Cake,
  Cookie,
  Mail,
  Wine,
  Candy,
  Camera,
  Moon,
  Sun,
  CircleDot,
  Feather,
  Music2,
  X,
} from 'lucide-react'
import useIsMobile from '../hooks/useIsMobile.js'

const ICONS = {
  heart: Heart,
  star: Star,
  gift: Gift,
  sparkles: Sparkles,
  flower: Flower2,
  rose: Flower2,
  party: PartyPopper,
  cake: Cake,
  cookie: Cookie,
  mail: Mail,
  wine: Wine,
  candy: Candy,
  chocolate: Candy,
  camera: Camera,
  moon: Moon,
  sun: Sun,
  'rose-dot': CircleDot,
  'angel-wings': Feather,
  feather: Feather,
  music: Music2,
  close: X,
}

// Color presets with soft premium glow
const PRESETS = {
  gold: {
    fill: 'url(#g-gold)',
    stroke: '#e9c46a',
    glow: 'drop-shadow(0 0 10px rgba(233,196,106,0.55)) drop-shadow(0 3px 6px rgba(0,0,0,0.5))',
  },
  red: {
    fill: 'url(#g-red)',
    stroke: '#ff4b6e',
    glow: 'drop-shadow(0 0 12px rgba(255,75,110,0.6)) drop-shadow(0 3px 6px rgba(0,0,0,0.5))',
  },
  cream: {
    fill: 'url(#g-cream)',
    stroke: '#fff4d6',
    glow: 'drop-shadow(0 0 10px rgba(255,244,214,0.4)) drop-shadow(0 3px 6px rgba(0,0,0,0.5))',
  },
  pink: {
    fill: 'url(#g-pink)',
    stroke: '#ff8ca6',
    glow: 'drop-shadow(0 0 10px rgba(255,140,166,0.55)) drop-shadow(0 3px 6px rgba(0,0,0,0.5))',
  },
}

export default function PremiumIcon({
  name = 'heart',
  color = 'gold',
  size = 32,
  sizeMobile,
  filled = true,
  className = '',
  style = {},
}) {
  const isMobile = useIsMobile()
  const Icon = ICONS[name] || Heart
  const preset = PRESETS[color] || PRESETS.gold
  // Auto-shrink by ~70% on mobile if no explicit mobile size provided
  const effectiveSize = isMobile
    ? (sizeMobile != null ? sizeMobile : Math.max(14, Math.round(size * 0.72)))
    : size
  return (
    <span
      className={`inline-flex items-center justify-center ${className}`}
      style={{ filter: preset.glow, ...style }}
      aria-hidden
    >
      <Icon
        size={effectiveSize}
        strokeWidth={1.6}
        color={preset.stroke}
        fill={filled ? preset.fill : 'none'}
      />
    </span>
  )
}

// One-time global <defs> with the gradient definitions used by all icons above.
// Mount once at the top of the app so url(#g-...) references resolve.
export function IconGradients() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: 'absolute', pointerEvents: 'none' }}
      aria-hidden
    >
      <defs>
        <linearGradient id="g-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff6d6" />
          <stop offset="50%" stopColor="#e9c46a" />
          <stop offset="100%" stopColor="#b58633" />
        </linearGradient>
        <linearGradient id="g-red" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff7a94" />
          <stop offset="60%" stopColor="#ff3b60" />
          <stop offset="100%" stopColor="#b31d3a" />
        </linearGradient>
        <linearGradient id="g-cream" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fffaef" />
          <stop offset="100%" stopColor="#e6d4a4" />
        </linearGradient>
        <linearGradient id="g-pink" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd0da" />
          <stop offset="100%" stopColor="#ff6487" />
        </linearGradient>
      </defs>
    </svg>
  )
}
