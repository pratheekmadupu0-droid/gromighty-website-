"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import { ArrowUpRight, Check, X } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SceneErrorBoundary } from "@/components/three/SceneErrorBoundary";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";

interface BuilderOption {
  id: string;
  label: string;
  serviceParam: string;
  role: string;
  position: [number, number, number];
}

const BUILDER_OPTIONS: BuilderOption[] = [
  {
    id: "website",
    label: "Website",
    serviceParam: "Premium Website Design & Development",
    role: "Captures brand authority & inbound enquiries",
    position: [-2.1, 0.9, 0],
  },
  {
    id: "automation",
    label: "Automation",
    serviceParam: "Business Process Automation",
    role: "Routes tasks, alerts & handoffs automatically",
    position: [-0.85, -0.75, 0.45],
  },
  {
    id: "crm",
    label: "CRM",
    serviceParam: "Custom CRM Development",
    role: "Centralises leads, stages & follow-up history",
    position: [0.0, 1.05, -0.25],
  },
  {
    id: "ai-agent",
    label: "AI Agent",
    serviceParam: "Intelligent AI Agent Development",
    role: "Qualifies intent & supports workflows 24/7",
    position: [1.05, -0.65, 0.35],
  },
  {
    id: "voice-ai",
    label: "Voice AI",
    serviceParam: "AI Voice Agent Development",
    role: "Handles inbound calls & scheduling reminders",
    position: [2.15, 0.8, 0],
  },
  {
    id: "seo",
    label: "SEO",
    serviceParam: "Search Engine Optimisation (SEO)",
    role: "Strengthens organic search discoverability",
    position: [0.0, -1.25, -0.35],
  },
];

function EcosystemScene({ selectedIds }: { selectedIds: string[] }) {
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (coreRef.current) {
      coreRef.current.rotation.y = state.clock.getElapsedTime() * 0.4;
      coreRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.3) * 0.2;
    }
  });

  const activeNodes = useMemo(
    () => BUILDER_OPTIONS.filter((o) => selectedIds.includes(o.id)),
    [selectedIds]
  );

  // Build mesh connections between selected services + central core
  const pairEdges = useMemo(() => {
    const edges: Array<[[number, number, number], [number, number, number]]> = [];
    for (let i = 0; i < activeNodes.length; i++) {
      edges.push([[0, 0, 0], activeNodes[i].position]);
      if (i < activeNodes.length - 1) {
        edges.push([activeNodes[i].position, activeNodes[i + 1].position]);
      }
    }
    return edges;
  }, [activeNodes]);

  return (
    <group>
      {/* Central hub */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.38 + activeNodes.length * 0.025, 0]} />
        <meshStandardMaterial
          color="#071A35"
          emissive="#36D6E7"
          emissiveIntensity={0.35 + activeNodes.length * 0.14}
          metalness={0.9}
          roughness={0.18}
        />
      </mesh>

      {/* Active connecting energy edges */}
      {pairEdges.map(([a, b], idx) => (
        <Line
          key={idx}
          points={[a, b]}
          color="#36D6E7"
          transparent
          opacity={0.78}
          lineWidth={1.6}
        />
      ))}

      {/* All 6 service node anchors */}
      {BUILDER_OPTIONS.map((opt) => {
        const active = selectedIds.includes(opt.id);
        return (
          <group key={opt.id} position={opt.position}>
            <mesh>
              <octahedronGeometry args={[active ? 0.26 : 0.15, 0]} />
              <meshStandardMaterial
                color={active ? "#36D6E7" : "#0B2347"}
                emissive="#36D6E7"
                emissiveIntensity={active ? 1.1 : 0.15}
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>
            {active && (
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.38, 0.015, 10, 36]} />
                <meshBasicMaterial color="#36D6E7" transparent opacity={0.85} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

export function InteractiveSolutionBuilder() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "website",
    "automation",
    "crm",
  ]);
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

  const toggle = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedOptions = useMemo(
    () => BUILDER_OPTIONS.filter((o) => selectedIds.includes(o.id)),
    [selectedIds]
  );
  const queryServices = useMemo(
    () =>
      selectedOptions.length > 0
        ? selectedOptions
            .map((o) => encodeURIComponent(o.serviceParam))
            .join(",")
        : "",
    [selectedOptions]
  );

  return (
    <section
      ref={sectionRef}
      id="ecosystem-builder"
      className="relative overflow-hidden border-t border-[#F5F8FF]/8 bg-[#040F20] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <SectionHeader
          eyebrow="Interactive Solution Builder"
          title="Build your business ecosystem."
          description="Select the capabilities you need and watch them assemble into a connected operational network. Use your selection to request a tailored custom proposal."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Controls + Selected summary */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-display text-[11px] uppercase tracking-[0.2em] text-[#36D6E7]">
                Select Capabilities ({selectedIds.length} active)
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 min-[390px]:grid-cols-2">
                {BUILDER_OPTIONS.map((opt) => {
                  const active = selectedIds.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => toggle(opt.id)}
                      aria-pressed={active}
                      className={cn(
                        "flex flex-col items-start justify-between border p-4 text-left transition-all duration-300",
                        active
                          ? "border-[#36D6E7] bg-[#0B2347]"
                          : "border-[#F5F8FF]/12 bg-[#071A35]/40 hover:border-[#F5F8FF]/30"
                      )}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span className="font-heading text-base font-medium text-[#F5F8FF]">
                          {opt.label}
                        </span>
                        <span
                          className={cn(
                            "inline-flex h-5 w-5 items-center justify-center border",
                            active
                              ? "border-[#36D6E7] bg-[#36D6E7] text-[#040F20]"
                              : "border-[#F5F8FF]/20"
                          )}
                        >
                          {active && <Check className="h-3.5 w-3.5" />}
                        </span>
                      </div>
                      <span className="mt-2.5 text-[12px] leading-[1.45] text-[#F5F8FF]/58">
                        {opt.role}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 border border-[#F5F8FF]/12 bg-[#071A35]/55 p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="font-display text-[10px] uppercase tracking-[0.2em] text-[#36D6E7]">
                  Ecosystem Summary
                </p>
                <span className="font-display text-[10px] uppercase tracking-[0.16em] text-[#F5F8FF]/60">
                  {selectedOptions.length}{" "}
                  {selectedOptions.length === 1 ? "service" : "services"} selected
                </span>
              </div>

              {selectedOptions.length === 0 ? (
                <p className="mt-3 text-[13px] leading-[1.65] text-[#F5F8FF]/62">
                  Select at least one capability above to visualise how GROMIGHTY
                  connects your stack.
                </p>
              ) : (
                <div className="mt-4 flex flex-wrap gap-2">
                  {selectedOptions.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => toggle(opt.id)}
                      aria-label={`Remove ${opt.label}`}
                      className="inline-flex items-center gap-1.5 border border-[#36D6E7]/50 bg-[#36D6E7]/12 px-2.5 py-1.5 text-[11px] font-medium text-[#F5F8FF] transition-colors hover:border-[#36D6E7] hover:bg-[#36D6E7]/22"
                    >
                      <span>{opt.label}</span>
                      <X className="h-3 w-3 text-[#36D6E7]" />
                    </button>
                  ))}
                </div>
              )}

              <p className="mt-3 text-[12px] leading-[1.55] text-[#F5F8FF]/52">
                All integrations and deliverables depend on your agreed project
                scope.
              </p>

              <Link
                href={queryServices ? `/contact?services=${queryServices}` : "/contact"}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 bg-[#36D6E7] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#040F20] transition-colors hover:bg-[#F5F8FF]"
              >
                Request a Custom Proposal
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Live 3D Ecosystem Visualization */}
          <div className="relative h-[300px] overflow-hidden border border-[#36D6E7]/28 bg-[#071A35]/45 sm:h-[400px] md:h-[480px] lg:col-span-7">
            <div
              aria-hidden="true"
              className="hairline-grid pointer-events-none absolute inset-0 opacity-35"
            />
            <div
              aria-hidden="true"
              className="cyan-radial-glow pointer-events-none absolute inset-0 m-auto h-[420px] w-[420px] opacity-65"
            />
            {!reduced ? (
              <SceneErrorBoundary>
                <Canvas
                  frameloop={isVisible ? "always" : "never"}
                  dpr={isMobile ? [1, 1.25] : [1, 1.75]}
                  camera={{ position: [0, 0, isMobile ? 7.2 : 6.1], fov: 44 }}
                  className="h-full w-full touch-pan-y"
                >
                  <ambientLight intensity={0.45} color="#F5F8FF" />
                  <pointLight position={[3, 3, 4]} intensity={5} color="#36D6E7" />
                  <pointLight position={[-3, -2, 2]} intensity={2.5} color="#F5F8FF" />
                  <EcosystemScene selectedIds={selectedIds} />
                </Canvas>
              </SceneErrorBoundary>
            ) : (
              <div className="flex h-full items-center justify-center p-8 text-center text-sm text-[#F5F8FF]/60">
                3D ecosystem preview paused for Reduced Motion.
              </div>
            )}
            <div className="pointer-events-none absolute bottom-4 left-4 border border-[#F5F8FF]/15 bg-[#040F20]/82 px-3 py-1.5 font-display text-[10px] uppercase tracking-[0.18em] text-[#36D6E7]">
              {selectedIds.length} Connected Nodes
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
