"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { ServiceObjectProps } from "./Website3DObject";

const NODES: Array<{ id: string; label: string; pos: [number, number, number] }> = [
  { id: "trigger", label: "Trigger: Form / Event Intake", pos: [-1.7, 0.65, 0] },
  { id: "router", label: "Router: Rule & Validation Engine", pos: [-0.55, 0, 0.35] },
  { id: "crm", label: "Action: CRM Record Sync", pos: [0.65, 0.78, -0.2] },
  { id: "notify", label: "Action: Alert & Notification", pos: [0.65, -0.78, 0.2] },
  { id: "done", label: "Output: Monitored Audit Log", pos: [1.75, 0, -0.1] },
];

const EDGES: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [1, 3],
  [2, 4],
  [3, 4],
];

export default function Automation3DObject({ onInteract }: ServiceObjectProps) {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRefs = useRef<Array<THREE.Mesh | null>>([]);
  const { pointer } = useThree();
  const [selected, setSelected] = useState<number>(1);

  const curves = useMemo(
    () =>
      EDGES.map(([a, b]) => {
        const p1 = new THREE.Vector3(...NODES[a].pos);
        const p2 = new THREE.Vector3(...NODES[b].pos);
        const mid = p1.clone().lerp(p2, 0.5).add(new THREE.Vector3(0, 0.28, 0.25));
        return new THREE.QuadraticBezierCurve3(p1, mid, p2);
      }),
    []
  );

  const tubeGeos = useMemo(
    () => curves.map((curve) => new THREE.TubeGeometry(curve, 24, 0.022, 8, false)),
    [curves]
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.45 + Math.sin(t * 0.28) * 0.1,
        dt * 3.5
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.24,
        dt * 3.5
      );
    }

    curves.forEach((curve, i) => {
      const mesh = pulseRefs.current[i];
      if (!mesh) return;
      const u = (t * 0.45 + i * 0.21) % 1;
      const pt = curve.getPointAt(u);
      mesh.position.copy(pt);
    });
  });

  return (
    <group ref={groupRef}>
      {/* Connecting glowing workflow tubes */}
      {tubeGeos.map((geo, i) => {
        const [a, b] = EDGES[i];
        const active = a === selected || b === selected;
        return (
          <mesh key={i} geometry={geo}>
            <meshStandardMaterial
              color={active ? "#36D6E7" : "#F5F8FF"}
              emissive="#36D6E7"
              emissiveIntensity={active ? 1.1 : 0.22}
              transparent
              opacity={active ? 0.95 : 0.35}
            />
          </mesh>
        );
      })}

      {/* Animated data particles traveling along workflow paths */}
      {EDGES.map((_, i) => (
        <mesh
          key={`pulse-${i}`}
          ref={(el) => {
            pulseRefs.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.075, 14, 14]} />
          <meshBasicMaterial color="#F5F8FF" />
        </mesh>
      ))}

      {/* Clickable workflow nodes */}
      {NODES.map((node, i) => {
        const isSelected = selected === i;
        return (
          <group
            key={node.id}
            position={node.pos}
            onClick={(e) => {
              e.stopPropagation();
              setSelected(i);
              onInteract?.(node.label);
            }}
          >
            <mesh>
              <octahedronGeometry args={[isSelected ? 0.34 : 0.26, 0]} />
              <meshStandardMaterial
                color={isSelected ? "#36D6E7" : "#0B2347"}
                emissive="#36D6E7"
                emissiveIntensity={isSelected ? 0.95 : 0.28}
                metalness={0.85}
                roughness={0.18}
              />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[isSelected ? 0.48 : 0.38, 0.015, 12, 48]} />
              <meshBasicMaterial
                color="#36D6E7"
                transparent
                opacity={isSelected ? 0.95 : 0.35}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
