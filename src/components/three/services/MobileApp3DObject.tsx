"use client";

import { useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { ServiceObjectProps } from "./Website3DObject";

const SCREENS = [
  "Onboarding & Home Screen",
  "Live Feed & Navigation",
  "Account & Notifications",
];

export default function MobileApp3DObject({ onInteract }: ServiceObjectProps) {
  const groupRef = useRef<THREE.Group>(null);
  const screen1Ref = useRef<THREE.Mesh>(null);
  const screen2Ref = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();
  const [screen, setScreen] = useState(0);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.6 + Math.sin(t * 0.4) * 0.12,
        dt * 4
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.28,
        dt * 4
      );
    }

    if (screen1Ref.current) {
      screen1Ref.current.position.x = THREE.MathUtils.lerp(
        screen1Ref.current.position.x,
        screen === 1 ? -1.1 : -0.78,
        dt * 5
      );
      screen1Ref.current.position.z = THREE.MathUtils.lerp(
        screen1Ref.current.position.z,
        screen === 1 ? 0.58 : 0.24,
        dt * 5
      );
    }
    if (screen2Ref.current) {
      screen2Ref.current.position.x = THREE.MathUtils.lerp(
        screen2Ref.current.position.x,
        screen === 2 ? 1.12 : 0.82,
        dt * 5
      );
      screen2Ref.current.position.z = THREE.MathUtils.lerp(
        screen2Ref.current.position.z,
        screen === 2 ? 0.58 : 0.24,
        dt * 5
      );
    }
  });

  return (
    <group
      ref={groupRef}
      onClick={() => {
        const next = (screen + 1) % SCREENS.length;
        setScreen(next);
        onInteract?.(SCREENS[next]);
      }}
    >
      {/* Main 3D smartphone body */}
      <mesh>
        <boxGeometry args={[1.38, 2.75, 0.14]} />
        <meshStandardMaterial color="#071A35" metalness={0.92} roughness={0.16} />
      </mesh>
      <mesh scale={1.01}>
        <boxGeometry args={[1.38, 2.75, 0.14]} />
        <meshBasicMaterial color="#36D6E7" wireframe transparent opacity={0.28} />
      </mesh>

      {/* Main screen surface */}
      <mesh position={[0, 0, 0.08]}>
        <boxGeometry args={[1.22, 2.5, 0.02]} />
        <meshStandardMaterial
          color="#0B2347"
          emissive="#36D6E7"
          emissiveIntensity={screen === 0 ? 0.35 : 0.15}
        />
      </mesh>

      {/* Status notch */}
      <mesh position={[0, 1.12, 0.1]}>
        <boxGeometry args={[0.38, 0.07, 0.02]} />
        <meshBasicMaterial color="#040F20" />
      </mesh>

      {/* Active UI cards on phone */}
      <mesh position={[0, 0.5, 0.11]}>
        <boxGeometry args={[0.98, 0.58, 0.02]} />
        <meshBasicMaterial color="#36D6E7" transparent opacity={0.72} />
      </mesh>
      <mesh position={[0, -0.25, 0.11]}>
        <boxGeometry args={[0.98, 0.65, 0.02]} />
        <meshBasicMaterial color="#F5F8FF" transparent opacity={0.22} />
      </mesh>
      <mesh position={[0, -0.92, 0.11]}>
        <boxGeometry args={[0.98, 0.22, 0.02]} />
        <meshBasicMaterial color="#36D6E7" transparent opacity={0.45} />
      </mesh>

      {/* Floating side interface layer 1 */}
      <mesh ref={screen1Ref} position={[-0.78, 0.22, 0.24]} rotation={[0, 0.22, 0]}>
        <boxGeometry args={[0.96, 1.62, 0.035]} />
        <meshStandardMaterial
          color="#0B2347"
          emissive="#36D6E7"
          emissiveIntensity={screen === 1 ? 0.6 : 0.2}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Floating side interface layer 2 */}
      <mesh ref={screen2Ref} position={[0.82, -0.18, 0.24]} rotation={[0, -0.22, 0]}>
        <boxGeometry args={[0.96, 1.62, 0.035]} />
        <meshStandardMaterial
          color="#0B2347"
          emissive="#36D6E7"
          emissiveIntensity={screen === 2 ? 0.6 : 0.2}
          transparent
          opacity={0.85}
        />
      </mesh>
    </group>
  );
}
