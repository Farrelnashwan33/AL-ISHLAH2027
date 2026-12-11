"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { MasjidAlIshlah3DModel } from "./MasjidAlIshlah3DModel";

export interface SceneCameraKeyframe {
  id: string;
  label: string;
  pos: [number, number, number];
  target: [number, number, number];
  nightWeight: number;
}

export const STORY_CAMERA_KEYFRAMES: SceneCameraKeyframe[] = [
  {
    id: "scene-hero",
    label: "01 Beranda",
    pos: [12.4, 4.35, 12.6],
    target: [0.0, 2.75, -0.35],
    nightWeight: 0.2,
  },
  {
    id: "scene-architecture",
    label: "02 Arsitektur",
    pos: [-1.8, 3.25, 10.3],
    target: [-0.35, 2.55, 2.1],
    nightWeight: 0.15,
  },
  {
    id: "scene-vision",
    label: "03 Visi & Misi",
    pos: [-9.8, 2.45, 6.6],
    target: [-2.2, 5.55, -1.85],
    nightWeight: 0.35,
  },
  {
    id: "scene-programs",
    label: "04 Program",
    pos: [10.6, 7.6, 9.4],
    target: [0.35, 2.1, -0.3],
    nightWeight: 0.25,
  },
  {
    id: "scene-community",
    label: "05 Rishlah Corps",
    pos: [10.5, 2.65, 2.2],
    target: [2.75, 2.25, -0.4],
    nightWeight: 0.45,
  },
  {
    id: "scene-gallery",
    label: "06 Galeri",
    pos: [7.6, 5.1, -10.8],
    target: [-0.35, 2.6, -0.35],
    nightWeight: 0.55,
  },
  {
    id: "scene-donation",
    label: "07 Donasi",
    pos: [13.2, 3.85, 9.8],
    target: [0.0, 2.65, -0.35],
    nightWeight: 0.92,
  },
];

interface RigProps {
  scrollProgressRef: React.MutableRefObject<number>;
  paused: boolean;
  freeZoom: boolean;
  forceNight: boolean | null;
  resetSignal: number;
  nightFactorRef: React.MutableRefObject<number>;
}

function CinematicCameraAndAtmosphere({
  scrollProgressRef,
  paused,
  freeZoom,
  forceNight,
  resetSignal,
  nightFactorRef,
  isMobile,
}: RigProps & { isMobile: boolean }) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const userInteractingRef = useRef(false);
  const manualOverrideRef = useRef(false);
  const lastScrollProgressRef = useRef(0);
  const lastResetRef = useRef(resetSignal);

  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight>(null);

  const { camera, scene } = useThree();

  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const desiredTarget = useMemo(() => new THREE.Vector3(), []);
  const dayBg = useMemo(() => new THREE.Color("#0b2e24"), []);
  const nightBg = useMemo(() => new THREE.Color("#071512"), []);
  const currentBg = useMemo(() => new THREE.Color("#0b2e24"), []);
  const daySun = useMemo(() => new THREE.Color("#fff5df"), []);
  const nightSun = useMemo(() => new THREE.Color("#e8c382"), []);

  // Re-engage smooth choreography when Reset Camera is pressed
  useEffect(() => {
    if (resetSignal !== lastResetRef.current) {
      lastResetRef.current = resetSignal;
      manualOverrideRef.current = false;
    }
  }, [resetSignal]);

  useFrame((_, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    const totalSegments = STORY_CAMERA_KEYFRAMES.length - 1;
    const rawProgress = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);

    // If user scrolls meaningfully, smoothly return control to the cinematic scroll path
    if (Math.abs(rawProgress - lastScrollProgressRef.current) > 0.0025) {
      manualOverrideRef.current = false;
      lastScrollProgressRef.current = rawProgress;
    }

    const scaled = rawProgress * totalSegments;
    const idxA = Math.min(Math.floor(scaled), totalSegments - 1);
    const idxB = Math.min(idxA + 1, totalSegments);
    const localT = THREE.MathUtils.smoothstep(scaled - idxA, 0, 1);

    const kfA = STORY_CAMERA_KEYFRAMES[idxA];
    const kfB = STORY_CAMERA_KEYFRAMES[idxB];

    desiredPos.set(
      THREE.MathUtils.lerp(kfA.pos[0], kfB.pos[0], localT),
      THREE.MathUtils.lerp(kfA.pos[1], kfB.pos[1], localT),
      THREE.MathUtils.lerp(kfA.pos[2], kfB.pos[2], localT)
    );
    desiredTarget.set(
      THREE.MathUtils.lerp(kfA.target[0], kfB.target[0], localT),
      THREE.MathUtils.lerp(kfA.target[1], kfB.target[1], localT),
      THREE.MathUtils.lerp(kfA.target[2], kfB.target[2], localT)
    );

    const targetNight =
      forceNight === true
        ? 1
        : forceNight === false
        ? 0.08
        : THREE.MathUtils.lerp(kfA.nightWeight, kfB.nightWeight, localT);

    nightFactorRef.current = THREE.MathUtils.lerp(
      nightFactorRef.current,
      targetNight,
      clampedDelta * 3.2
    );

    // Smooth atmospheric background, fog & sun transition
    currentBg.lerpColors(dayBg, nightBg, nightFactorRef.current);
    if (scene.background instanceof THREE.Color) {
      scene.background.copy(currentBg);
    }
    if (scene.fog instanceof THREE.Fog) {
      scene.fog.color.copy(currentBg);
    }
    if (keyLightRef.current) {
      keyLightRef.current.intensity = THREE.MathUtils.lerp(
        2.35,
        0.95,
        nightFactorRef.current
      );
      keyLightRef.current.color.lerpColors(daySun, nightSun, nightFactorRef.current);
    }
    if (hemiLightRef.current) {
      hemiLightRef.current.intensity = THREE.MathUtils.lerp(
        0.85,
        0.38,
        nightFactorRef.current
      );
    }

    const controls = controlsRef.current;
    if (!controls) return;

    // Interpolate camera toward ScrollTrigger keyframe unless user manually orbited
    if (!userInteractingRef.current && !manualOverrideRef.current) {
      const lerpAlpha = 1 - Math.exp(-clampedDelta * 4.2);
      camera.position.lerp(desiredPos, lerpAlpha);
      controls.target.lerp(desiredTarget, lerpAlpha);
    }
    controls.update();
  });

  return (
    <>
      <color attach="background" args={["#0b2e24"]} />
      <fog attach="fog" args={["#0b2e24", 19, 48]} />

      {/* Realistic Architectural Lighting Setup */}
      <hemisphereLight
        ref={hemiLightRef}
        args={["#d9efe5", "#13241e", 0.8]}
      />
      <directionalLight
        ref={keyLightRef}
        position={[14, 18, 12]}
        intensity={2.2}
        color="#fff5df"
        castShadow={!isMobile}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={2}
        shadow-camera-far={44}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={15}
        shadow-camera-bottom={-8}
        shadow-bias={-0.0004}
      />
      {/* Cool Emerald Rim Light to Sculpt Granite Edges */}
      <directionalLight
        position={[-12, 8, -10]}
        intensity={0.78}
        color="#34d399"
      />

      {/* Procedural Architectural Reflection Environment (Zero External Network Dependency) */}
      <Environment resolution={isMobile ? 64 : 256}>
        <group rotation={[-Math.PI / 3, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={1.9}
            color="#f8faf5"
            position={[0, 8, -6]}
            scale={[14, 6, 1]}
          />
          <Lightformer
            form="ring"
            intensity={1.1}
            color="#c8a96b"
            position={[8, 4, 6]}
            scale={6}
          />
          <Lightformer
            form="rect"
            intensity={0.85}
            color="#10b981"
            position={[-9, 3, -5]}
            scale={[10, 4, 1]}
          />
        </group>
      </Environment>

      {/* Soft Architectural Ground Ambient Occlusion Contact Shadows (baked once for 60fps mobile scroll) */}
      {!isMobile && (
        <ContactShadows
          position={[0, 0.03, 0]}
          opacity={0.58}
          scale={24}
          blur={2.1}
          far={9}
          frames={1}
          resolution={512}
          color="#04120e"
        />
      )}

      <MasjidAlIshlah3DModel paused={paused} nightFactorRef={nightFactorRef} />

      <OrbitControls
        ref={controlsRef}
        makeDefault
        enabled={!isMobile || freeZoom}
        enableDamping
        dampingFactor={0.055}
        enablePan={false}
        enableZoom={freeZoom}
        rotateSpeed={0.62}
        zoomSpeed={0.75}
        minDistance={6.4}
        maxDistance={23.5}
        minPolarAngle={0.22}
        maxPolarAngle={Math.PI / 2 - 0.06}
        autoRotate={!paused && !userInteractingRef.current}
        autoRotateSpeed={0.32}
        onStart={() => {
          userInteractingRef.current = true;
          manualOverrideRef.current = true;
        }}
        onEnd={() => {
          userInteractingRef.current = false;
        }}
      />
    </>
  );
}

interface FullscreenMasjidCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  paused: boolean;
  freeZoom: boolean;
  forceNight: boolean | null;
  resetSignal: number;
  className?: string;
}

export function FullscreenMasjidCanvas({
  scrollProgressRef,
  paused,
  freeZoom,
  forceNight,
  resetSignal,
  className = "fixed inset-0 z-0 h-[100dvh] w-[100vw]",
}: FullscreenMasjidCanvasProps) {
  const [webglReady, setWebglReady] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const nightFactorRef = useRef(0.2);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const onResize = () => setIsMobile(window.innerWidth < 768);
    const onVisChange = () => setTabHidden(document.visibilityState === "hidden");
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisChange);

    try {
      const c = document.createElement("canvas");
      const gl =
        c.getContext("webgl2") ||
        c.getContext("webgl") ||
        c.getContext("experimental-webgl");
      if (!gl) setWebglReady(false);
    } catch {
      setWebglReady(false);
    }

    return () => {
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisChange);
    };
  }, []);

  if (!webglReady) {
    return (
      <div className={`${className} overflow-hidden bg-[#06382a]`}>
        <img
          src="/images/masjid-eksterior.jpg"
          alt="Fasad asli Masjid Al-Ishlah Soreang Indah"
          className="h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#051a14] via-[#063528]/55 to-[#063528]/40" />
      </div>
    );
  }

  return (
    <div
      className={className}
      style={{
        touchAction: isMobile && !freeZoom ? "pan-y" : "none",
        pointerEvents: isMobile && !freeZoom ? "none" : "auto",
      }}
    >
      <Canvas
        frameloop={tabHidden ? "never" : "always"}
        shadows={!isMobile}
        dpr={isMobile ? [0.85, 1] : [1, 1.75]}
        camera={{ position: [12.4, 4.35, 12.6], fov: isMobile ? 46 : 38, near: 0.2, far: 120 }}
        gl={{
          antialias: !isMobile,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
          powerPreference: "high-performance",
        }}
        aria-label="Lingkungan 3D interaktif Masjid Al-Ishlah Soreang Indah"
      >
        <Suspense fallback={null}>
          <CinematicCameraAndAtmosphere
            scrollProgressRef={scrollProgressRef}
            paused={paused}
            freeZoom={freeZoom}
            forceNight={forceNight}
            resetSignal={resetSignal}
            nightFactorRef={nightFactorRef}
            isMobile={isMobile}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
