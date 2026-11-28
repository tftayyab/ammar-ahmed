import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Icosahedron, Torus } from '@react-three/drei';

function Ornament() {
  const group = useRef(null);
  const inner = useRef(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.12;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.09 + state.pointer.y * 0.08;
    group.current.position.x += (state.pointer.x * 0.12 - group.current.position.x) * 0.025;
    if (inner.current) inner.current.rotation.z -= delta * 0.09;
  });

  return (
    <group ref={group}>
      <Torus args={[1.2, 0.012, 12, 120]} rotation={[Math.PI / 3, 0.2, 0]}>
        <meshStandardMaterial color="#b4935e" metalness={0.8} roughness={0.35} />
      </Torus>
      <Torus args={[0.94, 0.018, 12, 120]} rotation={[Math.PI / 2.6, -0.5, 0.2]}>
        <meshStandardMaterial color="#8f3e32" metalness={0.55} roughness={0.4} />
      </Torus>
      <group ref={inner}>
        <Torus args={[0.64, 0.008, 10, 96]} rotation={[0.4, 0.65, 0.7]}>
          <meshStandardMaterial color="#c7ae83" metalness={0.65} roughness={0.38} />
        </Torus>
        <Icosahedron args={[0.28, 1]} rotation={[0.18, 0.1, 0.3]}>
          <meshStandardMaterial color="#b18a52" metalness={0.72} roughness={0.23} wireframe />
        </Icosahedron>
      </group>
    </group>
  );
}

export default function Scene3D() {
  return (
    <div className="scene-3d" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 4.8], fov: 42 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}>
        <ambientLight intensity={1.3} />
        <directionalLight position={[3, 4, 5]} intensity={2.3} color="#fff1d9" />
        <pointLight position={[-3, -2, 2]} intensity={1.1} color="#9d5144" />
        <Ornament />
      </Canvas>
    </div>
  );
}
