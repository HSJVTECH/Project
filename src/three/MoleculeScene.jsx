import React, { useRef, useMemo, Suspense, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Float, Trail } from '@react-three/drei';
import * as THREE from 'three';
import useMousePosition from '../hooks/useMousePosition';

// ─────────────────────────────────────────────
//  ATOM (single sphere node)
// ─────────────────────────────────────────────
function Atom({ position, color = '#00D4FF', size = 0.15, emissiveIntensity = 0.8 }) {
  const meshRef = useRef();
  const glowRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    // Subtle pulsing
    const scale = 1 + Math.sin(t * 2 + position[0]) * 0.08;
    meshRef.current.scale.setScalar(scale);
    if (glowRef.current) {
      glowRef.current.scale.setScalar(scale * 1.4);
      glowRef.current.material.opacity = 0.15 + Math.sin(t * 2 + position[0]) * 0.05;
    }
  });

  return (
    <group position={position}>
      {/* Outer glow sphere */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[size * 1.5, 16, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.15} />
      </mesh>

      {/* Main atom */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[size, 32, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={emissiveIntensity}
          roughness={0.1}
          metalness={0.3}
        />
      </mesh>
    </group>
  );
}

// ─────────────────────────────────────────────
//  BOND (cylinder between two points)
// ─────────────────────────────────────────────
function Bond({ start, end, color = '#00D4FF', opacity = 0.6 }) {
  const cylinderRef = useRef();

  const { position, rotation, length } = useMemo(() => {
    const startVec = new THREE.Vector3(...start);
    const endVec = new THREE.Vector3(...end);
    const direction = new THREE.Vector3().subVectors(endVec, startVec);
    const length = direction.length();
    const midpoint = new THREE.Vector3().addVectors(startVec, endVec).multiplyScalar(0.5);
    const quaternion = new THREE.Quaternion();
    quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction.normalize()
    );
    const euler = new THREE.Euler().setFromQuaternion(quaternion);
    return {
      position: [midpoint.x, midpoint.y, midpoint.z],
      rotation: [euler.x, euler.y, euler.z],
      length,
    };
  }, [start, end]);

  useFrame((state) => {
    if (!cylinderRef.current) return;
    const t = state.clock.getElapsedTime();
    cylinderRef.current.material.opacity = opacity * (0.7 + Math.sin(t * 1.5) * 0.3);
  });

  return (
    <mesh ref={cylinderRef} position={position} rotation={rotation}>
      <cylinderGeometry args={[0.02, 0.02, length, 8]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.5}
        transparent
        opacity={opacity}
      />
    </mesh>
  );
}

// ─────────────────────────────────────────────
//  ELECTRON ORBIT RING
// ─────────────────────────────────────────────
function OrbitRing({ radius = 1.2, rotation = [0, 0, 0], color = '#00D4FF', speed = 1 }) {
  const ringRef = useRef();
  const electronRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * speed;
    if (electronRef.current) {
      electronRef.current.position.set(
        Math.cos(t) * radius,
        0,
        Math.sin(t) * radius
      );
    }
  });

  return (
    <group rotation={rotation}>
      {/* Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.008, 8, 64]} />
        <meshBasicMaterial color={color} transparent opacity={0.25} />
      </mesh>

      {/* Electron */}
      <mesh ref={electronRef}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.5}
        />
      </mesh>
    </group>
  );
}

// ─────────────────────────────────────────────
//  CENTRAL NUCLEUS
// ─────────────────────────────────────────────
function Nucleus() {
  const meshRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.x = t * 0.3;
    meshRef.current.rotation.y = t * 0.4;
    const scale = 1 + Math.sin(t * 1.5) * 0.05;
    meshRef.current.scale.setScalar(scale);
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[0.4, 1]} />
        <MeshDistortMaterial
          color="#00D4FF"
          emissive="#0099BB"
          emissiveIntensity={0.6}
          roughness={0.1}
          metalness={0.5}
          distort={0.3}
          speed={2}
        />
      </mesh>

      {/* Inner glow */}
      <mesh>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshBasicMaterial color="#00D4FF" transparent opacity={0.08} />
      </mesh>

      {/* Outer halo */}
      <mesh>
        <sphereGeometry args={[0.7, 32, 32]} />
        <meshBasicMaterial color="#00D4FF" transparent opacity={0.03} />
      </mesh>
    </group>
  );
}

// ─────────────────────────────────────────────
//  MOLECULE STRUCTURE
// ─────────────────────────────────────────────
function MoleculeStructure() {
  const groupRef = useRef();
  const { normalized } = useMousePosition();

  // Atom positions (relative to center)
  const atoms = useMemo(() => [
    { position: [0, 0, 0], color: '#00D4FF', size: 0.2, label: 'C' },
    { position: [1.2, 0.4, 0.2], color: '#38BDF8', size: 0.14 },
    { position: [-1.2, 0.3, -0.2], color: '#38BDF8', size: 0.14 },
    { position: [0.3, 1.3, -0.3], color: '#7DD3FC', size: 0.12 },
    { position: [-0.3, -1.2, 0.4], color: '#7DD3FC', size: 0.12 },
    { position: [0.8, -0.8, 0.9], color: '#00D4FF', size: 0.1 },
    { position: [-0.7, 0.9, 0.8], color: '#38BDF8', size: 0.1 },
    { position: [1.4, -0.5, -0.6], color: '#7DD3FC', size: 0.09 },
    { position: [-1.1, -0.6, 0.7], color: '#00D4FF', size: 0.09 },
  ], []);

  // Bond connections [atomIndex, atomIndex]
  const bonds = useMemo(() => [
    [0, 1], [0, 2], [0, 3], [0, 4],
    [1, 5], [1, 7], [2, 6], [2, 8],
    [3, 6], [4, 8], [5, 7],
  ], []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    // Slow auto-rotation
    groupRef.current.rotation.y = t * 0.15;
    groupRef.current.rotation.x = Math.sin(t * 0.1) * 0.15;

    // Mouse-reactive rotation (subtle)
    groupRef.current.rotation.y += normalized.x * 0.3;
    groupRef.current.rotation.x += normalized.y * 0.15;
  });

  return (
    <group ref={groupRef}>
      <Nucleus />

      {/* Atoms */}
      {atoms.slice(1).map((atom, i) => (
        <Float
          key={i}
          speed={1 + i * 0.2}
          rotationIntensity={0.1}
          floatIntensity={0.3}
        >
          <Atom
            position={atom.position}
            color={atom.color}
            size={atom.size}
          />
        </Float>
      ))}

      {/* Bonds */}
      {bonds.map(([fromIdx, toIdx], i) => (
        <Bond
          key={i}
          start={atoms[fromIdx].position}
          end={atoms[toIdx].position}
          color="#38BDF8"
          opacity={0.5}
        />
      ))}

      {/* Electron orbits */}
      <OrbitRing radius={0.9} rotation={[0, 0, 0]} color="#00D4FF" speed={1.2} />
      <OrbitRing radius={1.0} rotation={[Math.PI / 3, 0, 0]} color="#38BDF8" speed={-0.8} />
      <OrbitRing radius={0.95} rotation={[0, Math.PI / 4, Math.PI / 6]} color="#7DD3FC" speed={1.5} />
    </group>
  );
}

// ─────────────────────────────────────────────
//  BACKGROUND PARTICLES
// ─────────────────────────────────────────────
function BackgroundParticles({ count = 200 }) {
  const pointsRef = useRef();

  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const color1 = new THREE.Color('#00D4FF');
    const color2 = new THREE.Color('#38BDF8');
    const color3 = new THREE.Color('#7DD3FC');
    const palette = [color1, color2, color3];

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 20;
      positions[i3 + 1] = (Math.random() - 0.5) * 20;
      positions[i3 + 2] = (Math.random() - 0.5) * 20;

      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }
    return [positions, colors];
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.02;
    pointsRef.current.rotation.x = t * 0.01;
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
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  );
}

// ─────────────────────────────────────────────
//  ENERGY FIELD (pulsing rings)
// ─────────────────────────────────────────────
function EnergyField() {
  const ring1 = useRef();
  const ring2 = useRef();
  const ring3 = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    [ring1, ring2, ring3].forEach((ref, i) => {
      if (ref.current) {
        const scale = 1 + Math.sin(t * 0.8 + i * 1.2) * 0.08;
        ref.current.scale.setScalar(scale);
        ref.current.material.opacity =
          0.04 + Math.sin(t * 0.8 + i * 1.2) * 0.02;
      }
    });
  });

  return (
    <>
      <mesh ref={ring1} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.5, 0.02, 8, 128]} />
        <meshBasicMaterial color="#00D4FF" transparent opacity={0.05} />
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 3, Math.PI / 6, 0]}>
        <torusGeometry args={[3.0, 0.015, 8, 128]} />
        <meshBasicMaterial color="#38BDF8" transparent opacity={0.04} />
      </mesh>
      <mesh ref={ring3} rotation={[0, Math.PI / 4, Math.PI / 3]}>
        <torusGeometry args={[3.5, 0.01, 8, 128]} />
        <meshBasicMaterial color="#7DD3FC" transparent opacity={0.03} />
      </mesh>
    </>
  );
}

// ─────────────────────────────────────────────
//  CAMERA CONTROLLER
// ─────────────────────────────────────────────
function CameraController() {
  const { camera } = useThree();
  const { normalized } = useMousePosition();
  const targetRef = useRef({ x: 0, y: 0 });

  useFrame(() => {
    // Lerp camera position toward mouse
    targetRef.current.x += (normalized.x * 0.5 - targetRef.current.x) * 0.05;
    targetRef.current.y += (normalized.y * 0.3 - targetRef.current.y) * 0.05;

    camera.position.x = targetRef.current.x;
    camera.position.y = 2 + targetRef.current.y;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

// ─────────────────────────────────────────────
//  FLOATING LIGHTS
// ─────────────────────────────────────────────
function FloatingLights() {
  const light1Ref = useRef();
  const light2Ref = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (light1Ref.current) {
      light1Ref.current.position.x = Math.sin(t * 0.7) * 4;
      light1Ref.current.position.y = Math.cos(t * 0.5) * 3;
    }
    if (light2Ref.current) {
      light2Ref.current.position.x = Math.cos(t * 0.6) * 4;
      light2Ref.current.position.z = Math.sin(t * 0.4) * 4;
    }
  });

  return (
    <>
      <pointLight ref={light1Ref} color="#00D4FF" intensity={2} distance={8} decay={2} />
      <pointLight ref={light2Ref} color="#38BDF8" intensity={1.5} distance={6} decay={2} />
      <pointLight position={[0, 0, 5]} color="#7DD3FC" intensity={0.5} distance={10} decay={2} />
      <ambientLight color="#050816" intensity={0.5} />
      <directionalLight
        position={[5, 5, 5]}
        color="#ffffff"
        intensity={0.3}
      />
    </>
  );
}

// ─────────────────────────────────────────────
//  SCENE WRAPPER
// ─────────────────────────────────────────────
function Scene() {
  return (
    <>
      <FloatingLights />
      <CameraController />
      <BackgroundParticles count={250} />
      <EnergyField />
      <MoleculeStructure />
    </>
  );
}

// ─────────────────────────────────────────────
//  MAIN EXPORT: MoleculeScene
// ─────────────────────────────────────────────
export default function MoleculeScene({ className = '' }) {
  return (
    <div className={`three-canvas ${className}`} aria-hidden="true">
      <Canvas
        camera={{ position: [0, 2, 6], fov: 60, near: 0.1, far: 100 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          stencil: false,
        }}
        dpr={[1, 1.5]} // Limit DPR for performance
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
