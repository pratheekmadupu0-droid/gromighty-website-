"use client";

import { useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { ServiceObjectProps } from "./Website3DObject";

const STAGES = [
  "Stage 01: New Enquiry",
  "Stage 02: Qualified Lead",
  "Stage 03: Active Proposal",
  "Stage 04: Client Onboarding",
];

export default function CRM3DObject({ onInteract }: ServiceObjectProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  const [stage, setStage] = useState(1);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.4 + Math.sin(t * 0.3) * 0.08,
        dt * 3.5
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.22 + 0.12,
        dt * 3.5
      );
    }
  });

  const barHeights = [0.65, 1.05, 0.85, 1.38];

  return (
    <group
      ref={groupRef}
      onClick={() => {
        const next = (stage + 1) % STAGES.length;
        setStage(next);
        onInteract?.(STAGES[next]);
      }}
    >
      {/* Back glass CRM dashboard panel */}
      <mesh position={[0, 0.1, -0.5]}>
        <boxGeometry args={[3.1, 1.85, 0.06]} />
        <meshStandardMaterial
          color="#071A35"
          metalness={0.82}
          roughness={0.2}
          transparent
          opacity={0.94}
        />
      </mesh>
      <mesh position={[0, 0.1, -0.46]}>
        <boxGeometry args={[3.12, 1.87, 0.01]} />
        <meshBasicMaterial color="#36D6E7" wireframe transparent opacity={0.2} />
      </mesh>

      {/* Pipeline bars inside dashboard */}
      {barHeights.map((h, i) => {
        const x = -0.95 + i * 0.64;
        const active = i === stage;
        return (
          <mesh key={x} position={[x, -0.5 + h / 2, -0.32]}>
            <boxGeometry args={[0.38, h, 0.14]} />
            <meshStandardMaterial
              color={active ? "#36D6E7" : "#0B2347"}
              emissive="#36D6E7"
              emissiveIntensity={active ? 1.1 : 0.2}
              metalness={0.6}
              roughness={0.2}
            />
          </mesh>
        );
      })}

      {/* 3 floating customer profile cards at staggered depth */}
      {[
        { pos: [-1.15, 0.62, 0.42] as [number, number, number], idx: 0 },
        { pos: [0.05, 0.35, 0.72] as [number, number, number], idx: 1 },
        { pos: [1.18, 0.56, 0.32] as [number, number, number], idx: 2 },
      ].map(({ pos, idx }) => {
        const active = stage % 3 === idx;
        return (
          <group key={idx} position={pos}>
            <mesh>
              <boxGeometry args={[0.92, 0.56, 0.04]} />
              <meshStandardMaterial
                color="#0B2347"
                emissive="#36D6E7"
                emissiveIntensity={active ? 0.5 : 0.12}
                metalness={0.7}
                roughness={0.2}
              />
            </mesh>
            {/* Avatar indicator dot */}
            <mesh position={[-0.28, 0.08, 0.03]}>
              <sphereGeometry args={[0.09, 14, 14]} />
              <meshBasicMaterial color={active ? "#36D6E7" : "#F5F8FF"} />
            </mesh>
            {/* Profile text lines */}
            <mesh position={[0.12, 0.12, 0.03]}>
              <boxGeometry args={[0.42, 0.05, 0.01]} />
              <meshBasicMaterial color="#F5F8FF" transparent opacity={0.75} />
            </mesh>
            <mesh position={[0.12, -0.02, 0.03]}>
              <boxGeometry args={[0.32, 0.04, 0.01]} />
              <meshBasicMaterial color="#36D6E7" transparent opacity={0.65} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
