import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  Environment,
  ContactShadows,
  Float,
  Sparkles,
  MeshReflectorMaterial,
} from '@react-three/drei'
import * as THREE from 'three'

/**
 * Cinematic gift-box reveal gate.
 * React Three Fiber scene: a cream box with a red satin ribbon + bow on a warm
 * red backdrop with golden rays. On click the lid pops off, tumbles away, light
 * bursts out of the open box, then the gate fades and the site is revealed.
 */
export default function GiftReveal({ onReveal }) {
  const [phase, setPhase] = useState('idle') // idle → opening → flashing → gone

  // Preload hero imagery while the gate is up.
  useEffect(() => {
    const base = import.meta.env.BASE_URL
    ;['assets/couple.png', 'assets/stickers/item-heart.webp'].forEach((p) => {
      const img = new Image()
      img.src = `${base}${p}`
    })
  }, [])

  // Reduced motion → skip the show.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) onReveal()
  }, [onReveal])

  const open = () => {
    if (phase !== 'idle') return
    setPhase('opening')
    setTimeout(() => setPhase('flashing'), 1800)
    setTimeout(() => setPhase('gone'), 2800)
    setTimeout(() => onReveal(), 3000)
  }

  if (phase === 'gone') return null

  return (
    <div
      className="fixed inset-0 z-[100] overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse at 50% 42%, #7a1012 0%, #3a0609 45%, #180203 100%)',
        animation: phase === 'flashing' ? 'giftFadeOut 1s ease-out forwards' : undefined,
      }}
    >
      {/* Golden rays behind the box */}
      <RayField />

      {/* 3D canvas */}
      <Canvas
        shadows
        camera={{ position: [0, 1.6, 6.5], fov: 32 }}
        gl={{ antialias: true, alpha: true }}
        style={{ position: 'absolute', inset: 0 }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['#00000000']} />
        <fog attach="fog" args={['#1a0305', 8, 18]} />

        {/* Lights */}
        <ambientLight intensity={0.35} />
        <directionalLight
          position={[4, 6, 5]}
          intensity={1.4}
          color="#fff6d6"
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.0002}
        />
        <pointLight position={[-3, 3, 2]} intensity={1.1} color="#ff6a3a" />
        <pointLight position={[3, 1, -2]} intensity={0.8} color="#ffb860" />
        {/* Light that fires out of the box when it opens */}
        <pointLight
          position={[0, 0.8, 0]}
          intensity={phase !== 'idle' ? 6 : 0}
          color="#fff6d6"
          distance={6}
          decay={2}
        />

        <Suspense fallback={null}>
          <Environment preset="sunset" />
        </Suspense>

        {/* Floor reflection */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.1, 0]} receiveShadow>
          <planeGeometry args={[20, 20]} />
          <MeshReflectorMaterial
            blur={[200, 80]}
            resolution={1024}
            mixBlur={1}
            mixStrength={28}
            depthScale={1.1}
            minDepthThreshold={0.5}
            maxDepthThreshold={1.3}
            color="#2a0608"
            metalness={0.3}
            roughness={0.75}
            mirror={0.5}
          />
        </mesh>

        <ContactShadows
          position={[0, -1.09, 0]}
          opacity={0.75}
          scale={10}
          blur={2.8}
          far={4}
          color="#000000"
        />

        <Float
          enabled={phase === 'idle'}
          speed={1.4}
          rotationIntensity={0.3}
          floatIntensity={0.6}
          floatingRange={[-0.08, 0.08]}
        >
          <GiftBox phase={phase} />
        </Float>

        {/* Sparkle particles rising around the box */}
        <Sparkles
          count={50}
          size={3}
          scale={[6, 4, 6]}
          position={[0, 0.3, 0]}
          speed={0.4}
          color="#f3d68a"
          opacity={0.9}
        />
      </Canvas>

      {/* Title + button overlay */}
      <div
        className="absolute inset-x-0 bottom-[8vh] md:bottom-[10vh] flex flex-col items-center px-6 pointer-events-none"
        style={{
          animation: phase !== 'idle' ? 'giftFadeOut 0.5s ease-out forwards' : undefined,
        }}
      >
        <p
          className="font-script text-cream text-3xl md:text-5xl mb-3 text-center"
          style={{ textShadow: '0 2px 20px rgba(0,0,0,0.6), 0 0 40px rgba(233,196,106,0.4)' }}
        >
          A little something for you
        </p>
        <p className="text-cream/70 text-[10px] md:text-xs tracking-[0.3em] uppercase mb-7 text-center">
          Tap to open your surprise
        </p>

        <button
          onClick={open}
          disabled={phase !== 'idle'}
          className="group relative inline-flex items-center gap-2 px-8 md:px-10 py-3.5 md:py-4 rounded-full text-sm md:text-base font-medium tracking-[0.2em] uppercase text-[#2a1420] overflow-hidden pointer-events-auto"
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

/* ------------- The gift box scene ------------- */

function GiftBox({ phase }) {
  const lidRef = useRef()
  const boxRef = useRef()
  const t0 = useRef(null)

  // Materials — reuse so we don't allocate per frame.
  const cream = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#f8ead0',
        roughness: 0.55,
        metalness: 0.08,
        envMapIntensity: 0.9,
      }),
    [],
  )
  const creamSide = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#eadca9',
        roughness: 0.6,
        metalness: 0.08,
      }),
    [],
  )
  const red = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#c71f2d',
        roughness: 0.35,
        metalness: 0.25,
        envMapIntensity: 1.1,
      }),
    [],
  )
  const redDark = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#8a0e1a',
        roughness: 0.4,
        metalness: 0.2,
      }),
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

    // Idle: subtle Y rotation
    if (phase === 'idle' && boxRef.current) {
      boxRef.current.rotation.y = Math.sin(t * 0.4) * 0.35
    }

    if (phase !== 'idle') {
      if (t0.current === null) t0.current = t
      const dt = t - t0.current

      // Shake first 0.5s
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

      // Lid animation after 0.5s
      if (lidRef.current) {
        const ld = Math.max(0, dt - 0.5)
        // Lift
        lidRef.current.position.y = easeOutCubic(Math.min(ld / 0.4, 1)) * 0.6 + bounce(ld)
        // Then tumble away
        if (ld > 0.4) {
          const td = ld - 0.4
          lidRef.current.position.y += td * 1.8 + td * td * 2.5
          lidRef.current.position.x += td * 0.7
          lidRef.current.position.z += td * 0.4
          lidRef.current.rotation.x = -td * 2.2
          lidRef.current.rotation.z = -td * 1.4
        }
      }

      // Gold glow from inside the box ramps up
      gold.emissiveIntensity = Math.min(1, Math.max(0, (dt - 0.5) * 2))
    }
  })

  return (
    <group ref={boxRef} position={[0, -0.3, 0]} scale={1.15}>
      {/* --- Box body: cube 2 x 1.6 x 2 with the top open --- */}
      {/* Four walls + bottom (no top so we can "look in" when lid pops) */}
      <mesh castShadow receiveShadow material={cream} position={[0, -0.8, 1]}>
        <boxGeometry args={[2, 1.6, 0.04]} />
      </mesh>
      <mesh castShadow receiveShadow material={cream} position={[0, -0.8, -1]}>
        <boxGeometry args={[2, 1.6, 0.04]} />
      </mesh>
      <mesh castShadow receiveShadow material={creamSide} position={[1, -0.8, 0]}>
        <boxGeometry args={[0.04, 1.6, 2]} />
      </mesh>
      <mesh castShadow receiveShadow material={creamSide} position={[-1, -0.8, 0]}>
        <boxGeometry args={[0.04, 1.6, 2]} />
      </mesh>
      <mesh receiveShadow material={creamSide} position={[0, -1.58, 0]}>
        <boxGeometry args={[2, 0.04, 2]} />
      </mesh>

      {/* Inner floor — glowing gold once opened */}
      <mesh material={gold} position={[0, -1.55, 0]}>
        <boxGeometry args={[1.9, 0.02, 1.9]} />
      </mesh>

      {/* --- Ribbons on the body (stay on the box when lid flies off) --- */}
      <Ribbons material={red} side="body" />

      {/* --- Lid group: tray-shaped top with side walls + its ribbons + bow --- */}
      <group ref={lidRef} position={[0, 0.02, 0]}>
        {/* Top panel */}
        <mesh castShadow receiveShadow material={cream} position={[0, 0.08, 0]}>
          <boxGeometry args={[2.16, 0.06, 2.16]} />
        </mesh>
        {/* Lid skirt (lip) — shallow walls on 4 sides */}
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

        {/* Ribbons on the lid (cross on top + wrap down the sides) */}
        <Ribbons material={red} side="lid" />

        {/* Bow on top */}
        <Bow redMat={red} darkMat={redDark} />
      </group>
    </group>
  )
}

/**
 * Four ribbon strips — "body" renders the strips that wrap around the lower box,
 * "lid" renders the cross on the top and the short wrap over the lid skirt.
 */
function Ribbons({ material, side }) {
  if (side === 'body') {
    return (
      <>
        {/* Vertical bands wrapping the box, front + back */}
        <mesh material={material} position={[0, -0.8, 1.025]}>
          <boxGeometry args={[0.32, 1.62, 0.02]} />
        </mesh>
        <mesh material={material} position={[0, -0.8, -1.025]}>
          <boxGeometry args={[0.32, 1.62, 0.02]} />
        </mesh>
        {/* Vertical bands on the two sides */}
        <mesh material={material} position={[1.025, -0.8, 0]}>
          <boxGeometry args={[0.02, 1.62, 0.32]} />
        </mesh>
        <mesh material={material} position={[-1.025, -0.8, 0]}>
          <boxGeometry args={[0.02, 1.62, 0.32]} />
        </mesh>
      </>
    )
  }
  // lid: cross on top + short wrap down the lip
  return (
    <>
      {/* Cross on top */}
      <mesh material={material} position={[0, 0.12, 0]}>
        <boxGeometry args={[0.34, 0.02, 2.2]} />
      </mesh>
      <mesh material={material} position={[0, 0.12, 0]}>
        <boxGeometry args={[2.2, 0.02, 0.34]} />
      </mesh>
      {/* Short wrap on front + back of the lid lip */}
      <mesh material={material} position={[0, -0.03, 1.105]}>
        <boxGeometry args={[0.34, 0.28, 0.02]} />
      </mesh>
      <mesh material={material} position={[0, -0.03, -1.105]}>
        <boxGeometry args={[0.34, 0.28, 0.02]} />
      </mesh>
      {/* Short wrap on left + right of the lid lip */}
      <mesh material={material} position={[1.105, -0.03, 0]}>
        <boxGeometry args={[0.02, 0.28, 0.34]} />
      </mesh>
      <mesh material={material} position={[-1.105, -0.03, 0]}>
        <boxGeometry args={[0.02, 0.28, 0.34]} />
      </mesh>
    </>
  )
}

/**
 * Stylized red bow — two loop tori + a knot + two ribbon tails.
 */
function Bow({ redMat, darkMat }) {
  return (
    <group position={[0, 0.3, 0]} rotation={[0, 0, 0]}>
      {/* Left loop */}
      <mesh material={redMat} position={[-0.36, 0, 0]} rotation={[Math.PI / 2, 0, -0.35]} castShadow>
        <torusGeometry args={[0.28, 0.1, 16, 32]} />
      </mesh>
      {/* Right loop */}
      <mesh material={redMat} position={[0.36, 0, 0]} rotation={[Math.PI / 2, 0, 0.35]} castShadow>
        <torusGeometry args={[0.28, 0.1, 16, 32]} />
      </mesh>
      {/* Knot in the middle */}
      <mesh material={darkMat} position={[0, 0, 0]} castShadow>
        <boxGeometry args={[0.22, 0.26, 0.26]} />
      </mesh>
      {/* Tails — two tapered strips hanging in front */}
      <mesh material={redMat} position={[-0.18, -0.28, 0.14]} rotation={[0.3, 0, -0.18]} castShadow>
        <boxGeometry args={[0.18, 0.5, 0.03]} />
      </mesh>
      <mesh material={redMat} position={[0.18, -0.28, 0.14]} rotation={[0.3, 0, 0.18]} castShadow>
        <boxGeometry args={[0.18, 0.5, 0.03]} />
      </mesh>
    </group>
  )
}

/* ------------- Golden ray field behind the box (DOM, not WebGL) ------------- */

function RayField() {
  const rays = Array.from({ length: 18 })
  return (
    <div
      className="absolute left-1/2 top-[48%] pointer-events-none"
      style={{
        width: 1, height: 1,
        transform: 'translate(-50%, -50%)',
      }}
      aria-hidden
    >
      {/* Soft halo behind the box */}
      <div
        className="absolute rounded-full"
        style={{
          width: 700, height: 700,
          left: -350, top: -350,
          background:
            'radial-gradient(circle, rgba(255,210,120,0.45) 0%, rgba(255,120,60,0.18) 35%, transparent 70%)',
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
            width: 3,
            height: 480,
            transformOrigin: 'top center',
            transform: `translate(-50%, 0) rotate(${(i * 360) / rays.length}deg)`,
            background:
              'linear-gradient(to bottom, rgba(255,230,160,0.9) 0%, rgba(255,160,60,0.4) 40%, transparent 100%)',
            filter: 'blur(2px)',
            opacity: 0.55,
            animation: `giftRayRotate 22s linear infinite, giftRayFlicker 3s ease-in-out ${i * 0.2}s infinite`,
          }}
        />
      ))}
    </div>
  )
}

/* ------------- Tiny easing helpers ------------- */
function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3) }
function bounce(ld) { return ld > 0.3 && ld < 0.5 ? Math.sin((ld - 0.3) * Math.PI * 10) * 0.04 : 0 }
