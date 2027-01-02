"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Line } from "@react-three/drei";
import * as THREE from "three";
import { ArrowUpRight } from "lucide-react";
import { SERVICE_3D_ITEMS, type Service3DItem } from "@/data/services3d";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";

function ConstellationScene({
  selectedId,
  hoveredId,
  onSelect,
  onHover,
}: {
  selectedId: string;
  hoveredId: string | null;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}) {
  const coreRef = useRef<THREE.Mesh>(null);
  const { camera, pointer } = useThree();

  const nodePositions = useMemo(() => {
    const map: Record<string, [number, number, number]> = {};
    const total = SERVICE_3D_ITEMS.length;
    SERVICE_3D_ITEMS.forEach((item, i) => {
      const angle = (i / total) * Math.PI * 2 - Math.PI / 2;
      const radius = i % 2 === 0 ? 2.55 : 2.15;
      const yOffset = Math.sin(angle * 2) * 0.45;
      map[item.id] = [
        Math.cos(angle) * radius,
        yOffset,
        Math.sin(angle) * radius * 0.72,
      ];
    });
    return map;
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.25;
      coreRef.current.rotation.x = Math.sin(t * 0.35) * 0.18;
    }

    const focusPos = nodePositions[hoveredId || selectedId];
    const targetX = (focusPos ? focusPos[0] * 0.22 : 0) + pointer.x * 0.35;
    const targetY = (focusPos ? focusPos[1] * 0.28 : 0.4) + pointer.y * 0.22 + 0.5;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, dt * 2.4);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, dt * 2.4);
    camera.lookAt(0, 0, 0);
  });

  return (
    <group>
      {/* Central GROMIGHTY hexagonal core */}
      <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.2}>
        <mesh ref={coreRef}>
          <cylinderGeometry args={[0.58, 0.58, 0.24, 6]} />
          <meshStandardMaterial
            color="#071A35"
            emissive="#36D6E7"
            emissiveIntensity={0.75}
            metalness={0.92}
            roughness={0.16}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.92, 0.015, 12, 64]} />
          <meshBasicMaterial color="#36D6E7" transparent opacity={0.5} />
        </mesh>
      </Float>

      {/* Connecting glowing cyan paths + 9 interactive service nodes */}
      {SERVICE_3D_ITEMS.map((item) => {
        const pos = nodePositions[item.id];
        const isActive = item.id === selectedId || item.id === hoveredId;

        return (
          <group key={item.id}>
            <Line
              points={[[0, 0, 0], pos]}
              color={isActive ? "#36D6E7" : "#F5F8FF"}
              transparent
              opacity={isActive ? 0.92 : 0.16}
              lineWidth={isActive ? 2 : 1}
            />

            <group
              position={pos}
              onPointerOver={(e) => {
                e.stopPropagation();
                onHover(item.id);
              }}
              onPointerOut={(e) => {
                e.stopPropagation();
                onHover(null);
              }}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(item.id);
                onHover(null);
              }}
            >
              {/* Generous invisible hit sphere for accurate clicking */}
              <mesh visible={false}>
                <sphereGeometry args={[0.48, 8, 8]} />
                <meshBasicMaterial transparent opacity={0} />
              </mesh>
              <mesh>
                <octahedronGeometry args={[isActive ? 0.3 : 0.21, 0]} />
                <meshStandardMaterial
                  color={isActive ? "#36D6E7" : "#0B2347"}
                  emissive="#36D6E7"
                  emissiveIntensity={isActive ? 1.25 : 0.35}
                  metalness={0.85}
                  roughness={0.18}
                />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry
                  args={[isActive ? 0.42 : 0.31, 0.012, 10, 32]}
                />
                <meshBasicMaterial
                  color="#36D6E7"
                  transparent
                  opacity={isActive ? 0.9 : 0.3}
                />
              </mesh>
            </group>
          </group>
        );
      })}
    </group>
  );
}

export function CapabilityConstellation() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedId, setSelectedId] = useState<string>(SERVICE_3D_ITEMS[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const isMobile = useMediaQuery("(max-width: 767px)");
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Detail panel always stays locked to selectedId so stray mouseovers never hijack it
  const selectedItem: Service3DItem =
    SERVICE_3D_ITEMS.find((item) => item.id === selectedId) ??
    SERVICE_3D_ITEMS[0];
  const hoveredItem: Service3DItem | null =
    hoveredId && hoveredId !== selectedId
      ? (SERVICE_3D_ITEMS.find((item) => item.id === hoveredId) ?? null)
      : null;

  return (
    <section
      ref={sectionRef}
      id="constellation"
      className="relative overflow-hidden border-t border-[#F5F8FF]/8 bg-[#071A35] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <SectionHeader
          eyebrow="GROMIGHTY Capability Constellation"
          title="One intelligence core. Nine connected disciplines."
          description="Hover or click any orbital node in the 3D constellation to illuminate its pathway and inspect how each capability plugs into your wider business ecosystem."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Interactive 3D Constellation Stage */}
          <div className="relative h-[320px] overflow-hidden border border-[#36D6E7]/28 bg-[#040F20] sm:h-[420px] md:h-[520px] lg:col-span-8">
            <div
              aria-hidden="true"
              className="cyan-radial-glow pointer-events-none absolute inset-0 m-auto h-[500px] w-[500px] opacity-60"
            />
            {!reduced ? (
              <Canvas
                frameloop={isVisible ? "always" : "never"}
                dpr={isMobile ? [1, 1.25] : [1, 1.75]}
                camera={{ position: [0, 0.9, isMobile ? 7.6 : 6.4], fov: 44 }}
                className="h-full w-full cursor-pointer touch-pan-y"
              >
                <ambientLight intensity={0.4} color="#F5F8FF" />
                <pointLight position={[0, 4, 4]} intensity={5} color="#36D6E7" />
                <pointLight position={[0, -3, -3]} intensity={2.5} color="#F5F8FF" />
                <ConstellationScene
                  selectedId={selectedId}
                  hoveredId={hoveredId}
                  onSelect={setSelectedId}
                  onHover={setHoveredId}
                />
              </Canvas>
            ) : (
              <div className="flex h-full items-center justify-center p-8 text-center text-sm text-[#F5F8FF]/60">
                3D constellation paused for Reduced Motion. Use the node list to explore every service.
              </div>
            )}

            <div className="pointer-events-none absolute left-4 top-4 flex flex-wrap items-center gap-2">
              <span className="border border-[#36D6E7]/35 bg-[#040F20]/82 px-3 py-1.5 font-display text-[10px] uppercase tracking-[0.18em] text-[#36D6E7]">
                Core Node · GROMIGHTY
              </span>
              {hoveredItem && (
                <span className="border border-[#F5F8FF]/20 bg-[#071A35]/90 px-3 py-1.5 font-display text-[10px] uppercase tracking-[0.16em] text-[#F5F8FF]/85">
                  Hovering: {hoveredItem.index} {hoveredItem.shortLabel}
                </span>
              )}
            </div>
          </div>

          {/* Right detail & quick node selector */}
          <div className="flex flex-col justify-between border border-[#F5F8FF]/12 bg-[#040F20]/65 p-7 md:p-8 lg:col-span-4">
            <div>
              <span className="font-display text-[11px] uppercase tracking-[0.2em] text-[#36D6E7]">
                Node {selectedItem.index} · {selectedItem.category}
              </span>
              <h3 className="font-heading mt-3 text-2xl font-medium tracking-[-0.02em] text-[#F5F8FF]">
                {selectedItem.title}
              </h3>
              <p className="mt-3 text-[14px] leading-[1.68] text-[#F5F8FF]/68">
                {selectedItem.description}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-2 border-t border-[#F5F8FF]/10 pt-5 min-[420px]:grid-cols-3">
                {SERVICE_3D_ITEMS.map((item) => {
                  const active = item.id === selectedItem.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setSelectedId(item.id);
                        setHoveredId(null);
                      }}
                      className={cn(
                        "min-h-[42px] border px-2.5 py-2 text-[10px] font-medium uppercase tracking-[0.12em] transition-colors",
                        active
                          ? "border-[#36D6E7] bg-[#36D6E7]/15 text-[#36D6E7]"
                          : "border-[#F5F8FF]/12 text-[#F5F8FF]/58 hover:border-[#36D6E7]/50 hover:text-[#F5F8FF]"
                      )}
                    >
                      {item.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-2.5">
              <Link
                href={`/contact?service=${encodeURIComponent(selectedItem.ctaService)}`}
                className="inline-flex items-center justify-center gap-2 bg-[#36D6E7] px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#040F20] transition-colors hover:bg-[#F5F8FF]"
              >
                Enquire: {selectedItem.shortLabel}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={`/services/${selectedItem.routeSlug}`}
                className="inline-flex items-center justify-center border border-[#F5F8FF]/18 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5F8FF]/85 transition-colors hover:border-[#36D6E7] hover:text-[#36D6E7]"
              >
                View Category Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
