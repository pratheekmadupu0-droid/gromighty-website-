"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { ServiceObjectProps } from "./Website3DObject";

const MODES = [
  "Knowledge Retrieval Mode",
  "Tool Execution Mode",
  "Human Escalation Guardrail",
];

export default function AIAgent3DObject({ onInteract }: ServiceObjectProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();
  const [mode, setMode] = useState(0);

  const nodes = useMemo(() => {
    const arr: THREE.Vector3[] = [];
    const count = 18;
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.48;
      arr.push(
        new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.cos(phi),
          r * Math.sin(phi) * Math.sin(theta)
        )
      );
    }
    return arr;
  }, []);

  const lineGeometry = useMemo(() => {
    const points: THREE.Vector3[] = [];
    nodes.forEach((a, i) => {
      // Connect to center
      points.push(a, new THREE.Vector3(0, 0, 0));
      // Connect to nearby peers
      nodes.forEach((b, j) => {
        if (j > i && a.distanceTo(b) < 1.38) {
          points.push(a, b);
        }
      });
    });
    return new THREE.BufferGeometry().setFromPoints(points);
  }, [nodes]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y += dt * (0.16 + mode * 0.06);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        pointer.y * 0.3,
        dt * 3.5
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        pointer.x * 0.14,
        dt * 3.5
      );
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.4;
      ring1Ref.current.rotation.x = Math.PI * 0.35;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -t * 0.32;
      ring2Ref.current.rotation.x = Math.PI * 0.65;
    }
  });

  return (
    <group
      ref={groupRef}
      onClick={() => {
        const next = (mode + 1) % MODES.length;
        setMode(next);
        onInteract?.(MODES[next]);
      }}
    >
      {/* Neural intelligence core */}
      <mesh>
        <icosahedronGeometry args={[0.56, 1]} />
        <meshStandardMaterial
          color="#071A35"
          emissive="#36D6E7"
          emissiveIntensity={0.6 + mode * 0.25}
          metalness={0.9}
          roughness={0.14}
          flatShading
        />
      </mesh>
      <mesh scale={1.03}>
        <icosahedronGeometry args={[0.56, 1]} />
        <meshBasicMaterial color="#36D6E7" wireframe transparent opacity={0.5} />
      </mesh>

      {/* Neural network connection lines */}
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#36D6E7" transparent opacity={0.34} />
      </lineSegments>

      {/* Outer neural nodes */}
      {nodes.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[idx % 3 === 0 ? 0.095 : 0.06, 14, 14]} />
          <meshStandardMaterial
            color={idx % 3 === 0 ? "#36D6E7" : "#F5F8FF"}
            emissive="#36D6E7"
            emissiveIntensity={idx % 3 === 0 ? 1.1 : 0.4}
          />
        </mesh>
      ))}

      {/* Orbital pulse rings */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[1.95, 0.012, 12, 96]} />
        <meshBasicMaterial color="#36D6E7" transparent opacity={0.55} />
      </mesh>
      <mesh ref={ring2Ref}>
        <torusGeometry args={[1.72, 0.01, 12, 96]} />
        <meshBasicMaterial color="#F5F8FF" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}
