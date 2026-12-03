import PremiumIcon from './PremiumIcon.jsx'

const BOND_IMG = `${import.meta.env.BASE_URL}assets/bond.png`

export default function OurBond() {
  return (
    <section className="relative bg-bgdark overflow-hidden text-center px-4 md:px-5 pt-16 md:pt-24 pb-20 md:pb-28">
      {/* Soft radial glow behind the photo */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(233,196,106,0.08) 0%, rgba(255,75,110,0.05) 35%, transparent 70%)',
        }}
        aria-hidden
      />

      {/* Section intro */}
      <div className="relative z-10">
        <div className="mb-4 inline-block animate-beat">
          <PremiumIcon name="heart" color="red" size={44} sizeMobile={32} />
        </div>

        <h3
          className="font-script text-cream"
          style={{ fontSize: 'clamp(42px, 5vw, 72px)', lineHeight: 1 }}
        >
          Our Little Bond
        </h3>
        <p className="text-gold/70 tracking-[0.3em] text-[11px] md:text-xs mt-3 mb-12 uppercase">
          A Symbol of Us
        </p>
      </div>

      {/* Photo + frame */}
      <div className="relative z-10 mx-auto max-w-md md:max-w-lg">
        {/* Floating hearts around the frame */}
        <span
          className="absolute -top-6 -left-4 md:-top-8 md:-left-8 z-20 animate-floaty"
          style={{ animationDuration: '5.4s' }}
          aria-hidden
        >
          <PremiumIcon name="heart" color="red" size={30} sizeMobile={22} />
        </span>
        <span
          className="absolute -top-8 right-6 z-20 animate-floaty"
          style={{ animationDuration: '6.2s', animationDelay: '0.4s' }}
          aria-hidden
        >
          <PremiumIcon name="sparkles" color="gold" size={26} sizeMobile={20} />
        </span>
        <span
          className="absolute -bottom-5 -right-4 md:-bottom-6 md:-right-8 z-20 animate-floaty"
          style={{ animationDuration: '5.8s', animationDelay: '0.8s' }}
          aria-hidden
        >
          <PremiumIcon name="flower" color="red" size={32} sizeMobile={24} />
        </span>
        <span
          className="absolute -bottom-6 left-10 z-20 animate-floaty"
          style={{ animationDuration: '6.6s', animationDelay: '0.2s' }}
          aria-hidden
        >
          <PremiumIcon name="heart" color="pink" size={22} sizeMobile={16} />
        </span>

        {/* Gold-framed photo */}
        <div
          className="relative rounded-2xl overflow-hidden p-[3px]"
          style={{
            background:
              'linear-gradient(135deg, #fff6d6 0%, #e9c46a 35%, #b58633 70%, #e9c46a 100%)',
            boxShadow:
              '0 30px 60px rgba(0,0,0,0.65), 0 0 60px rgba(233,196,106,0.18), 0 0 120px rgba(255,75,110,0.08)',
          }}
        >
          <div className="rounded-[14px] overflow-hidden bg-black">
            <img
              src={BOND_IMG}
              alt="Our hands, together"
              className="w-full h-auto block"
              style={{
                aspectRatio: '4 / 5',
                objectFit: 'cover',
                filter: 'saturate(1.05) brightness(1.02)',
              }}
            />
            {/* Subtle gradient at bottom to anchor the caption below */}
            <div
              className="absolute inset-x-0 bottom-0 h-24 pointer-events-none"
              style={{
                background:
                  'linear-gradient(to bottom, transparent, rgba(0,0,0,0.6))',
              }}
            />
          </div>
        </div>

        {/* Caption */}
        <div className="mt-10 md:mt-12 max-w-xl mx-auto">
          <p
            className="font-serif italic text-white/85 leading-relaxed"
            style={{ fontSize: 'clamp(16px, 1.8vw, 22px)' }}
          >
            Of all the loud moments and big celebrations, this is the one I come
            back to —
            <br className="hidden md:inline" /> your hand in mine, quietly saying
            everything.
          </p>

          <div className="flex items-center justify-center gap-3 mt-6 text-gold/70 tracking-[0.3em] text-[10px] md:text-xs uppercase">
            <span className="h-px w-10 bg-gold/40" />
            <PremiumIcon name="heart" color="red" size={14} sizeMobile={12} />
            <span>Forever, quietly</span>
            <PremiumIcon name="heart" color="red" size={14} sizeMobile={12} />
            <span className="h-px w-10 bg-gold/40" />
          </div>
        </div>
      </div>
    </section>
  )
}
