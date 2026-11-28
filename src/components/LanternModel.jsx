import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function HorizontalRing({ radius, tube = 0.024, y, material }) {
  return (
    <mesh position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} material={material}>
      <torusGeometry args={[radius, tube, 10, 64]} />
    </mesh>
  );
}

function LanternFrame({ sectionRef, isMobile }) {
  const lantern = useRef(null);
  const innerLight = useRef(null);
  const materials = useMemo(() => ({
    gold: new THREE.MeshStandardMaterial({ color: '#c7a36a', metalness: 0.78, roughness: 0.3 }),
    goldBright: new THREE.MeshStandardMaterial({ color: '#ead1a0', metalness: 0.68, roughness: 0.3 }),
    darkGold: new THREE.MeshStandardMaterial({ color: '#765332', metalness: 0.65, roughness: 0.38 }),
    glass: new THREE.MeshStandardMaterial({ color: '#21483c', metalness: 0.12, roughness: 0.28, transparent: true, opacity: 0.5, side: THREE.DoubleSide }),
    innerGlass: new THREE.MeshStandardMaterial({ color: '#8b6942', metalness: 0.04, roughness: 0.25, transparent: true, opacity: 0.2, side: THREE.DoubleSide, emissive: '#a85b2d', emissiveIntensity: 0.16 }),
    flame: new THREE.MeshStandardMaterial({ color: '#a56b3b', emissive: '#ff8a35', emissiveIntensity: 0.4, roughness: 0.35 }),
    flameTip: new THREE.MeshStandardMaterial({ color: '#b98b58', emissive: '#ff9a42', emissiveIntensity: 0.3, roughness: 0.35 }),
  }), []);
  const { gold, goldBright, darkGold, glass, innerGlass, flame, flameTip } = materials;

  useFrame((state, delta) => {
    if (!lantern.current) return;

    // Read the scroll-driven value only. Layout measurements are handled in a
    // passive scroll listener so the WebGL frame loop never forces page reflow.
    const authoredProgress = sectionRef?.current?.style.getPropertyValue('--lantern-light-progress');
    const sectionProgress = THREE.MathUtils.clamp(Number.parseFloat(authoredProgress) || 0, 0, 1);
    const lightLevel = THREE.MathUtils.smoothstep(sectionProgress, 0.2, 0.72);
    const flicker = 1 + Math.sin(state.clock.elapsedTime * 4.2) * 0.045;

    flame.emissiveIntensity = (0.28 + lightLevel * 2.5) * flicker;
    flameTip.emissiveIntensity = (0.2 + lightLevel * 1.75) * flicker;
    innerGlass.emissiveIntensity = 0.12 + lightLevel * 0.72;
    innerGlass.opacity = 0.12 + lightLevel * 0.26;
    if (innerLight.current) innerLight.current.intensity = 0.2 + lightLevel * 7.5;

    const targetY = state.clock.elapsedTime * 0.035 + sectionProgress * Math.PI * 0.55;
    const targetX = -0.08 + state.pointer.y * 0.1;
    const targetZ = state.pointer.x * 0.045;
    const easing = Math.min(1, delta * 2.1);
    lantern.current.rotation.y += (targetY - lantern.current.rotation.y) * easing;
    lantern.current.rotation.x += (targetX - lantern.current.rotation.x) * easing;
    lantern.current.rotation.z += (targetZ - lantern.current.rotation.z) * easing;
    lantern.current.position.y = (isMobile ? -0.12 : 0) + Math.sin(state.clock.elapsedTime * 0.72) * 0.035;
  });

  const spokes = Array.from({ length: 8 }, (_, index) => (index / 8) * Math.PI * 2);
  const chainLinks = Array.from({ length: 8 }, (_, index) => index);

  return (
    <group ref={lantern} position={[0, -0.05, 0]} scale={isMobile ? 0.91 : 1}>
      {/* Hanging chain and crown */}
      <mesh position={[0, 2.16, 0]} material={goldBright}><torusGeometry args={[0.15, 0.025, 10, 48]} /></mesh>
      {chainLinks.map((link) => (
        <mesh key={link} position={[0, 1.72 + link * 0.055, 0]} rotation={[link % 2 ? Math.PI / 2 : 0, 0, link % 2 ? 0 : Math.PI / 2]} material={darkGold}>
          <torusGeometry args={[0.052, 0.012, 7, 20]} />
        </mesh>
      ))}
      <mesh position={[0, 1.57, 0]} material={goldBright}><sphereGeometry args={[0.095, 20, 14]} /></mesh>
      <mesh position={[0, 1.43, 0]} material={gold}><cylinderGeometry args={[0.17, 0.24, 0.16, 8]} /></mesh>
      <mesh position={[0, 1.23, 0]} material={goldBright}><cylinderGeometry args={[0.18, 0.68, 0.38, 8, 1]} /></mesh>
      <mesh position={[0, 1.49, 0]} material={gold}><coneGeometry args={[0.2, 0.32, 8]} /></mesh>
      <HorizontalRing radius={0.69} y={1.04} material={goldBright} />

      {/* Eight glass panes and brass uprights */}
      {spokes.map((angle, index) => (
        <group key={index} rotation={[0, angle, 0]}>
          <mesh position={[0, 0.02, 0.625]} material={glass}>
            <boxGeometry args={[0.46, 1.42, 0.018]} />
          </mesh>
          <mesh position={[0, 0.02, 0.643]} material={innerGlass}>
            <boxGeometry args={[0.27, 1.12, 0.008]} />
          </mesh>
          <mesh position={[0.31, 0, 0.625]} material={gold}><cylinderGeometry args={[0.022, 0.022, 1.6, 10]} /></mesh>
          <mesh position={[-0.31, 0, 0.625]} material={gold}><cylinderGeometry args={[0.022, 0.022, 1.6, 10]} /></mesh>
          <mesh position={[0, 0.4, 0.657]} material={goldBright} rotation={[0, 0, Math.PI / 4]}><boxGeometry args={[0.11, 0.11, 0.025]} /></mesh>
          <mesh position={[0, -0.4, 0.657]} material={goldBright} rotation={[0, 0, Math.PI / 4]}><boxGeometry args={[0.11, 0.11, 0.025]} /></mesh>
          <mesh position={[0, 0, 0.657]} material={darkGold}><torusGeometry args={[0.16, 0.009, 6, 40]} /></mesh>
        </group>
      ))}
      <HorizontalRing radius={0.68} y={0.78} material={goldBright} />
      <HorizontalRing radius={0.68} y={-0.74} material={goldBright} />
      <HorizontalRing radius={0.72} y={0.66} tube={0.012} material={darkGold} />
      <HorizontalRing radius={0.72} y={-0.62} tube={0.012} material={darkGold} />

      {/* Warm, protected light at the centre */}
      <mesh position={[0, 0.02, 0]} material={innerGlass}><cylinderGeometry args={[0.35, 0.35, 1.22, 8, 1, true]} /></mesh>
      <mesh position={[0, 0.04, 0]} material={flame}><sphereGeometry args={[0.12, 20, 20]} /></mesh>
      <mesh position={[0, 0.19, 0]} material={flameTip}><coneGeometry args={[0.09, 0.32, 8]} /></mesh>
      <pointLight ref={innerLight} position={[0, 0.08, 0]} color="#ffad58" intensity={0.2} distance={3.8} decay={2} />

      {/* Lower collar and finial */}
      <mesh position={[0, -0.97, 0]} material={goldBright}><cylinderGeometry args={[0.69, 0.18, 0.38, 8]} /></mesh>
      <HorizontalRing radius={0.67} y={-0.79} material={gold} />
      <mesh position={[0, -1.22, 0]} material={gold}><coneGeometry args={[0.22, 0.38, 8]} /></mesh>
      <mesh position={[0, -1.45, 0]} material={goldBright}><sphereGeometry args={[0.07, 20, 14]} /></mesh>
      <mesh position={[0, -1.56, 0]} material={gold}><coneGeometry args={[0.06, 0.2, 8]} /></mesh>

      {/* Cut-glass corner studs and tassel */}
      {spokes.map((angle, index) => (
        <group key={`stud-${index}`} position={[Math.sin(angle) * 0.68, 0.91, Math.cos(angle) * 0.68]}>
          <mesh material={goldBright}><octahedronGeometry args={[0.055, 0]} /></mesh>
        </group>
      ))}
      <mesh position={[0, -1.73, 0]} material={darkGold}><cylinderGeometry args={[0.012, 0.006, 0.18, 8]} /></mesh>
      <mesh position={[0, -1.86, 0]} material={goldBright}><sphereGeometry args={[0.045, 14, 12]} /></mesh>
    </group>
  );
}

function Scene({ sectionRef, isMobile }) {
  return (
    <>
      <ambientLight intensity={0.65} color="#d6c5a5" />
      <directionalLight position={[4, 5, 4]} intensity={1.8} color="#fff0d4" />
      <pointLight position={[-3, 1, 2]} intensity={1.8} color="#d9a968" />
      <LanternFrame sectionRef={sectionRef} isMobile={isMobile} />
      {!isMobile && <Sparkles count={14} scale={[3.4, 3.8, 3.4]} size={1.15} speed={0.15} opacity={0.38} color="#e6c58d" />}
    </>
  );
}


export default function LanternModel({ sectionRef, isMobile, onReady }) {
  return (
    <Canvas
      camera={{ position: isMobile ? [0, 0.12, 7.75] : [0, 0.12, 7.1], fov: isMobile ? 42 : 37 }}
      dpr={isMobile ? 1 : [1, 1.25]}
      shadows={false}
      fallback={null}
      gl={{ alpha: true, antialias: !isMobile, powerPreference: 'low-power', stencil: false, preserveDrawingBuffer: false }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        onReady?.();
      }}
    >
      <Scene sectionRef={sectionRef} isMobile={isMobile} />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        enableDamping
        dampingFactor={0.075}
        minPolarAngle={Math.PI * 0.29}
        maxPolarAngle={Math.PI * 0.71}
        autoRotate={false}
        rotateSpeed={0.58}
      />
    </Canvas>
  );
}
