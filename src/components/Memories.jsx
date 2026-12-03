import PremiumIcon from './PremiumIcon.jsx'

// User can drop their own files at these paths and they'll show automatically.
// Falls back to the couple photo if a specific memory file isn't present.
const FALLBACK = `${import.meta.env.BASE_URL}assets/couple.png`

const MEMORIES = [
  {
    img: `${import.meta.env.BASE_URL}assets/couple.png`,
    label: 'Memory 1',
    note: 'You make my heart skip a beat every single day ❤️',
    sticker: 'heart',
    color: 'red',
    angle: -2.5,
  },
  {
    img: `${import.meta.env.BASE_URL}assets/together-bed.png`,
    label: 'Memory 2',
    note: 'Every little moment with you feels like forever 🌙',
    sticker: 'flower',
    color: 'red',
    angle: 1.6,
  },
  {
    img: `${import.meta.env.BASE_URL}assets/prashanth-solo.png`,
    label: 'Memory 3',
    note: 'Even mid-call, I\'m still thinking about you 📞',
    sticker: 'gift',
    color: 'gold',
    angle: -1.2,
  },
  {
    img: `${import.meta.env.BASE_URL}assets/together-couch.png`,
    label: 'Memory 4',
    note: 'Being next to you is my favorite kind of quiet 🛋️',
    sticker: 'candy',
    color: 'gold',
    angle: 2.1,
  },
  {
    img: `${import.meta.env.BASE_URL}assets/bhavani-solo.png`,
    label: 'Memory 5',
    note: 'Your smile is my favorite view in the world 🌟',
    sticker: 'heart',
    color: 'red',
    angle: -1.8,
  },
  {
    img: `${import.meta.env.BASE_URL}assets/together-kitchen.png`,
    label: 'Memory 6',
    note: 'Being with you feels like coming home 🏠',
    sticker: 'mail',
    color: 'gold',
    angle: 1.4,
  },
]

export default function Memories() {
  return (
    <section className="bg-bgdark text-center px-4 md:px-5 pt-14 md:pt-20 pb-20 md:pb-28 relative">
      <div className="mb-4 inline-block animate-floaty">
        <PremiumIcon name="camera" color="gold" size={48} />
      </div>

      <h3
        className="font-script text-cream"
        style={{ fontSize: 'clamp(42px, 5vw, 72px)', lineHeight: 1 }}
      >
        Memories We Cherish
      </h3>
      <p className="text-gold/70 tracking-[0.3em] text-[11px] md:text-xs mt-3 mb-14 uppercase">
        Hover To Reveal A Love Note
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-14 max-w-6xl mx-auto px-4 md:px-8">
        {MEMORIES.map((m, i) => (
          <Polaroid key={i} {...m} index={i} />
        ))}
      </div>
    </section>
  )
}

function Polaroid({ img, label, note, sticker, color, angle, index }) {
  return (
    <div
      className="relative group mx-auto w-full max-w-[320px]"
      style={{ transform: `rotate(${angle}deg)` }}
    >
      {/* Washi tape */}
      <div
        className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5 rounded-sm opacity-70 z-20"
        style={{
          background:
            'linear-gradient(135deg, rgba(255,210,220,0.8), rgba(245,230,180,0.8), rgba(220,240,230,0.8))',
          boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
        }}
      />

      {/* Polaroid card */}
      <div
        className="bg-white p-3 pb-10 rounded-sm transition-transform duration-300 group-hover:scale-[1.03] group-hover:-translate-y-1"
        style={{
          boxShadow:
            '0 20px 40px rgba(0,0,0,0.55), 0 2px 8px rgba(0,0,0,0.3)',
        }}
      >
        <div className="relative overflow-hidden aspect-[4/5] bg-gray-900 rounded-sm">
          <img
            src={img}
            alt={label}
            className="w-full h-full object-cover block transition-transform duration-500 group-hover:scale-105"
            onError={(e) => { e.currentTarget.src = FALLBACK }}
            loading={index < 3 ? 'eager' : 'lazy'}
          />

          {/* Hover overlay with love note — clean sans-serif, reference-matched */}
          <div
            className="absolute inset-0 flex items-center justify-center px-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background:
                'linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.65) 100%)',
            }}
          >
            <p
              className="text-white text-center leading-snug font-normal"
              style={{
                fontFamily: '"Inter", system-ui, -apple-system, sans-serif',
                fontSize: 'clamp(13px, 1.1vw, 15px)',
                textShadow: '0 2px 10px rgba(0,0,0,0.9)',
                maxWidth: '90%',
              }}
            >
              {note}
            </p>
          </div>
        </div>

        <div className="mt-3 text-gray-700 tracking-[0.3em] text-[10px] md:text-[11px] uppercase font-medium">
          {label}
        </div>
      </div>

      {/* Corner sticker */}
      <div
        className="absolute -top-3 -right-3 md:-top-4 md:-right-4 z-30 animate-floaty"
        style={{ animationDuration: `${5 + (index % 3) * 0.6}s` }}
      >
        <PremiumIcon name={sticker} color={color} size={32} sizeMobile={24} />
      </div>
    </div>
  )
}
