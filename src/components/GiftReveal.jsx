import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

/**
 * Cinematic gift-box reveal gate.
 *
 * Layout is intentionally a vertical flex column so the text/button NEVER
 * overlap the 3D box, on any viewport:
 *
 *   [ Canvas with the 3D gift box     ]   flex-1 (takes available height)
 *   [ Title + subtitle + "Surprise" ]     shrink-0
 *
 * On click the lid shakes, lifts, then tumbles away in 3D while warm light
 * floods out of the box. The gate then melts straight into the site, which is
 * already drawn underneath (see App), and calls onDone once fully transparent.
 */
export default function GiftReveal({ onReveal, onDone }) {
  const [phase, setPhase] = useState('idle') // idle → opening → revealing
  const timers = useRef([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  // Preload hero imagery during the intro
  useEffect(() => {
    const base = import.meta.env.BASE_URL
    ;['assets/couple.png', 'assets/stickers/item-heart.webp'].forEach((p) => {
      const img = new Image()
      img.src = `${base}${p}`
    })
  }, [])

  // Reduced motion → skip the show
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onReveal()
      onDone()
    }
  }, [onReveal, onDone])

  const open = () => {
    if (phase !== 'idle') return
    setPhase('opening')
    // Lid shakes (0–0.5s), lifts (0.5–0.9s), then tumbles away. By 1.3s the
    // light has flooded the screen: start melting into the site right away
    // (no fade to black), and remove the gate when it is fully transparent.
    timers.current.push(
      setTimeout(() => {
        setPhase('revealing')
        onReveal()
      }, 1300),
      setTimeout(() => onDone(), 1300 + 900),
    )
  }

  return (
    <div
      className="fixed inset-0 z-[100] overflow-hidden flex flex-col"
      style={{
        background:
          'radial-gradient(ellipse 85% 70% at 50% 45%, #7a1012 0%, #3a0609 45%, #180203 80%, #0a0003 100%)',
        animation:
          phase === 'revealing' ? 'giftFadeOut 0.9s cubic-bezier(.4,0,.2,1) forwards' : undefined,
        // While melting away, let taps and scrolls reach the site underneath
        pointerEvents: phase === 'revealing' ? 'none' : undefined,
      }}
    >
      {/* The 3D scene takes the available height above the text block */}
      <div className="flex-1 min-h-0 relative">
        {/* Golden rays, centred on the box on every screen size */}
        <RayField />
        <Canvas
          shadows
          camera={{ position: [0, 1.4, 6], fov: 32 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          style={{ position: 'absolute', inset: 0 }}
          dpr={[1, 2]}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0) // transparent — CSS gradient shows through
          }}
        >
          <Suspense fallback={null}>
            <Scene phase={phase} />
          </Suspense>
        </Canvas>

        {/* Warm light flooding out of the box as it opens */}
        {phase !== 'idle' && (
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle closest-side at 50% 50%, rgba(255,244,214,0.85) 0%, rgba(255,210,140,0.5) 30%, rgba(255,140,70,0.15) 60%, transparent 100%)',
              animation: 'giftBloom 0.9s cubic-bezier(.4,0,.2,1) 0.4s both',
            }}
          />
        )}
      </div>

      {/* Title + button — always below the box, never overlapping */}
      <div
        className="relative z-10 shrink-0 pb-[max(28px,5vh)] px-6 flex flex-col items-center text-center"
        style={{
          animation: phase !== 'idle' ? 'giftFadeOut 0.5s ease-out forwards' : undefined,
        }}
      >
        <p
          className="font-script text-cream text-[clamp(26px,4.2vw,46px)] leading-none mb-2"
          style={{ textShadow: '0 2px 20px rgba(0,0,0,0.6), 0 0 40px rgba(233,196,106,0.35)' }}
        >
          A little something for you
        </p>
        <p className="text-cream/70 text-[10px] md:text-[11px] tracking-[0.3em] uppercase mb-5">
          Tap to open your surprise
        </p>

        <button
          onClick={open}
          disabled={phase !== 'idle'}
          className="group relative inline-flex items-center gap-2 px-8 md:px-10 py-3 md:py-3.5 rounded-full text-[13px] md:text-sm font-medium tracking-[0.2em] uppercase text-[#2a1420] overflow-hidden pointer-events-auto disabled:opacity-60"
          style={{
            background: 'linear-gradient(135deg, #fff6d6 0%, #f3d68a 50%, #e9c46a 100%)',
            boxShadow:
              '0 10px 40px rgba(233,196,106,0.55), 0 0 0 1px rgba(255,246,214,0.4), inset 0 1px 0 rgba(255,255,255,0.6)',
            animation: 'giftPulse 2.2s ease-in-out infinite',
          }}
        >
          <span
            aria-hidden
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(110deg, transparent 20%, rgba(255,255,255,0.6) 50%, transparent 80%)',
              transform: 'translateX(-100%)',
              animation: 'giftShine 2.6s ease-in-out infinite',
            }}
          />
          <span className="relative">🎁 Surprise</span>
        </button>
      </div>
    </div>
  )
}

/* ============== 3D scene ============== */

function Scene({ phase }) {
  const { viewport } = useThree()
  // Fit the box to the 3D area by width (phones) AND height (wide, short
  // laptop screens). Sizing by width alone made it fill the area top to bottom
  // on short screens, so its shadow got cut off in a straight line.
  const scale = Math.max(0.35, Math.min(viewport.width * 0.24, viewport.height * 0.2))
  // Raise the box a little so it and its shadow stay clear of the bottom of
  // the 3D area, where anything drawn past the edge is cut off.
  const lift = 0.3
  // The box's bottom is at y = -1.75 in GiftBox units and Float bobs it by up
  // to ±0.07, so the shadow must sit just below that. Higher up, the shadow
  // layer slices through the box and greys out its bottom edge.
  const groundY = lift - 1.75 * scale - 0.09

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight
        position={[4, 7, 5]}
        intensity={1.5}
        color="#fff4d6"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0002}
      />
      <pointLight position={[-3, 2.5, 2]} intensity={0.9} color="#ff8a4a" />
      <pointLight position={[3, 1, -2]} intensity={0.6} color="#ffb860" />
      {/* Interior light fires out of the open box */}
      <pointLight
        position={[0, 0.3, 0]}
        intensity={phase !== 'idle' ? 6 : 0}
        color="#fff6d6"
        distance={6}
      />

      {/* No floor mesh on purpose: a floor plane is opaque and ends in hard
          edges, which showed up as a black bar across the red background.
          The box sits straight on the CSS gradient; the soft contact shadow
          below is enough to ground it. */}
      <ContactShadows
        position={[0, groundY, 0]}
        opacity={0.72}
        scale={10}
        blur={2.8}
        far={4}
        color="#000000"
      />

      <group position={[0, lift, 0]}>
        <Float
          enabled={phase === 'idle'}
          speed={1.3}
          rotationIntensity={0.25}
          floatIntensity={0.55}
          floatingRange={[-0.07, 0.07]}
        >
          <group scale={scale}>
            <GiftBox phase={phase} />
          </group>
        </Float>
      </group>

      <Sparkles
        count={40}
        size={3}
        scale={[6, 4, 6]}
        position={[0, 0.3, 0]}
        speed={0.4}
        color="#f3d68a"
        opacity={0.8}
      />
    </>
  )
}

function GiftBox({ phase }) {
  const lidRef = useRef()
  const boxRef = useRef()
  const t0 = useRef(null)

  const cream = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#f6e7c5', roughness: 0.55, metalness: 0.08 }),
    [],
  )
  const creamSide = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#e5d1a0', roughness: 0.6, metalness: 0.08 }),
    [],
  )
  const red = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#c21725', roughness: 0.3, metalness: 0.25 }),
    [],
  )
  const redDark = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#860e18', roughness: 0.4, metalness: 0.2 }),
    [],
  )
  const gold = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#fff2b8',
        emissive: '#f3c969',
        emissiveIntensity: 0,
        roughness: 0.3,
      }),
    [],
  )

  useFrame((state) => {
    const t = state.clock.getElapsedTime()

    if (phase === 'idle' && boxRef.current) {
      boxRef.current.rotation.y = Math.sin(t * 0.4) * 0.3
    }

    if (phase !== 'idle') {
      if (t0.current === null) t0.current = t
      const dt = t - t0.current

      if (boxRef.current) {
        if (dt < 0.5) {
          const s = Math.sin(dt * 60) * (0.5 - dt) * 0.12
          boxRef.current.rotation.z = s
          boxRef.current.position.x = s * 2
        } else {
          boxRef.current.rotation.z *= 0.9
          boxRef.current.position.x *= 0.9
        }
      }

      if (lidRef.current) {
        const ld = Math.max(0, dt - 0.5)
        lidRef.current.position.y = easeOutCubic(Math.min(ld / 0.4, 1)) * 0.6
        if (ld > 0.4) {
          const td = ld - 0.4
          lidRef.current.position.y += td * 1.8 + td * td * 2.5
          lidRef.current.position.x += td * 0.6
          lidRef.current.position.z += td * 0.4
          lidRef.current.rotation.x = -td * 2.2
          lidRef.current.rotation.z = -td * 1.4
        }
      }

      gold.emissiveIntensity = Math.min(1.2, Math.max(0, (dt - 0.5) * 2))
    }
  })

  // Box body: 2 wide × 1.4 tall × 2 deep. Half-sizes for vertex coords: 1, 0.7, 1.
  return (
    <group ref={boxRef} position={[0, -0.35, 0]}>
      {/* --- Walls + floor (no top so the lid can pop off showing the interior) --- */}
      <mesh castShadow receiveShadow material={cream}     position={[0, -0.7, 1]}>  <boxGeometry args={[2, 1.4, 0.04]} /></mesh>
      <mesh castShadow receiveShadow material={cream}     position={[0, -0.7, -1]}> <boxGeometry args={[2, 1.4, 0.04]} /></mesh>
      <mesh castShadow receiveShadow material={creamSide} position={[1, -0.7, 0]}>  <boxGeometry args={[0.04, 1.4, 2]} /></mesh>
      <mesh castShadow receiveShadow material={creamSide} position={[-1, -0.7, 0]}> <boxGeometry args={[0.04, 1.4, 2]} /></mesh>
      <mesh receiveShadow material={creamSide} position={[0, -1.38, 0]}>
        <boxGeometry args={[2, 0.04, 2]} />
      </mesh>
      {/* Inner floor that glows gold when the box opens */}
      <mesh material={gold} position={[0, -1.35, 0]}>
        <boxGeometry args={[1.9, 0.02, 1.9]} />
      </mesh>

      {/* --- Ribbons on the body --- */}
      <Ribbons material={red} side="body" />

      {/* --- Lid group: tray-shaped top + its ribbon cross + bow --- */}
      <group ref={lidRef} position={[0, 0.02, 0]}>
        {/* Top panel (slightly oversized so it reads as sitting on the box) */}
        <mesh castShadow receiveShadow material={cream} position={[0, 0.08, 0]}>
          <boxGeometry args={[2.16, 0.06, 2.16]} />
        </mesh>
        {/* Lid skirt (lip) */}
        <mesh castShadow material={creamSide} position={[0, -0.03, 1.08]}>
          <boxGeometry args={[2.16, 0.26, 0.04]} />
        </mesh>
        <mesh castShadow material={creamSide} position={[0, -0.03, -1.08]}>
          <boxGeometry args={[2.16, 0.26, 0.04]} />
        </mesh>
        <mesh castShadow material={creamSide} position={[1.08, -0.03, 0]}>
          <boxGeometry args={[0.04, 0.26, 2.16]} />
        </mesh>
        <mesh castShadow material={creamSide} position={[-1.08, -0.03, 0]}>
          <boxGeometry args={[0.04, 0.26, 2.16]} />
        </mesh>

        {/* Ribbons on the lid */}
        <Ribbons material={red} side="lid" />

        {/* Bow on top */}
        <Bow redMat={red} darkMat={redDark} />
      </group>
    </group>
  )
}

/**
 * "body" strips wrap vertically around the lower box.
 * "lid" strips form a cross on the lid's top + short wrap over the lip.
 */
function Ribbons({ material, side }) {
  if (side === 'body') {
    return (
      <>
        <mesh material={material} position={[0, -0.7, 1.025]}><boxGeometry args={[0.3, 1.42, 0.02]} /></mesh>
        <mesh material={material} position={[0, -0.7, -1.025]}><boxGeometry args={[0.3, 1.42, 0.02]} /></mesh>
        <mesh material={material} position={[1.025, -0.7, 0]}><boxGeometry args={[0.02, 1.42, 0.3]} /></mesh>
        <mesh material={material} position={[-1.025, -0.7, 0]}><boxGeometry args={[0.02, 1.42, 0.3]} /></mesh>
      </>
    )
  }
  return (
    <>
      {/* Cross on top of the lid */}
      <mesh material={material} position={[0, 0.12, 0]}><boxGeometry args={[0.32, 0.02, 2.2]} /></mesh>
      <mesh material={material} position={[0, 0.12, 0]}><boxGeometry args={[2.2, 0.02, 0.32]} /></mesh>
      {/* Short wrap over the lip (4 sides) */}
      <mesh material={material} position={[0, -0.03, 1.105]}><boxGeometry args={[0.32, 0.28, 0.02]} /></mesh>
      <mesh material={material} position={[0, -0.03, -1.105]}><boxGeometry args={[0.32, 0.28, 0.02]} /></mesh>
      <mesh material={material} position={[1.105, -0.03, 0]}><boxGeometry args={[0.02, 0.28, 0.32]} /></mesh>
      <mesh material={material} position={[-1.105, -0.03, 0]}><boxGeometry args={[0.02, 0.28, 0.32]} /></mesh>
    </>
  )
}

/**
 * Stylized bow — two loops LYING FLAT on the lid, tilted outward like real
 * bow petals, with a knot and two hanging tails.
 *
 * Key: torus default lies in XY plane with hole-axis along +Z. rotation
 * [0, 0, 0] keeps the ring vertical like a wheel seen from side. To make
 * it lie flat on the box (hole facing UP), rotate X by +Math.PI/2.
 * Then rotation.z gives the outward tilt.
 */
function Bow({ redMat, darkMat }) {
  return (
    <group position={[0, 0.2, 0]}>
      {/* Left loop — flat ring, tilted outward */}
      <mesh
        material={redMat}
        castShadow
        position={[-0.3, 0.06, 0]}
        rotation={[Math.PI / 2, 0, 0.35]}
        scale={[1, 0.55, 1]}
      >
        <torusGeometry args={[0.3, 0.08, 20, 48]} />
      </mesh>
      {/* Right loop — mirror */}
      <mesh
        material={redMat}
        castShadow
        position={[0.3, 0.06, 0]}
        rotation={[Math.PI / 2, 0, -0.35]}
        scale={[1, 0.55, 1]}
      >
        <torusGeometry args={[0.3, 0.08, 20, 48]} />
      </mesh>
      {/* Knot in the middle */}
      <mesh material={darkMat} castShadow position={[0, 0.08, 0]}>
        <boxGeometry args={[0.2, 0.18, 0.22]} />
      </mesh>
      {/* Two tails hanging in front (angled outward) */}
      <mesh
        material={redMat}
        castShadow
        position={[-0.12, -0.2, 0.12]}
        rotation={[0.35, 0, -0.22]}
      >
        <boxGeometry args={[0.16, 0.5, 0.03]} />
      </mesh>
      <mesh
        material={redMat}
        castShadow
        position={[0.12, -0.2, 0.12]}
        rotation={[0.35, 0, 0.22]}
      >
        <boxGeometry args={[0.16, 0.5, 0.03]} />
      </mesh>
    </group>
  )
}

/* ============== Golden rays halo (DOM, behind canvas) ============== */

function RayField() {
  const rays = Array.from({ length: 16 })
  return (
    <div
      className="absolute left-1/2 top-1/2 pointer-events-none"
      style={{
        width: 1, height: 1,
        transform: 'translate(-50%, -50%)',
      }}
      aria-hidden
    >
      <div
        className="absolute rounded-full"
        style={{
          width: 'min(700px, 80vw)', height: 'min(700px, 80vw)',
          left: 'calc(min(700px, 80vw) * -0.5)',
          top:  'calc(min(700px, 80vw) * -0.5)',
          background:
            'radial-gradient(circle, rgba(255,200,110,0.4) 0%, rgba(255,100,50,0.15) 35%, transparent 70%)',
          filter: 'blur(14px)',
          animation: 'giftHaloPulse 6s ease-in-out infinite',
        }}
      />
      {rays.map((_, i) => (
        <span
          key={i}
          className="absolute block"
          style={{
            left: 0, top: 0,
            width: 2,
            height: 'min(420px, 50vh)',
            transformOrigin: 'top center',
            transform: `translate(-50%, 0) rotate(${(i * 360) / rays.length}deg)`,
            background:
              'linear-gradient(to bottom, rgba(255,230,160,0.8) 0%, rgba(255,160,60,0.3) 45%, transparent 100%)',
            filter: 'blur(2px)',
            opacity: 0.45,
            animation: `giftRayFlicker 3s ease-in-out ${i * 0.2}s infinite`,
          }}
        />
      ))}
    </div>
  )
}

function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3) }
