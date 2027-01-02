"use client";

import { useRef, useState } from "react";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";

export interface ServiceObjectProps {
  onInteract?: (label: string) => void;
}

const LAYERS = [
  "01 · Hero & Navigation Layer",
  "02 · Exploded Layout Grid",
  "03 · Responsive Mobile Frame",
  "04 · Content Card Modules",
  "05 · Conversion CTA Layer",
  "06 · Typography & Spacing Grid",
  "07 · Interactive State Layer",
  "08 · SEO & Metadata Shell",
  "09 · Complete System Assembly",
];

export default function Website3DObject({ onInteract }: ServiceObjectProps) {
  const groupRef = useRef<THREE.Group>(null);
  const mobileRef = useRef<THREE.Group>(null);
  const layer1Ref = useRef<THREE.Mesh>(null);
  const layer2Ref = useRef<THREE.Mesh>(null);
  const lastClickRef = useRef(0);
  const { pointer } = useThree();
  const [layerMode, setLayerMode] = useState(0);
  const [hovered, setHovered] = useState(false);

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    const now = performance.now();
    // Guard rapid multi-mesh raycast firing
    if (now - lastClickRef.current < 160) return;
    lastClickRef.current = now;

    setLayerMode((prev) => {
      const next = (prev + 1) % LAYERS.length;
      const label = LAYERS[next];
      // Defer parent state notification outside the R3F raycast event phase
      window.setTimeout(() => {
        onInteract?.(label);
      }, 0);
      return next;
    });
  };

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const phase = layerMode % 3;

    if (groupRef.current) {
      const targetRotY =
        pointer.x * 0.4 +
        (phase === 1 ? -0.44 : phase === 2 ? 0.24 : 0) +
        Math.sin(t * 0.35) * 0.06;
      const targetRotX =
        -pointer.y * 0.24 + (phase === 1 ? 0.16 : 0) + (hovered ? 0.04 : 0);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        dt * 4.5
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        dt * 4.5
      );
    }

    const depthBoost = 0.06 * (layerMode % 4);
    const heroZ = (phase === 1 ? 0.62 : phase === 2 ? 0.18 : 0.24) + depthBoost;
    const gridZ = (phase === 1 ? 1.12 : phase === 2 ? 0.12 : 0.38) + depthBoost * 1.2;

    if (layer1Ref.current) {
      layer1Ref.current.position.z = THREE.MathUtils.lerp(
        layer1Ref.current.position.z,
        heroZ,
        dt * 5.5
      );
    }
    if (layer2Ref.current) {
      layer2Ref.current.position.z = THREE.MathUtils.lerp(
        layer2Ref.current.position.z,
        gridZ,
        dt * 5.5
      );
    }
    if (mobileRef.current) {
      mobileRef.current.position.y =
        Math.sin(t * 1.2) * 0.08 - (phase === 2 ? 0.02 : 0.18);
      mobileRef.current.position.x = THREE.MathUtils.lerp(
        mobileRef.current.position.x,
        phase === 2 ? 0.55 : 1.75,
        dt * 5
      );
      mobileRef.current.position.z = THREE.MathUtils.lerp(
        mobileRef.current.position.z,
        phase === 2 ? 1.1 : 0.52,
        dt * 5
      );
      const targetScale = phase === 2 ? 1.28 : 0.96;
      mobileRef.current.scale.setScalar(
        THREE.MathUtils.lerp(mobileRef.current.scale.x, targetScale, dt * 5)
      );
    }
  });

  const phase = layerMode % 3;

  return (
    <group
      ref={groupRef}
      position={[-0.15, 0, 0]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        setHovered(false);
      }}
      onClick={handleClick}
    >
      {/* Main browser chassis */}
      <mesh>
        <boxGeometry args={[3.2, 2.05, 0.1]} />
        <meshStandardMaterial color="#071A35" metalness={0.85} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0, 0.055]}>
        <boxGeometry args={[3.22, 2.07, 0.01]} />
        <meshBasicMaterial
          color="#36D6E7"
          wireframe
          transparent
          opacity={hovered ? 0.5 : 0.22}
        />
      </mesh>

      {/* Top browser chrome bar */}
      <mesh position={[0, 0.88, 0.07]}>
        <boxGeometry args={[3.06, 0.18, 0.02]} />
        <meshStandardMaterial color="#0B2347" metalness={0.6} roughness={0.3} />
      </mesh>
      {[-1.32, -1.16, -1.0].map((x, idx) => (
        <mesh key={x} position={[x, 0.88, 0.09]}>
          <sphereGeometry args={[0.04, 12, 12]} />
          <meshBasicMaterial color={idx === 0 ? "#36D6E7" : "#F5F8FF"} />
        </mesh>
      ))}

      {/* URL address bar */}
      <mesh position={[0.15, 0.88, 0.09]}>
        <boxGeometry args={[1.65, 0.06, 0.01]} />
        <meshBasicMaterial color="#36D6E7" transparent opacity={0.35} />
      </mesh>

      {/* Floating UI hero slab */}
      <mesh ref={layer1Ref} position={[-0.35, 0.22, 0.24]}>
        <boxGeometry args={[2.1, 0.72, 0.04]} />
        <meshStandardMaterial
          color="#0B2347"
          emissive="#36D6E7"
          emissiveIntensity={phase === 0 ? 0.48 : 0.16}
          metalness={0.5}
          roughness={0.18}
          transparent
          opacity={0.92}
        />
      </mesh>

      {/* Floating UI accent cards layer */}
      <mesh ref={layer2Ref} position={[0, -0.45, 0.38]}>
        <boxGeometry args={[2.8, 0.52, 0.035]} />
        <meshStandardMaterial
          color="#071A35"
          emissive="#36D6E7"
          emissiveIntensity={phase === 1 ? 0.52 : 0.18}
          metalness={0.7}
          roughness={0.16}
          transparent
          opacity={0.88}
        />
      </mesh>

      {/* 3 mini UI blocks across bottom row */}
      {[-0.92, 0, 0.92].map((x, idx) => (
        <mesh
          key={x}
          position={[x, -0.45, phase === 1 ? 1.38 : phase === 2 ? 0.18 : 0.44]}
        >
          <boxGeometry args={[0.72, 0.34, 0.025]} />
          <meshStandardMaterial
            color="#36D6E7"
            emissive="#36D6E7"
            emissiveIntensity={layerMode % 3 === idx ? 1.05 : 0.35}
            transparent
            opacity={layerMode % 3 === idx ? 0.98 : 0.7}
          />
        </mesh>
      ))}

      {/* Companion floating mobile device frame */}
      <group ref={mobileRef} position={[1.75, -0.18, 0.52]} rotation={[0, -0.28, 0]}>
        <mesh>
          <boxGeometry args={[0.78, 1.48, 0.08]} />
          <meshStandardMaterial color="#071A35" metalness={0.9} roughness={0.18} />
        </mesh>
        <mesh position={[0, 0, 0.048]}>
          <boxGeometry args={[0.68, 1.32, 0.015]} />
          <meshStandardMaterial
            color="#0B2347"
            emissive="#36D6E7"
            emissiveIntensity={phase === 2 ? 0.65 : 0.25}
          />
        </mesh>
        <mesh position={[0, 0.3, 0.06]}>
          <boxGeometry args={[0.52, 0.28, 0.012]} />
          <meshBasicMaterial color="#36D6E7" transparent opacity={0.82} />
        </mesh>
        <mesh position={[0, -0.12, 0.06]}>
          <boxGeometry args={[0.52, 0.4, 0.012]} />
          <meshBasicMaterial color="#F5F8FF" transparent opacity={0.25} />
        </mesh>
      </group>
    </group>
  );
}
