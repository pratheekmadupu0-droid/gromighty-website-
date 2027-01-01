"use client";

import { useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { ServiceObjectProps } from "./Website3DObject";

export default function VoiceAI3DObject({ onInteract }: ServiceObjectProps) {
  const groupRef = useRef<THREE.Group>(null);
  const barsRef = useRef<Array<THREE.Mesh | null>>([]);
  const wave1Ref = useRef<THREE.Mesh>(null);
  const wave2Ref = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();
  const [inbound, setInbound] = useState(true);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.48,
        dt * 3.5
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.2,
        dt * 3.5
      );
    }

    // Animated equalizer audio waveform bars
    const speed = inbound ? 4.2 : 5.6;
    barsRef.current.forEach((bar, i) => {
      if (!bar) return;
      const wave =
        0.28 +
        Math.abs(Math.sin(t * speed + i * 0.62)) *
          (0.62 + 0.3 * Math.cos(i * 0.4));
      bar.scale.y = THREE.MathUtils.lerp(bar.scale.y, wave, dt * 10);
    });

    if (wave1Ref.current) {
      const s1 = 1 + ((t * 0.55) % 1) * 0.9;
      wave1Ref.current.scale.set(s1, s1, 1);
      (wave1Ref.current.material as THREE.MeshBasicMaterial).opacity =
        0.55 * (1 - ((t * 0.55) % 1));
    }
    if (wave2Ref.current) {
      const p2 = (t * 0.55 + 0.5) % 1;
      const s2 = 1 + p2 * 0.9;
      wave2Ref.current.scale.set(s2, s2, 1);
      (wave2Ref.current.material as THREE.MeshBasicMaterial).opacity =
        0.55 * (1 - p2);
    }
  });

  return (
    <group
      ref={groupRef}
      onClick={() => {
        const next = !inbound;
        setInbound(next);
        onInteract?.(
          next
            ? "Inbound AI Calling Simulation"
            : "Outbound Reminder Calling Simulation"
        );
      }}
    >
      {/* 3D Microphone capsule */}
      <mesh position={[0, 0.35, 0]}>
        <capsuleGeometry args={[0.38, 0.72, 16, 24]} />
        <meshStandardMaterial
          color="#071A35"
          emissive="#36D6E7"
          emissiveIntensity={inbound ? 0.25 : 0.45}
          metalness={0.92}
          roughness={0.18}
        />
      </mesh>
      <mesh position={[0, 0.35, 0]} scale={1.03}>
        <capsuleGeometry args={[0.38, 0.72, 8, 16]} />
        <meshBasicMaterial color="#36D6E7" wireframe transparent opacity={0.35} />
      </mesh>

      {/* U-mount cradle & stand */}
      <mesh position={[0, 0.15, 0]} rotation={[0, 0, Math.PI]}>
        <torusGeometry args={[0.56, 0.035, 12, 48, Math.PI]} />
        <meshStandardMaterial color="#F5F8FF" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, -0.78, 0]}>
        <cylinderGeometry args={[0.045, 0.045, 0.75, 16]} />
        <meshStandardMaterial color="#F5F8FF" metalness={0.9} roughness={0.22} />
      </mesh>
      <mesh position={[0, -1.16, 0]}>
        <cylinderGeometry args={[0.52, 0.56, 0.09, 32]} />
        <meshStandardMaterial color="#071A35" metalness={0.88} roughness={0.22} />
      </mesh>

      {/* Expanding concentric circular soundwaves */}
      <mesh ref={wave1Ref} position={[0, 0.35, -0.25]}>
        <ringGeometry args={[0.85, 0.9, 64]} />
        <meshBasicMaterial color="#36D6E7" transparent opacity={0.5} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={wave2Ref} position={[0, 0.35, -0.25]}>
        <ringGeometry args={[0.85, 0.9, 64]} />
        <meshBasicMaterial color="#36D6E7" transparent opacity={0.4} side={THREE.DoubleSide} />
      </mesh>

      {/* Left & right equalizer waveform bars */}
      {[-1.55, -1.32, -1.09, -0.86, 0.86, 1.09, 1.32, 1.55].map((x, i) => (
        <mesh
          key={x}
          position={[x, 0.35, 0]}
          ref={(el) => {
            barsRef.current[i] = el;
          }}
        >
          <boxGeometry args={[0.09, 1.0, 0.09]} />
          <meshStandardMaterial
            color="#36D6E7"
            emissive="#36D6E7"
            emissiveIntensity={0.85}
          />
        </mesh>
      ))}
    </group>
  );
}
