import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// ─────────────────────────────────────────────
//  STAR FIELD
// ─────────────────────────────────────────────
function Stars({ count = 3000 }) {
  const pointsRef = useRef();

  const [positions, sizes, opacities] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const opacities = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      // Spread in a large sphere shell
      const r = 40 + Math.random() * 60;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = r * Math.cos(phi);

      sizes[i] = 0.02 + Math.random() * 0.08;
      opacities[i] = 0.3 + Math.random() * 0.7;
    }

    return [positions, sizes, opacities];
  }, [count]);

  // Custom shader-like blinking via material opacity animation
  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    // Very slow rotation — parallax-like effect
    pointsRef.current.rotation.y = t * 0.005;
    pointsRef.current.rotation.x = t * 0.002;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[sizes, 1]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#ffffff"
        size={0.05}
        sizeAttenuation
        transparent
        opacity={0.8}
        fog={false}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// ─────────────────────────────────────────────
//  TWINKLING BRIGHT STARS (fewer, more prominent)
// ─────────────────────────────────────────────
function BrightStars({ count = 40 }) {
  const meshRefs = useRef([]);

  const starData = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const r = 35 + Math.random() * 30;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      return {
        position: [
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi),
        ],
        speed: 0.5 + Math.random() * 1.5,
        phase: Math.random() * Math.PI * 2,
        size: 0.05 + Math.random() * 0.12,
        color: Math.random() > 0.7 ? '#38BDF8' : '#ffffff',
      };
    });
  }, [count]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    meshRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const star = starData[i];
      const opacity = 0.4 + Math.sin(t * star.speed + star.phase) * 0.4;
      mesh.material.opacity = Math.max(0.05, opacity);
    });
  });

  return (
    <>
      {starData.map((star, i) => (
        <mesh
          key={i}
          ref={(el) => (meshRefs.current[i] = el)}
          position={star.position}
        >
          <sphereGeometry args={[star.size, 6, 6]} />
          <meshBasicMaterial
            color={star.color}
            transparent
            opacity={0.8}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </>
  );
}

// ─────────────────────────────────────────────
//  DEPTH FOG
// ─────────────────────────────────────────────
function SceneFog() {
  return <fog attach="fog" args={['#050816', 40, 100]} />;
}

// ─────────────────────────────────────────────
//  NEBULA (large glow cloud)
// ─────────────────────────────────────────────
function Nebula() {
  const meshRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.z = t * 0.008;
    const scale = 1 + Math.sin(t * 0.3) * 0.02;
    meshRef.current.scale.setScalar(scale);
    meshRef.current.material.opacity = 0.04 + Math.sin(t * 0.2) * 0.01;
  });

  return (
    <mesh ref={meshRef} position={[-5, 3, -20]}>
      <sphereGeometry args={[15, 16, 16]} />
      <meshBasicMaterial
        color="#00D4FF"
        transparent
        opacity={0.04}
        side={THREE.BackSide}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

// ─────────────────────────────────────────────
//  MAIN EXPORT: BackgroundStars
// ─────────────────────────────────────────────
export default function BackgroundStars({ className = '' }) {
  return (
    <div
      className={`fixed inset-0 pointer-events-none ${className}`}
      style={{ zIndex: 0 }}
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 0], fov: 75 }}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: 'low-power',
          stencil: false,
          depth: false,
        }}
        dpr={[1, 1]}
        style={{ background: 'transparent' }}
      >
        <SceneFog />
        <Stars count={2500} />
        <BrightStars count={35} />
        <Nebula />
      </Canvas>
    </div>
  );
}
