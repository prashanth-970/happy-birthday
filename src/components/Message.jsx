export default function Message() {
  return (
    <section className="bg-bgdark text-center px-5 pt-16 pb-28 relative">
      <div
        className="text-5xl md:text-6xl inline-block mb-5 animate-floaty"
        style={{ filter: 'drop-shadow(0 6px 14px rgba(233,196,106,0.25))' }}
      >
        🎂
      </div>

      <h3
        className="font-script gold-text mb-6"
        style={{ fontSize: 'clamp(42px, 5vw, 72px)', lineHeight: 1 }}
      >
        For My Cookie
      </h3>

      <p
        className="font-serif italic text-white/80 max-w-xl mx-auto mb-7 leading-relaxed"
        style={{ fontSize: 'clamp(16px, 1.6vw, 20px)' }}
      >
        To the girl who makes every ordinary day feel like a celebration —<br />
        today the whole universe should throw you confetti.
        <br /><br />
        Happy birthday, my love. I'm so lucky it's you.
      </p>

      <div
        className="font-script text-gold"
        style={{ fontSize: 'clamp(22px, 2.4vw, 32px)' }}
      >
        — yours, always ✨
      </div>
    </section>
  )
}
