"use client";

import { useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { ServiceObjectProps } from "./Website3DObject";

const PROSPECT_TIERS = [
  "Industry Fit Screening",
  "Public Organisation Research",
  "CRM-Ready Segmented Lists",
];

const BLIPS: Array<[number, number, number]> = [
  [0.85, 0.14, 0.55],
  [-1.05, 0.14, 0.4],
  [0.25, 0.14, -1.12],
  [-0.55, 0.14, -0.82],
  [1.22, 0.14, -0.45],
];

export default function LeadGeneration3DObject({
  onInteract,
}: ServiceObjectProps) {
  const groupRef = useRef<THREE.Group>(null);
  const sweepRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();
  const [tier, setTier] = useState(0);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.36,
        dt * 3.5
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.52 - pointer.y * 0.2,
        dt * 3.5
      );
    }

    if (sweepRef.current) {
      sweepRef.current.rotation.y = -t * 1.15;
    }
  });

  return (
    <group
      ref={groupRef}
      rotation={[0.52, 0, 0]}
      onClick={() => {
        const next = (tier + 1) % PROSPECT_TIERS.length;
        setTier(next);
        onInteract?.(PROSPECT_TIERS[next]);
      }}
    >
      {/* Radar base disc */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.82, 64]} />
        <meshStandardMaterial
          color="#071A35"
          metalness={0.85}
          roughness={0.28}
        />
      </mesh>

      {/* Concentric radar rings */}
      {[0.55, 1.05, 1.55, 1.82].map((r, i) => (
        <mesh key={r} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <torusGeometry args={[r, i === 3 ? 0.028 : 0.012, 12, 64]} />
          <meshBasicMaterial
            color="#36D6E7"
            transparent
            opacity={i === 3 ? 0.88 : 0.42}
          />
        </mesh>
      ))}

      {/* Crosshair axis lines */}
      <mesh position={[0, 0.025, 0]}>
        <boxGeometry args={[3.6, 0.01, 0.015]} />
        <meshBasicMaterial color="#36D6E7" transparent opacity={0.3} />
      </mesh>
      <mesh position={[0, 0.025, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[3.6, 0.01, 0.015]} />
        <meshBasicMaterial color="#36D6E7" transparent opacity={0.3} />
      </mesh>

      {/* Sweeping radar scan arm */}
      <group ref={sweepRef}>
        <mesh position={[0.9, 0.05, 0]}>
          <boxGeometry args={[1.8, 0.02, 0.035]} />
          <meshBasicMaterial color="#36D6E7" />
        </mesh>
        <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.06, 1.8, 32, 1, 0, Math.PI / 6]} />
          <meshBasicMaterial
            color="#36D6E7"
            transparent
            opacity={0.22}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* Abstract prospect target dots & floating profile slabs */}
      {BLIPS.map(([x, y, z], i) => {
        const active = i % 3 === tier;
        return (
          <group key={i} position={[x, y, z]}>
            <mesh>
              <sphereGeometry args={[active ? 0.11 : 0.075, 14, 14]} />
              <meshStandardMaterial
                color={active ? "#F5F8FF" : "#36D6E7"}
                emissive="#36D6E7"
                emissiveIntensity={active ? 1.4 : 0.65}
              />
            </mesh>
            {/* Subtle vertical beacon stem */}
            <mesh position={[0, 0.25, 0]}>
              <cylinderGeometry args={[0.012, 0.012, 0.5, 8]} />
              <meshBasicMaterial
                color="#36D6E7"
                transparent
                opacity={active ? 0.85 : 0.3}
              />
            </mesh>
            {/* Abstract card slab */}
            {active && (
              <mesh position={[0, 0.58, 0]} rotation={[-0.35, 0, 0]}>
                <boxGeometry args={[0.58, 0.34, 0.03]} />
                <meshStandardMaterial
                  color="#0B2347"
                  emissive="#36D6E7"
                  emissiveIntensity={0.55}
                />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}
