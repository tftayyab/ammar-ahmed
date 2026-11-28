import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { Move, RotateCw, Sparkles as SparklesIcon } from 'lucide-react';

function HorizontalRing({ radius, tube = 0.024, y, material }) {
  return <mesh position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} material={material} castShadow>
    <torusGeometry args={[radius, tube, 12, 96]}/>
  </mesh>;
}

function LanternFrame({ sectionRef, isMobile }) {
  const lantern = useRef(null);
  const innerLight = useRef(null);
  const materials = useMemo(() => ({
    gold: new THREE.MeshStandardMaterial({ color: '#c7a36a', metalness: 0.86, roughness: 0.24 }),
    goldBright: new THREE.MeshStandardMaterial({ color: '#ead1a0', metalness: 0.78, roughness: 0.23 }),
    darkGold: new THREE.MeshStandardMaterial({ color: '#765332', metalness: 0.76, roughness: 0.32 }),
    glass: new THREE.MeshPhysicalMaterial({ color: '#21483c', metalness: 0.18, roughness: 0.2, transparent: true, opacity: 0.58, side: THREE.DoubleSide, clearcoat: 0.9, clearcoatRoughness: 0.12 }),
    innerGlass: new THREE.MeshPhysicalMaterial({ color: '#8b6942', metalness: 0.08, roughness: 0.15, transparent: true, opacity: 0.2, side: THREE.DoubleSide, emissive: '#a85b2d', emissiveIntensity: 0.32 }),
    flame: new THREE.MeshStandardMaterial({ color: '#a56b3b', emissive: '#ff8a35', emissiveIntensity: 0.02, roughness: 0.28 }),
    flameTip: new THREE.MeshStandardMaterial({ color: '#b98b58', emissive: '#ff9a42', emissiveIntensity: 0.02, roughness: 0.28 }),
  }), []);
  const { gold, goldBright, darkGold, glass, innerGlass, flame, flameTip } = materials;

  useFrame((state, delta) => {
    if (!lantern.current) return;
    const bounds = sectionRef?.current?.getBoundingClientRect();
    const fallbackProgress = bounds ? THREE.MathUtils.clamp((window.innerHeight - bounds.top) / (bounds.height + window.innerHeight), 0, 1) : 0;
    const authoredProgress = sectionRef?.current?.style.getPropertyValue('--lantern-light-progress');
    const sectionProgress = authoredProgress !== undefined && authoredProgress !== '' ? THREE.MathUtils.clamp(Number.parseFloat(authoredProgress) || 0, 0, 1) : fallbackProgress;
    const lightLevel = THREE.MathUtils.smoothstep(sectionProgress, 0.26, 0.68);
    flame.emissiveIntensity = 0.02 + lightLevel * 4.25;
    flameTip.emissiveIntensity = 0.02 + lightLevel * 2.8;
    innerGlass.emissiveIntensity = 0.02 + lightLevel * 1.35;
    innerGlass.opacity = 0.08 + lightLevel * 0.42;
    if (innerLight.current) innerLight.current.intensity = 0.05 + lightLevel * 22;
    const targetY = state.clock.elapsedTime * 0.035 + sectionProgress * Math.PI * 0.8;
    const targetX = -0.08 + state.pointer.y * 0.12;
    const targetZ = state.pointer.x * 0.055;
    lantern.current.rotation.y += (targetY - lantern.current.rotation.y) * Math.min(1, delta * 1.6);
    lantern.current.rotation.x += (targetX - lantern.current.rotation.x) * Math.min(1, delta * 1.7);
    lantern.current.rotation.z += (targetZ - lantern.current.rotation.z) * Math.min(1, delta * 1.4);
    const mobileDrop = isMobile ? -0.9 * sectionProgress : 0;
    lantern.current.position.y = mobileDrop + Math.sin(state.clock.elapsedTime * 0.72) * 0.045;
  });

  const spokes = Array.from({ length: 8 }, (_, index) => (index / 8) * Math.PI * 2);
  const chainLinks = Array.from({ length: 8 }, (_, index) => index);

  return <group ref={lantern} position={[0, -0.05, 0]}>
    {/* Hanging chain and crown */}
    <mesh position={[0, 2.16, 0]} material={goldBright} castShadow><torusGeometry args={[0.15, 0.025, 12, 64]}/></mesh>
    {chainLinks.map((link) => <mesh key={link} position={[0, 1.72 + link * 0.055, 0]} rotation={[link % 2 ? Math.PI / 2 : 0, 0, link % 2 ? 0 : Math.PI / 2]} material={darkGold}>
      <torusGeometry args={[0.052, 0.012, 8, 24]}/>
    </mesh>)}
    <mesh position={[0, 1.57, 0]} material={goldBright} castShadow><sphereGeometry args={[0.095, 24, 16]}/></mesh>
    <mesh position={[0, 1.43, 0]} material={gold} castShadow><cylinderGeometry args={[0.17, 0.24, 0.16, 8]}/></mesh>
    <mesh position={[0, 1.23, 0]} material={goldBright} castShadow><cylinderGeometry args={[0.18, 0.68, 0.38, 8, 1]}/></mesh>
    <mesh position={[0, 1.49, 0]} material={gold} castShadow><coneGeometry args={[0.2, 0.32, 8]}/></mesh>
    <HorizontalRing radius={0.69} y={1.04} material={goldBright}/>

    {/* Eight glass panes and their brass uprights */}
    {spokes.map((angle, index) => <group key={index} rotation={[0, angle, 0]}>
      <mesh position={[0, 0.02, 0.625]} material={glass} castShadow receiveShadow>
        <boxGeometry args={[0.46, 1.42, 0.018]}/>
      </mesh>
      <mesh position={[0, 0.02, 0.643]} material={innerGlass}>
        <boxGeometry args={[0.27, 1.12, 0.008]}/>
      </mesh>
      <mesh position={[0.31, 0, 0.625]} material={gold} castShadow><cylinderGeometry args={[0.022, 0.022, 1.6, 12]}/></mesh>
      <mesh position={[-0.31, 0, 0.625]} material={gold} castShadow><cylinderGeometry args={[0.022, 0.022, 1.6, 12]}/></mesh>
      <mesh position={[0, 0.4, 0.657]} material={goldBright} rotation={[0, 0, Math.PI / 4]}><boxGeometry args={[0.11, 0.11, 0.025]}/></mesh>
      <mesh position={[0, -0.4, 0.657]} material={goldBright} rotation={[0, 0, Math.PI / 4]}><boxGeometry args={[0.11, 0.11, 0.025]}/></mesh>
      <mesh position={[0, 0, 0.657]} material={darkGold}><torusGeometry args={[0.16, 0.009, 6, 48]}/></mesh>
    </group>)}
    <HorizontalRing radius={0.68} y={0.78} material={goldBright}/>
    <HorizontalRing radius={0.68} y={-0.74} material={goldBright}/>
    <HorizontalRing radius={0.72} y={0.66} tube={0.012} material={darkGold}/>
    <HorizontalRing radius={0.72} y={-0.62} tube={0.012} material={darkGold}/>

    {/* Warm, protected light at the centre */}
    <mesh position={[0, 0.02, 0]} material={innerGlass}><cylinderGeometry args={[0.35, 0.35, 1.22, 8, 1, true]}/></mesh>
    <mesh position={[0, 0.04, 0]} material={flame}>
      <sphereGeometry args={[0.12, 32, 32]}/>
    </mesh>
    <mesh position={[0, 0.19, 0]} material={flameTip}>
      <coneGeometry args={[0.09, 0.32, 8]}/>
    </mesh>
    <pointLight ref={innerLight} position={[0, 0.08, 0]} color="#ffad58" intensity={0.05} distance={4.8} decay={2}/>

    {/* Lower collar and finial */}
    <mesh position={[0, -0.97, 0]} material={goldBright} castShadow><cylinderGeometry args={[0.69, 0.18, 0.38, 8]}/></mesh>
    <HorizontalRing radius={0.67} y={-0.79} material={gold}/>
    <mesh position={[0, -1.22, 0]} material={gold} castShadow><coneGeometry args={[0.22, 0.38, 8]}/></mesh>
    <mesh position={[0, -1.45, 0]} material={goldBright}><sphereGeometry args={[0.07, 24, 18]}/></mesh>
    <mesh position={[0, -1.56, 0]} material={gold}><coneGeometry args={[0.06, 0.2, 8]}/></mesh>

    {/* Tiny corner studs, cut-glass details, and hanging tassel */}
    {spokes.map((angle, index) => <group key={`stud-${index}`} position={[Math.sin(angle) * 0.68, 0.91, Math.cos(angle) * 0.68]}>
      <mesh material={goldBright}><octahedronGeometry args={[0.055, 0]}/></mesh>
    </group>)}
    <mesh position={[0, -1.73, 0]} material={darkGold}><cylinderGeometry args={[0.012, 0.006, 0.18, 8]}/></mesh>
    <mesh position={[0, -1.86, 0]} material={goldBright}><sphereGeometry args={[0.045, 16, 16]}/></mesh>
  </group>;
}

function Scene({ sectionRef, isMobile }) {
  return <>
    <ambientLight intensity={0.34} color="#d6c5a5"/>
    <directionalLight position={[4, 5, 4]} intensity={1.45} color="#fff0d4" castShadow shadow-mapSize={[1024, 1024]}/>
    <spotLight position={[-4, 3, 2]} angle={0.38} penumbra={0.8} intensity={8} color="#d9a968"/>
    <pointLight position={[2, -1, -3]} intensity={3} color="#547e69"/>
    <Environment resolution={128}>
      <Lightformer position={[0, 5, 4]} scale={[7, 4, 1]} color="#ffe2b5" intensity={3.2}/>
      <Lightformer position={[-4, 1, 1]} scale={[5, 4, 1]} color="#6a9878" intensity={1.8}/>
      <Lightformer position={[4, 0, -3]} scale={[4, 5, 1]} color="#d49a5d" intensity={2.4}/>
    </Environment>
    <LanternFrame sectionRef={sectionRef} isMobile={isMobile}/>
    <Sparkles count={34} scale={[3.7, 4.2, 3.7]} size={1.5} speed={0.2} opacity={0.48} color="#e6c58d"/>
    <ContactShadows position={[0, -2.22, 0]} opacity={0.38} scale={4.5} blur={2.8} far={4.5} color="#080c0a"/>
  </>;
}

export default function LanternExperience() {
  const sectionRef = useRef(null);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 900px)').matches);
  useEffect(() => {
    const media = window.matchMedia('(max-width: 900px)');
    const update = () => setIsMobile(media.matches);
    update();
    if (media.addEventListener) media.addEventListener('change', update);
    else media.addListener(update);
    return () => {
      if (media.removeEventListener) media.removeEventListener('change', update);
      else media.removeListener(update);
    };
  }, []);
  return <section className="lantern-section" id="lantern" ref={sectionRef}>
    <div className="lantern-section-pattern" aria-hidden="true"/>
    <div className="lantern-copy" data-scroll-controlled>
      <span className="micro-label">05 / A SYMBOL OF THE ARCHIVE</span>
      <h2>Keep a light<br/><em>within reach.</em></h2>
      <p>A lantern is a quiet metaphor for a good archive: it does not tell you where to go, it simply makes the next few steps easier to see. This object is built in real-time 3D — brass framing, coloured glass, a warm inner light, and a gentle response to movement.</p>
      <div className="lantern-actions">
        <span><RotateCw size={15}/> DRAG TO TURN</span><span><Move size={15}/> SCROLL TO SHIFT</span>
      </div>
      <div className="lantern-specs"><div><strong>08</strong><small>GLASS PANELS</small></div><div><strong>01</strong><small>WARM LIGHT SOURCE</small></div><div><strong>360°</strong><small>INTERACTIVE VIEW</small></div></div>
    </div>
    <div className="lantern-stage" data-lantern-stage data-reveal>
      <div className="lantern-canvas-wrap">
        <svg className="lantern-fallback-art" viewBox="0 0 460 580" aria-hidden="true">
          <g fill="none" stroke="#d5b580" strokeWidth="3" opacity=".76">
            <path d="M230 35V100 M205 100Q230 82 255 100L300 155L285 205H175L160 155Z"/>
            <path d="M175 205H285V395H175Z M160 215H300 M160 385H300"/>
            <path d="M175 395L155 445L230 490L305 445L285 395"/>
            <path d="M190 205V395 M270 205V395 M230 205V395" opacity=".65"/>
            <path d="M205 490L230 520L255 490 M230 520V545"/>
          </g>
          <path d="M230 250Q194 315 230 355Q266 315 230 250Z" fill="#e5a55f" opacity=".45"/>
        </svg>
        <Canvas camera={{ position: isMobile ? [0, 0.12, 8.1] : [0, 0.12, 7.1], fov: isMobile ? 39 : 37 }} dpr={[1, 1.4]} shadows gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}>
          <Scene sectionRef={sectionRef} isMobile={isMobile}/>
          <OrbitControls enablePan={false} enableZoom={false} enableDamping dampingFactor={0.08} minPolarAngle={Math.PI * 0.29} maxPolarAngle={Math.PI * 0.71} autoRotate autoRotateSpeed={0.18} rotateSpeed={0.62}/>
        </Canvas>
      </div>
      <div className="lantern-stage-top"><span>OBJECT STUDY / 01</span><span><SparklesIcon size={12}/> HAND-FORMED LIGHT</span></div>
      <div className="lantern-stage-bottom"><span>BRASS / GLASS / GLOW</span><span>INTERACTIVE 3D MODEL</span></div>
    </div>
  </section>;
}
