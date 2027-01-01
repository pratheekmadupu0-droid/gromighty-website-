"use client";

import { useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { ServiceObjectProps } from "./Website3DObject";

const MAP_STATES = [
  "Verified Business Details",
  "Local Categories & Services",
  "Ongoing Listing Updates",
];

export default function BusinessProfile3DObject({
  onInteract,
}: ServiceObjectProps) {
  const groupRef = useRef<THREE.Group>(null);
  const pinRef = useRef<THREE.Group>(null);
  const cardRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();
  const [stateIdx, setStateIdx] = useState(0);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.42 + Math.sin(t * 0.28) * 0.08,
        dt * 3.5
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.38 - pointer.y * 0.22,
        dt * 3.5
      );
    }

    if (pinRef.current) {
      pinRef.current.position.y = 0.65 + Math.sin(t * 1.9) * 0.14;
      pinRef.current.rotation.y = t * 0.55;
    }

    if (cardRef.current) {
      cardRef.current.position.y =
        THREE.MathUtils.lerp(
          cardRef.current.position.y,
          stateIdx === 0 ? 0.58 : stateIdx === 1 ? 0.78 : 0.94,
          dt * 4
        );
    }
  });

  return (
    <group
      ref={groupRef}
      rotation={[0.38, 0, 0]}
      onClick={() => {
        const next = (stateIdx + 1) % MAP_STATES.length;
        setStateIdx(next);
        onInteract?.(MAP_STATES[next]);
      }}
    >
      {/* Layered 3D map base slab */}
      <mesh position={[0, -0.35, 0]}>
        <boxGeometry args={[3.15, 0.16, 2.35]} />
        <meshStandardMaterial color="#071A35" metalness={0.8} roughness={0.26} />
      </mesh>
      <mesh position={[0, -0.25, 0]}>
        <boxGeometry args={[3.1, 0.04, 2.3]} />
        <meshBasicMaterial color="#36D6E7" wireframe transparent opacity={0.24} />
      </mesh>

      {/* Stylized 3D city block extrusions */}
      {[
        [-0.98, -0.05, -0.62, 0.48, 0.42, 0.42],
        [-0.38, -0.1, -0.78, 0.4, 0.3, 0.36],
        [0.95, 0.02, -0.58, 0.52, 0.55, 0.48],
        [-1.08, -0.08, 0.55, 0.44, 0.35, 0.4],
        [1.02, -0.06, 0.62, 0.46, 0.38, 0.44],
      ].map(([x, y, z, w, h, d], idx) => (
        <mesh key={idx} position={[x, y, z]}>
          <boxGeometry args={[w, h, d]} />
          <meshStandardMaterial
            color="#0B2347"
            metalness={0.65}
            roughness={0.25}
          />
        </mesh>
      ))}

      {/* Glowing target ring beneath location pin */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.22, 0]}>
        <torusGeometry args={[0.48, 0.02, 12, 48]} />
        <meshBasicMaterial color="#36D6E7" transparent opacity={0.85} />
      </mesh>

      {/* Floating 3D Location Pin */}
      <group ref={pinRef} position={[0, 0.65, 0]}>
        <mesh rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.38, 0.85, 24]} />
          <meshStandardMaterial
            color="#36D6E7"
            emissive="#36D6E7"
            emissiveIntensity={0.65}
            metalness={0.5}
            roughness={0.18}
          />
        </mesh>
        <mesh position={[0, 0.45, 0]}>
          <sphereGeometry args={[0.38, 24, 24]} />
          <meshStandardMaterial
            color="#36D6E7"
            emissive="#36D6E7"
            emissiveIntensity={0.55}
            metalness={0.45}
            roughness={0.16}
          />
        </mesh>
        <mesh position={[0, 0.45, 0]}>
          <sphereGeometry args={[0.17, 16, 16]} />
          <meshBasicMaterial color="#040F20" />
        </mesh>
      </group>

      {/* Floating business profile card */}
      <mesh ref={cardRef} position={[1.15, 0.58, 0.35]} rotation={[-0.18, -0.24, 0]}>
        <boxGeometry args={[1.12, 0.66, 0.04]} />
        <meshStandardMaterial
          color="#0B2347"
          emissive="#36D6E7"
          emissiveIntensity={0.35}
          metalness={0.6}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}
