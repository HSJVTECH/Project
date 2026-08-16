import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

// ─────────────────────────────────────────────
//  SINGLE FLOATING ATOM
// ─────────────────────────────────────────────
function FloatingAtom({ position, scale = 1, color = '#00D4FF', speed = 1, delay = 0 }) {
  const meshRef = useRef();
  const orbitRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime() * speed + delay;

    // Rotate atom
    meshRef.current.rotation.x = t * 0.4;
    meshRef.current.rotation.y = t * 0.5;

    // Orbit position
    if (orbitRef.current) {
      orbitRef.current.position.x = position[0] + Math.cos(t * 0.3) * 0.3;
      orbitRef.current.position.y = position[1] + Math.sin(t * 0.2) * 0.2;
      orbitRef.current.position.z = position[2] + Math.cos(t * 0.25) * 0.25;
    }
  });

  return (
    <group ref={orbitRef} position={position}>
      <Float speed={speed * 0.5} floatIntensity={0.5} rotationIntensity={0.2}>
        {/* Core sphere */}
        <mesh ref={meshRef} scale={scale}>
          <icosahedronGeometry args={[0.25, 1]} />
          <MeshDistortMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.4}
            roughness={0.2}
            metalness={0.6}
            distort={0.2}
            speed={1.5}
          />
        </mesh>

        {/* Outer glow */}
        <mesh scale={scale * 1.3}>
          <sphereGeometry args={[0.25, 16, 16]} />
          <meshBasicMaterial color={color} transparent opacity={0.06} />
        </mesh>

        {/* Mini orbit ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]} scale={scale}>
          <torusGeometry args={[0.4, 0.01, 6, 32]} />
          <meshBasicMaterial color={color} transparent opacity={0.3} />
        </mesh>
      </Float>
    </group>
  );
}

// ─────────────────────────────────────────────
//  CHEMICAL FORMULA SHAPE (H2O-style layout)
// ─────────────────────────────────────────────
function ChemicalFormation() {
  const groupRef = useRef();

  const atoms = useMemo(() => [
    { position: [0, 0, 0], color: '#00D4FF', scale: 1.4, speed: 0.8 },
    { position: [1.5, 0.8, 0.3], color: '#38BDF8', scale: 0.9, speed: 1.1, delay: 1 },
    { position: [-1.5, 0.8, -0.3], color: '#38BDF8', scale: 0.9, speed: 1.0, delay: 2 },
    { position: [0.6, -1.6, 0.5], color: '#7DD3FC', scale: 0.7, speed: 1.3, delay: 0.5 },
    { position: [-0.6, -1.5, -0.5], color: '#7DD3FC', scale: 0.7, speed: 0.9, delay: 1.5 },
    { position: [2.5, -0.5, 0.8], color: '#00D4FF', scale: 0.6, speed: 1.2, delay: 3 },
    { position: [-2.5, -0.5, -0.8], color: '#38BDF8', scale: 0.6, speed: 1.4, delay: 2.5 },
  ], []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.08;
  });

  return (
    <group ref={groupRef}>
      {atoms.map((atom, i) => (
        <FloatingAtom key={i} {...atom} />
      ))}
    </group>
  );
}

// ─────────────────────────────────────────────
//  BACKGROUND ENERGY LINES
// ─────────────────────────────────────────────
function EnergyLines({ count = 12 }) {
  const linesRef = useRef([]);

  const lines = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2;
      const radius = 4 + Math.random() * 2;
      return {
        start: [
          Math.cos(angle) * radius,
          (Math.random() - 0.5) * 4,
          Math.sin(angle) * radius,
        ],
        end: [
          Math.cos(angle + 0.3) * (radius * 0.3),
          (Math.random() - 0.5) * 2,
          Math.sin(angle + 0.3) * (radius * 0.3),
        ],
        color: i % 2 === 0 ? '#00D4FF' : '#38BDF8',
        speed: 0.5 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
      };
    });
  }, [count]);

  useFrame((state) => {
    linesRef.current.forEach((line, i) => {
      if (!line) return;
      const t = state.clock.getElapsedTime();
      const opacity = 0.1 + Math.sin(t * lines[i].speed + lines[i].phase) * 0.08;
      if (line.material) {
        line.material.opacity = Math.max(0, opacity);
      }
    });
  });

  return (
    <>
      {lines.map((line, i) => {
        const startVec = new THREE.Vector3(...line.start);
        const endVec = new THREE.Vector3(...line.end);
        const dir = new THREE.Vector3().subVectors(endVec, startVec);
        const len = dir.length();
        const mid = new THREE.Vector3().addVectors(startVec, endVec).multiplyScalar(0.5);
        const quat = new THREE.Quaternion().setFromUnitVectors(
          new THREE.Vector3(0, 1, 0),
          dir.normalize()
        );
        const euler = new THREE.Euler().setFromQuaternion(quat);

        return (
          <mesh
            key={i}
            ref={(el) => (linesRef.current[i] = el)}
            position={[mid.x, mid.y, mid.z]}
            rotation={[euler.x, euler.y, euler.z]}
          >
            <cylinderGeometry args={[0.005, 0.005, len, 4]} />
            <meshBasicMaterial
              color={line.color}
              transparent
              opacity={0.1}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        );
      })}
    </>
  );
}

// ─────────────────────────────────────────────
//  SCENE
// ─────────────────────────────────────────────
function FloatingAtomsScene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight color="#00D4FF" intensity={2} position={[3, 3, 3]} distance={12} />
      <pointLight color="#38BDF8" intensity={1} position={[-3, -3, -3]} distance={10} />
      <ChemicalFormation />
      <EnergyLines count={10} />
    </>
  );
}

// ─────────────────────────────────────────────
//  MAIN EXPORT: FloatingAtoms
// ─────────────────────────────────────────────
export default function FloatingAtoms({ className = '', height = '400px' }) {
  return (
    <div
      className={`w-full pointer-events-none ${className}`}
      style={{ height }}
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 8], fov: 65 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          stencil: false,
        }}
        dpr={[1, 1.5]}
        style={{ background: 'transparent' }}
      >
        <FloatingAtomsScene />
      </Canvas>
    </div>
  );
}
