import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Helper to generate a round glowing circle texture on-the-fly
function createCircleTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');

  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
  gradient.addColorStop(0.3, 'rgba(255, 255, 255, 0.8)');
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

// ─────────────────────────────────────────────
//  PARTICLE FIELD (canvas-based for performance)
// ─────────────────────────────────────────────
function Particles({ count = 150, spread = 15, colors = ['#00D4FF', '#38BDF8', '#7DD3FC'] }) {
  const pointsRef = useRef();
  const velocitiesRef = useRef();
  const circleTexture = useMemo(() => createCircleTexture(), []);

  const [positions, colorArray, sizes] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colorArray = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    const palette = colors.map((c) => new THREE.Color(c));

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      // Random sphere distribution
      const r = spread * Math.cbrt(Math.random());
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = r * Math.cos(phi);

      const c = palette[Math.floor(Math.random() * palette.length)];
      colorArray[i3] = c.r;
      colorArray[i3 + 1] = c.g;
      colorArray[i3 + 2] = c.b;

      sizes[i] = 0.02 + Math.random() * 0.06;
    }

    return [positions, colorArray, sizes];
  }, [count, spread, colors]);

  // Particle velocities for drift
  useMemo(() => {
    const velocities = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
      velocities[i] = (Math.random() - 0.5) * 0.002;
    }
    velocitiesRef.current = velocities;
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current || !velocitiesRef.current) return;
    const positions = pointsRef.current.geometry.attributes.position.array;
    const velocities = velocitiesRef.current;
    const t = state.clock.getElapsedTime();

    // Rotate slowly
    pointsRef.current.rotation.y = t * 0.03;
    pointsRef.current.rotation.x = t * 0.015;

    // Drift particles
    for (let i = 0; i < count * 3; i++) {
      positions[i] += velocities[i];
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colorArray, 3]}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[sizes, 1]}
        />
      </bufferGeometry>
      <pointsMaterial
        map={circleTexture}
        vertexColors
        size={0.06}
        sizeAttenuation
        transparent
        opacity={0.8}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// ─────────────────────────────────────────────
//  WAVE PARTICLES (flowing lines of particles)
// ─────────────────────────────────────────────
function WaveParticles({ count = 80, amplitude = 1, frequency = 2, color = '#00D4FF' }) {
  const pointsRef = useRef();
  const circleTexture = useMemo(() => createCircleTexture(), []);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const x = (i / count) * 20 - 10;
      pos[i3] = x;
      pos[i3 + 1] = 0;
      pos[i3 + 2] = (Math.random() - 0.5) * 6;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const pos = pointsRef.current.geometry.attributes.position.array;
    const t = state.clock.getElapsedTime();

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const x = pos[i3];
      pos[i3 + 1] = Math.sin(x * frequency * 0.3 + t * 0.8) * amplitude;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        map={circleTexture}
        color={color}
        size={0.05}
        sizeAttenuation
        transparent
        opacity={0.5}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// ─────────────────────────────────────────────
//  SCENE LIGHTS
// ─────────────────────────────────────────────
function ParticleLights() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight color="#00D4FF" intensity={1} position={[5, 5, 5]} />
      <pointLight color="#38BDF8" intensity={0.5} position={[-5, -5, -5]} />
    </>
  );
}

// ─────────────────────────────────────────────
//  FULL SCENE
// ─────────────────────────────────────────────
function ParticleScene({ count, density }) {
  return (
    <>
      <ParticleLights />
      <Particles count={count} spread={density === 'high' ? 20 : 12} />
      <WaveParticles count={60} amplitude={0.8} frequency={3} color="#00D4FF" />
      <WaveParticles count={50} amplitude={1.2} frequency={2} color="#38BDF8" />
    </>
  );
}

// ─────────────────────────────────────────────
//  MAIN EXPORT: ParticleField
// ─────────────────────────────────────────────
export default function ParticleField({
  className = '',
  count = 150,
  density = 'normal',
  style = {},
}) {
  return (
    <div
      className={`three-canvas pointer-events-none ${className}`}
      aria-hidden="true"
      style={style}
    >
      <Canvas
        camera={{ position: [0, 0, 10], fov: 75 }}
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
        <ParticleScene count={count} density={density} />
      </Canvas>
    </div>
  );
}
