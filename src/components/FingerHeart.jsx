export default function FingerHeart() {
  return (
    <section className="relative bg-bgdark overflow-hidden pt-16 md:pt-24 pb-20 md:pb-28 px-4 md:px-5">
      {/* Soft red + gold halo behind */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 55%, rgba(255,75,110,0.1) 0%, rgba(233,196,106,0.05) 40%, transparent 70%)',
        }}
        aria-hidden
      />

      {/* Illustration */}
      <div className="relative z-10 flex justify-center">
        <div
          className="relative animate-floaty"
          style={{ animationDuration: '6s' }}
        >
          <img
            src={`${import.meta.env.BASE_URL}assets/finger-heart.png`}
            alt="Finger heart"
            className="block mx-auto w-full h-auto"
            draggable={false}
            style={{
              maxWidth: 'clamp(240px, 32vw, 420px)',
              filter:
                'drop-shadow(0 0 32px rgba(255,75,110,0.35)) drop-shadow(0 10px 20px rgba(0,0,0,0.55))',
              userSelect: 'none',
            }}
          />
        </div>
      </div>

      {/* Caption */}
      <div className="relative z-10 mt-6 md:mt-8 text-center">
        <div className="mx-auto w-20 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent mb-5" />
        <p
          className="text-cream/90"
          style={{
            fontFamily: '"Great Vibes", "Playfair Display", cursive',
            fontSize: 'clamp(28px, 3.5vw, 48px)',
            lineHeight: 1.1,
          }}
        >
          love you, Bhavani.
        </p>
        <p className="mt-3 text-gold/60 tracking-[0.35em] text-[10px] md:text-xs uppercase">
          — now and always
        </p>
      </div>
    </section>
  )
}
