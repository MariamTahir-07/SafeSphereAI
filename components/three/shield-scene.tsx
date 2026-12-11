'use client';

import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, Environment, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function ShieldGeometry() {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    const width = 1.6;
    const height = 2;
    shape.moveTo(0, height / 2);
    shape.quadraticCurveTo(width / 2, height / 2, width / 2, height / 4);
    shape.quadraticCurveTo(width / 2, -height / 3, 0, -height / 2);
    shape.quadraticCurveTo(-width / 2, -height / 3, -width / 2, height / 4);
    shape.quadraticCurveTo(-width / 2, height / 2, 0, height / 2);

    const extrudeSettings = {
      depth: 0.25,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.08,
      bevelSegments: 8,
      curveSegments: 32,
    };
    return new THREE.ExtrudeGeometry(shape, extrudeSettings);
  }, []);

  return geometry;
}

function WireframeShield() {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const geometry = ShieldGeometry();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.3) * 0.3;
      groupRef.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
    if (innerRef.current) {
      innerRef.current.rotation.z = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Main translucent shield */}
      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          color="#45362C"
          metalness={0.6}
          roughness={0.25}
          transmission={0.5}
          thickness={1.5}
          transparent
          opacity={0.85}
          clearcoat={1}
          clearcoatRoughness={0.1}
          ior={1.5}
          envMapIntensity={1.2}
        />
      </mesh>

      {/* Wireframe overlay */}
      <mesh geometry={geometry} scale={1.02}>
        <meshBasicMaterial
          color="#A8977A"
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Inner rotating ring */}
      <mesh ref={innerRef} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.55, 0.015, 16, 100]} />
        <meshStandardMaterial
          color="#A8977A"
          emissive="#A8977A"
          emissiveIntensity={0.6}
          metalness={1}
          roughness={0.2}
        />
      </mesh>

      {/* Inner glow sphere */}
      <mesh scale={0.35}>
        <sphereGeometry args={[1, 32, 32]} />
        <MeshDistortMaterial
          color="#A8977A"
          emissive="#A8977A"
          emissiveIntensity={0.4}
          distort={0.3}
          speed={2}
          transparent
          opacity={0.3}
          roughness={0}
          metalness={0.8}
        />
      </mesh>

      {/* Orbiting particles */}
      <OrbitingParticles />
    </group>
  );
}

function OrbitingParticles() {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 80;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 1.3 + Math.random() * 0.4;
      const height = (Math.random() - 0.5) * 2;
      arr[i * 3] = Math.cos(angle) * radius;
      arr[i * 3 + 1] = height;
      arr[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#A8977A"
        size={0.03}
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}

export default function ShieldScene() {
  const { mouse } = useThree();

  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mouse.x * 0.4,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -mouse.y * 0.3,
        0.05
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} color="#A8977A" />
      <pointLight position={[-5, -5, 2]} intensity={0.5} color="#45362C" />
      <spotLight
        position={[0, 5, 5]}
        intensity={0.6}
        angle={0.3}
        penumbra={1}
        color="#A8977A"
      />
      <group ref={groupRef}>
        <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.6}>
          <WireframeShield />
        </Float>
      </group>
      <Environment preset="night" />
    </>
  );
}
