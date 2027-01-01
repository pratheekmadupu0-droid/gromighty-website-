"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";

interface OrbitalCoreProps {
  isMobile: boolean;
  scrollProgress: number;
}

function OrbitalPrism({ isMobile, scrollProgress }: OrbitalCoreProps) {
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      const targetX = (isMobile ? 0 : 1.85) + pointer.x * (isMobile ? 0.14 : 0.28);
      const targetY =
        (isMobile ? 1.55 : 0) +
        pointer.y * (isMobile ? 0.1 : 0.18) -
        scrollProgress * (isMobile ? 0.45 : 0.9);
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        targetX,
        dt * 3
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetY,
        dt * 3
      );
      groupRef.current.rotation.y += dt * 0.14;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.18 + scrollProgress * 0.55 + pointer.y * 0.16,
        dt * 2.5
      );
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.18;
      outerRingRef.current.rotation.x = Math.PI * 0.36 + Math.sin(t * 0.3) * 0.08;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = -t * 0.28;
      innerRingRef.current.rotation.y = t * 0.15;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y = -t * 0.32;
      coreRef.current.rotation.x = t * 0.22;
    }
  });

  const scale = isMobile ? 0.72 : 1.15;

  return (
    <Float speed={1.25} rotationIntensity={0.18} floatIntensity={0.35}>
      <group
        ref={groupRef}
        scale={scale}
        position={[isMobile ? 0 : 1.85, isMobile ? 1.55 : 0, 0]}
      >
        {/* Outer brushed midnight-navy metallic geodesic shell */}
        <mesh>
          <icosahedronGeometry args={[1.38, 1]} />
          <meshStandardMaterial
            color="#071A35"
            metalness={0.92}
            roughness={0.2}
            flatShading
          />
        </mesh>

        {/* Precision cyan wireframe overlay */}
        <mesh scale={1.008}>
          <icosahedronGeometry args={[1.38, 1]} />
          <meshBasicMaterial
            color="#36D6E7"
            wireframe
            transparent
            opacity={0.24}
          />
        </mesh>

        {/* Reflective translucent cyan inner core (fast & reliable across all GPUs) */}
        <mesh ref={coreRef} scale={0.7}>
          <octahedronGeometry args={[1.15, 0]} />
          <meshPhysicalMaterial
            color="#0B2347"
            emissive="#36D6E7"
            emissiveIntensity={0.55}
            metalness={0.35}
            roughness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.06}
            envMapIntensity={1.8}
            transparent
            opacity={0.72}
          />
        </mesh>

        {/* Innermost luminous energy node */}
        <mesh>
          <sphereGeometry args={[0.24, 24, 24]} />
          <meshBasicMaterial color="#36D6E7" />
        </mesh>

        {/* Outer orbital arc ring */}
        <mesh ref={outerRingRef}>
          <torusGeometry args={[2.12, 0.012, 16, 128]} />
          <meshStandardMaterial
            color="#36D6E7"
            emissive="#36D6E7"
            emissiveIntensity={1.6}
            toneMapped={false}
          />
        </mesh>

        {/* Secondary tilted structural ring */}
        <mesh ref={innerRingRef} rotation={[Math.PI * 0.62, 0.4, 0]}>
          <torusGeometry args={[1.76, 0.016, 16, 100]} />
          <meshStandardMaterial
            color="#F5F8FF"
            metalness={0.95}
            roughness={0.16}
            emissive="#36D6E7"
            emissiveIntensity={0.22}
          />
        </mesh>
      </group>
    </Float>
  );
}

function ParticleField({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    // Deterministic pseudo-random distribution for clean hydration stability
    let seed = 42;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (rand() - 0.5) * 18;
      arr[i * 3 + 1] = (rand() - 0.5) * 12;
      arr[i * 3 + 2] = (rand() - 0.5) * 10 - 2;
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += Math.min(delta, 0.05) * 0.018;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#36D6E7"
        size={0.032}
        transparent
        opacity={0.48}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

interface HeroSceneProps {
  isMobile: boolean;
  isActive: boolean;
  scrollProgress: number;
}

export default function HeroScene({
  isMobile,
  isActive,
  scrollProgress,
}: HeroSceneProps) {
  return (
    <Canvas
      frameloop={isActive ? "always" : "never"}
      dpr={isMobile ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [0, 0, isMobile ? 8.6 : 6.4], fov: 42 }}
      gl={{
        antialias: !isMobile,
        alpha: true,
        powerPreference: "high-performance",
      }}
      className="h-full w-full"
    >
      <color attach="background" args={["#040F20"]} />
      <fog attach="fog" args={["#040F20", 7, 16]} />

      <ambientLight intensity={0.28} color="#F5F8FF" />
      <directionalLight
        position={[5, 4, 5]}
        intensity={1.5}
        color="#F5F8FF"
      />
      <pointLight
        position={[-4, 2, 3]}
        intensity={4.5}
        distance={14}
        color="#36D6E7"
      />
      <pointLight
        position={[3, -3, -2]}
        intensity={3}
        distance={12}
        color="#36D6E7"
      />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="ring"
          intensity={2.2}
          color="#36D6E7"
          scale={8}
          position={[0, 4, 4]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#F5F8FF"
          scale={[10, 2, 1]}
          position={[5, -2, 3]}
          rotation={[0, -Math.PI / 3, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.9}
          color="#36D6E7"
          scale={[6, 6, 1]}
          position={[-5, 2, -2]}
          rotation={[0, Math.PI / 3, 0]}
        />
      </Environment>

      <OrbitalPrism isMobile={isMobile} scrollProgress={scrollProgress} />
      <ParticleField count={isMobile ? 55 : 200} />
    </Canvas>
  );
}
