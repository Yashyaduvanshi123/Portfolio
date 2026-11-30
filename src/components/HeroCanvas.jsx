import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function CinematicCore({ scrollProgressRef }) {
  const groupRef = useRef(null);
  const ringOuterRef = useRef(null);
  const ringInnerRef = useRef(null);

  const satellites = useMemo(
    () => [
      { pos: [2.15, 0.5, 0.3], color: '#a78bfa', size: 0.14 },
      { pos: [-2.0, -0.7, 0.5], color: '#93c5fd', size: 0.16 },
      { pos: [0.55, 2.0, -0.4], color: '#e4e4e7', size: 0.1 },
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const p = scrollProgressRef?.current ?? 0;

    // Camera slowly zooms in as the user scrolls through Scene 01
    const targetCamZ = THREE.MathUtils.lerp(6.2, 3.8, p);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetCamZ, 0.08);

    if (groupRef.current) {
      const mouseX = state.pointer.y * 0.22;
      const mouseY = state.pointer.x * 0.32;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        mouseX + p * 0.75,
        0.06
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mouseY + t * 0.12 + p * 1.4,
        0.06
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        -p * 0.45,
        0.06
      );
    }

    if (ringOuterRef.current) ringOuterRef.current.rotation.z += delta * 0.18;
    if (ringInnerRef.current) ringInnerRef.current.rotation.z -= delta * 0.24;
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.8} rotationIntensity={0.35} floatIntensity={0.5}>
        <mesh>
          <icosahedronGeometry args={[1.22, 4]} />
          <MeshDistortMaterial
            color="#4c1d95"
            emissive="#2e1065"
            emissiveIntensity={0.85}
            roughness={0.2}
            metalness={0.88}
            distort={0.24}
            speed={1.8}
          />
        </mesh>

        <mesh scale={1.36}>
          <icosahedronGeometry args={[1.22, 1]} />
          <meshBasicMaterial color="#93c5fd" wireframe transparent opacity={0.22} />
        </mesh>
      </Float>

      <mesh ref={ringOuterRef} rotation={[Math.PI / 2.3, 0.3, 0]}>
        <torusGeometry args={[2.15, 0.011, 16, 120]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.45} />
      </mesh>

      <mesh ref={ringInnerRef} rotation={[-Math.PI / 3.1, -0.4, 0.2]}>
        <torusGeometry args={[1.78, 0.01, 16, 100]} />
        <meshBasicMaterial color="#93c5fd" transparent opacity={0.4} />
      </mesh>

      {satellites.map((sat, i) => (
        <Float key={i} speed={1.5 + i * 0.3} rotationIntensity={1} floatIntensity={0.7}>
          <mesh position={sat.pos}>
            <octahedronGeometry args={[sat.size, 0]} />
            <meshStandardMaterial
              color={sat.color}
              emissive={sat.color}
              emissiveIntensity={0.9}
              metalness={0.75}
              roughness={0.25}
            />
          </mesh>
        </Float>
      ))}

      <Sparkles count={55} scale={5.8} size={1.8} speed={0.28} opacity={0.55} color="#c4b5fd" />
    </group>
  );
}

export default function HeroCanvas({ scrollProgressRef }) {
  return (
    <div className="relative h-[380px] w-full sm:h-[480px] lg:h-[580px]" aria-hidden="true">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-72 w-72 rounded-full bg-violet-700/15 blur-[110px]" />
      </div>

      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6.2], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.55} />
        <pointLight position={[5, 5, 5]} intensity={2} color="#93c5fd" />
        <pointLight position={[-5, -4, 3]} intensity={1.8} color="#8b5cf6" />
        <CinematicCore scrollProgressRef={scrollProgressRef} />
      </Canvas>
    </div>
  );
}
