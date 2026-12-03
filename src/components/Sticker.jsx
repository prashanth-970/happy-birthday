import useIsMobile from '../hooks/useIsMobile.js'

// Map friendly names → 3D illustrated stickers (WebP)
const STICKERS = {
  teddy:       '/assets/stickers/item-teddy.webp',
  'teddy-bear':'/assets/stickers/item-teddy.webp',
  mascot:      '/assets/stickers/mascot-romantic.webp',
  heart:       '/assets/stickers/item-heart.webp',
  envelope:    '/assets/stickers/item-love-letter.webp',
  mail:        '/assets/stickers/item-love-letter.webp',
  'love-letter':'/assets/stickers/item-love-letter.webp',
  rose:        '/assets/stickers/item-rose.webp',
  flower:      '/assets/stickers/item-rose.webp',
  balloon:     '/assets/stickers/item-balloon.webp',
  party:       '/assets/stickers/item-party-popper.webp',
  'party-popper':'/assets/stickers/item-party-popper.webp',
  chocolate:   '/assets/stickers/item-chocolate.webp',
  candy:       '/assets/stickers/item-chocolate.webp',
  star:        '/assets/stickers/item-star.webp',
  sparkle:     '/assets/stickers/fx-sparkle.webp',
  sparkles:    '/assets/stickers/fx-sparkle.webp',
  gift:        '/assets/stickers/item-gift-gold.webp',
  'gift-gold': '/assets/stickers/item-gift-gold.webp',
  'gift-red':  '/assets/stickers/item-gift-red.webp',
  champagne:   '/assets/stickers/item-champagne.webp',
  wine:        '/assets/stickers/item-champagne.webp',
  cake:        '/assets/stickers/item-cake.webp',
  camera:      '/assets/stickers/item-camera.webp',
  music:       '/assets/stickers/item-music-note.webp',
  'music-note':'/assets/stickers/item-music-note.webp',
  headphones:  '/assets/stickers/item-headphones.webp',
  // legacy mappings so old names still work
  cookie:      '/assets/stickers/item-teddy.webp',
  moon:        '/assets/stickers/item-star.webp',
  sun:         '/assets/stickers/item-star.webp',
  wings:       '/assets/stickers/item-love-letter.webp',
  'angel-wings':'/assets/stickers/item-love-letter.webp',
  'kiss-heart':'/assets/stickers/item-heart.webp',
}

export default function Sticker({
  name = 'heart',
  size = 32,
  sizeMobile,
  className = '',
  style = {},
  glow = true,
}) {
  const isMobile = useIsMobile()
  const src = STICKERS[name] || STICKERS.heart
  const effectiveSize = isMobile
    ? (sizeMobile != null ? sizeMobile : Math.max(14, Math.round(size * 0.72)))
    : size

  return (
    <img
      src={src}
      alt=""
      aria-hidden
      draggable={false}
      className={`inline-block select-none ${className}`}
      style={{
        width: effectiveSize,
        height: effectiveSize,
        objectFit: 'contain',
        filter: glow
          ? 'drop-shadow(0 4px 10px rgba(0,0,0,0.55)) drop-shadow(0 0 14px rgba(255,255,255,0.08))'
          : 'none',
        ...style,
      }}
    />
  )
}
