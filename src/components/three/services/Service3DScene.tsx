"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import type { Service3DId } from "@/data/services3d";
import { SceneErrorBoundary } from "../SceneErrorBoundary";
import Website3DObject from "./Website3DObject";
import Automation3DObject from "./Automation3DObject";
import AIAgent3DObject from "./AIAgent3DObject";
import CRM3DObject from "./CRM3DObject";
import VoiceAI3DObject from "./VoiceAI3DObject";
import SEO3DObject from "./SEO3DObject";
import MobileApp3DObject from "./MobileApp3DObject";
import LeadGeneration3DObject from "./LeadGeneration3DObject";
import BusinessProfile3DObject from "./BusinessProfile3DObject";

interface Service3DSceneProps {
  activeId: Service3DId;
  isActive: boolean;
  isMobile?: boolean;
  onInteract?: (label: string) => void;
}

function ActiveObject({
  activeId,
  onInteract,
}: {
  activeId: Service3DId;
  onInteract?: (label: string) => void;
}) {
  switch (activeId) {
    case "website":
      return <Website3DObject onInteract={onInteract} />;
    case "automation":
      return <Automation3DObject onInteract={onInteract} />;
    case "ai-agent":
      return <AIAgent3DObject onInteract={onInteract} />;
    case "crm":
      return <CRM3DObject onInteract={onInteract} />;
    case "voice-ai":
      return <VoiceAI3DObject onInteract={onInteract} />;
    case "seo":
      return <SEO3DObject onInteract={onInteract} />;
    case "mobile-app":
      return <MobileApp3DObject onInteract={onInteract} />;
    case "lead-gen":
      return <LeadGeneration3DObject onInteract={onInteract} />;
    case "gbp":
      return <BusinessProfile3DObject onInteract={onInteract} />;
  }
}

export default function Service3DScene({
  activeId,
  isActive,
  isMobile = false,
  onInteract,
}: Service3DSceneProps) {
  return (
    <SceneErrorBoundary>
      <Canvas
        frameloop={isActive ? "always" : "never"}
        dpr={isMobile ? [1, 1.25] : [1, 1.75]}
        camera={{ position: [0, 0.2, isMobile ? 6.4 : 5.4], fov: 40 }}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (event) => {
            event.preventDefault();
          });
        }}
        className="h-full w-full cursor-pointer touch-pan-y"
      >
      <ambientLight intensity={0.4} color="#F5F8FF" />
      <directionalLight position={[5, 5, 5]} intensity={1.6} color="#F5F8FF" />
      <pointLight
        position={[-4, 2, 4]}
        intensity={5}
        distance={14}
        color="#36D6E7"
      />
      <pointLight
        position={[4, -2, -2]}
        intensity={3}
        distance={12}
        color="#36D6E7"
      />

      <Environment resolution={128} frames={1}>
        <Lightformer
          form="ring"
          intensity={2}
          color="#36D6E7"
          scale={7}
          position={[0, 4, 3]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.3}
          color="#F5F8FF"
          scale={[8, 2, 1]}
          position={[4, -2, 3]}
          rotation={[0, -Math.PI / 3, 0]}
        />
      </Environment>

      <Suspense fallback={null}>
        <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.22}>
          <group scale={isMobile ? 0.84 : 1}>
            <ActiveObject key={activeId} activeId={activeId} onInteract={onInteract} />
          </group>
        </Float>
      </Suspense>
    </Canvas>
    </SceneErrorBoundary>
  );
}
