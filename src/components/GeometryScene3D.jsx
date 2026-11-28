import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Torus } from '@react-three/drei';
import * as THREE from 'three';

function buildRosette() {
  const shape = new THREE.Shape();
  const points = 16;
  for (let index = 0; index < points; index += 1) {
    const angle = (index / points) * Math.PI * 2 - Math.PI / 2;
    const radius = index % 2 === 0 ? 1.28 : 0.72;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (index === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}

function RosetteModel() {
  const group = useRef(null);
  const shape = useMemo(buildRosette, []);

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.z += delta * 0.08;
    group.current.rotation.x += (-0.16 + state.pointer.y * 0.13 - group.current.rotation.x) * 0.025;
    group.current.rotation.y += (state.pointer.x * 0.2 - group.current.rotation.y) * 0.025;
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.55) * 0.055;
  });

  return (
    <group ref={group}>
      <mesh castShadow receiveShadow>
        <extrudeGeometry args={[shape, { depth: 0.18, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.045, bevelThickness: 0.04 }]} />
        <meshStandardMaterial color="#b7955e" metalness={0.72} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0, 0.25]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.34, 0.34, 0.1, 12]} />
        <meshStandardMaterial color="#18392f" metalness={0.3} roughness={0.55} />
      </mesh>
      <Torus args={[1.48, 0.018, 10, 120]} rotation={[0.12, 0.18, 0.2]}>
        <meshStandardMaterial color="#d8c29b" metalness={0.85} roughness={0.24} />
      </Torus>
      <Torus args={[1.62, 0.009, 8, 120]} rotation={[0.52, -0.28, 0.9]}>
        <meshStandardMaterial color="#8e4c3f" metalness={0.65} roughness={0.35} />
      </Torus>
      {Array.from({ length: 8 }, (_, index) => {
        const angle = (index / 8) * Math.PI * 2;
        return (
          <mesh key={index} position={[Math.cos(angle) * 1.45, Math.sin(angle) * 1.45, 0.06]}>
            <sphereGeometry args={[0.045, 12, 12]} />
            <meshStandardMaterial color="#e4d1ac" metalness={0.6} roughness={0.3} />
          </mesh>
        );
      })}
    </group>
  );
}

export default function GeometryScene3D() {
  return (
    <div className="geometry-scene-3d" aria-label="Interactive three-dimensional eight-point geometric medallion. Move the pointer to change its angle.">
      <Canvas camera={{ position: [0, 0, 4.8], fov: 38 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}>
        <ambientLight intensity={1.15} />
        <directionalLight position={[3, 4, 5]} intensity={2.1} color="#fff0d7" />
        <pointLight position={[-3, -2, 2]} intensity={1.2} color="#a65c48" />
        <RosetteModel />
      </Canvas>
    </div>
  );
}
