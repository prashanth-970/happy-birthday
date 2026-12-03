import useIsMobile from '../hooks/useIsMobile.js'

// Map friendly names → 3D illustrated stickers (WebP)
const STICKERS = {
  teddy:       `${import.meta.env.BASE_URL}assets/stickers/item-teddy.webp`,
  'teddy-bear':`${import.meta.env.BASE_URL}assets/stickers/item-teddy.webp`,
  mascot:      `${import.meta.env.BASE_URL}assets/stickers/mascot-romantic.webp`,
  heart:       `${import.meta.env.BASE_URL}assets/stickers/item-heart.webp`,
  envelope:    `${import.meta.env.BASE_URL}assets/stickers/item-love-letter.webp`,
  mail:        `${import.meta.env.BASE_URL}assets/stickers/item-love-letter.webp`,
  'love-letter':`${import.meta.env.BASE_URL}assets/stickers/item-love-letter.webp`,
  rose:        `${import.meta.env.BASE_URL}assets/stickers/item-rose.webp`,
  flower:      `${import.meta.env.BASE_URL}assets/stickers/item-rose.webp`,
  balloon:     `${import.meta.env.BASE_URL}assets/stickers/item-balloon.webp`,
  party:       `${import.meta.env.BASE_URL}assets/stickers/item-party-popper.webp`,
  'party-popper':`${import.meta.env.BASE_URL}assets/stickers/item-party-popper.webp`,
  chocolate:   `${import.meta.env.BASE_URL}assets/stickers/item-chocolate.webp`,
  candy:       `${import.meta.env.BASE_URL}assets/stickers/item-chocolate.webp`,
  star:        `${import.meta.env.BASE_URL}assets/stickers/item-star.webp`,
  sparkle:     `${import.meta.env.BASE_URL}assets/stickers/fx-sparkle.webp`,
  sparkles:    `${import.meta.env.BASE_URL}assets/stickers/fx-sparkle.webp`,
  gift:        `${import.meta.env.BASE_URL}assets/stickers/item-gift-gold.webp`,
  'gift-gold': `${import.meta.env.BASE_URL}assets/stickers/item-gift-gold.webp`,
  'gift-red':  `${import.meta.env.BASE_URL}assets/stickers/item-gift-red.webp`,
  champagne:   `${import.meta.env.BASE_URL}assets/stickers/item-champagne.webp`,
  wine:        `${import.meta.env.BASE_URL}assets/stickers/item-champagne.webp`,
  cake:        `${import.meta.env.BASE_URL}assets/stickers/item-cake.webp`,
  camera:      `${import.meta.env.BASE_URL}assets/stickers/item-camera.webp`,
  music:       `${import.meta.env.BASE_URL}assets/stickers/item-music-note.webp`,
  'music-note':`${import.meta.env.BASE_URL}assets/stickers/item-music-note.webp`,
  headphones:  `${import.meta.env.BASE_URL}assets/stickers/item-headphones.webp`,
  // legacy mappings so old names still work
  cookie:      `${import.meta.env.BASE_URL}assets/stickers/item-teddy.webp`,
  moon:        `${import.meta.env.BASE_URL}assets/stickers/item-star.webp`,
  sun:         `${import.meta.env.BASE_URL}assets/stickers/item-star.webp`,
  wings:       `${import.meta.env.BASE_URL}assets/stickers/item-love-letter.webp`,
  'angel-wings':`${import.meta.env.BASE_URL}assets/stickers/item-love-letter.webp`,
  'kiss-heart':`${import.meta.env.BASE_URL}assets/stickers/item-heart.webp`,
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
