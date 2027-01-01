"use client";

import { useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { ServiceObjectProps } from "./Website3DObject";

const FOCUS_AREAS = [
  "Technical Crawl & Indexing",
  "On-Page Intent Structure",
  "Core Web Vitals & Speed",
];

export default function SEO3DObject({ onInteract }: ServiceObjectProps) {
  const groupRef = useRef<THREE.Group>(null);
  const lensRef = useRef<THREE.Group>(null);
  const barRefs = useRef<Array<THREE.Mesh | null>>([]);
  const { pointer } = useThree();
  const [focus, setFocus] = useState(0);

  const heights = [0.48, 0.72, 0.96, 1.24, 1.56];

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.34,
        dt * 3
      );
    }

    if (lensRef.current) {
      lensRef.current.position.x = THREE.MathUtils.lerp(
        lensRef.current.position.x,
        pointer.x * 0.85 + 0.3,
        dt * 5
      );
      lensRef.current.position.y = THREE.MathUtils.lerp(
        lensRef.current.position.y,
        pointer.y * 0.55 + 0.35 + Math.sin(t * 1.1) * 0.06,
        dt * 5
      );
    }

    barRefs.current.forEach((bar, i) => {
      if (!bar) return;
      const pulse = 1 + Math.sin(t * 1.6 + i * 0.5) * 0.06;
      const target = heights[i] * (focus === 2 ? 1.1 : 1) * pulse;
      bar.scale.y = THREE.MathUtils.lerp(bar.scale.y, target, dt * 4);
      bar.position.y = -0.95 + bar.scale.y / 2;
    });
  });

  return (
    <group
      ref={groupRef}
      onClick={() => {
        const next = (focus + 1) % FOCUS_AREAS.length;
        setFocus(next);
        onInteract?.(FOCUS_AREAS[next]);
      }}
    >
      {/* Layered search result panels */}
      {[0.65, 0.15, -0.35].map((y, idx) => (
        <mesh key={y} position={[-0.55, y, -0.45]}>
          <boxGeometry args={[2.1, 0.32, 0.04]} />
          <meshStandardMaterial
            color="#0B2347"
            emissive="#36D6E7"
            emissiveIntensity={focus === idx ? 0.55 : 0.14}
            metalness={0.6}
            roughness={0.22}
          />
        </mesh>
      ))}

      {/* Base platform under analytics bars */}
      <mesh position={[0.15, -0.98, 0.08]}>
        <boxGeometry args={[3.1, 0.06, 0.9]} />
        <meshStandardMaterial color="#071A35" metalness={0.85} roughness={0.2} />
      </mesh>

      {/* Upward analytics growth bars */}
      {heights.map((_, i) => (
        <mesh
          key={i}
          position={[-0.95 + i * 0.55, -0.5, 0.1]}
          ref={(el) => {
            barRefs.current[i] = el;
          }}
        >
          <boxGeometry args={[0.3, 1.0, 0.3]} />
          <meshStandardMaterial
            color={i === 4 ? "#36D6E7" : "#0B2347"}
            emissive="#36D6E7"
            emissiveIntensity={0.22 + i * 0.16}
            metalness={0.65}
            roughness={0.18}
          />
        </mesh>
      ))}

      {/* Floating 3D Magnifying Glass tracking pointer */}
      <group ref={lensRef} position={[0.3, 0.35, 0.88]} rotation={[0, -0.18, 0]}>
        <mesh>
          <torusGeometry args={[0.62, 0.075, 16, 64]} />
          <meshStandardMaterial
            color="#F5F8FF"
            metalness={0.95}
            roughness={0.16}
            emissive="#36D6E7"
            emissiveIntensity={0.25}
          />
        </mesh>
        <mesh>
          <circleGeometry args={[0.56, 48]} />
          <meshBasicMaterial
            color="#36D6E7"
            transparent
            opacity={0.14}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Handle */}
        <mesh position={[0.66, -0.66, 0]} rotation={[0, 0, Math.PI / 4]}>
          <cylinderGeometry args={[0.07, 0.09, 0.92, 16]} />
          <meshStandardMaterial color="#071A35" metalness={0.9} roughness={0.22} />
        </mesh>
      </group>
    </group>
  );
}
