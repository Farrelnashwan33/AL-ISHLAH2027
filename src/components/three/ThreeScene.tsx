"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { MasjidAlIshlah3DModel } from "./MasjidAlIshlah3DModel";

export type ThreeSceneVariant =
  | "profil"
  | "program"
  | "dakwah"
  | "rishlah"
  | "galeri"
  | "jadwal"
  | "donasi"
  | "kontak";

interface VariantKeyframe {
  pos: [number, number, number];
  target: [number, number, number];
  nightWeight: number;
}

interface VariantConfig {
  dayBgHex: string;
  nightBgHex: string;
  keyframes: VariantKeyframe[];
}

const VARIANT_CONFIGS: Record<ThreeSceneVariant, VariantConfig> = {
  profil: {
    dayBgHex: "#092d22",
    nightBgHex: "#051611",
    keyframes: [
      { pos: [-1.4, 3.3, 10.6], target: [-0.2, 2.5, 1.8], nightWeight: 0.18 },
      { pos: [-6.8, 2.9, 8.4], target: [-0.8, 2.7, 0.8], nightWeight: 0.28 },
      { pos: [-9.6, 2.5, 6.2], target: [-2.2, 5.4, -1.8], nightWeight: 0.48 },
      { pos: [11.8, 4.4, 11.2], target: [0.0, 2.6, -0.3], nightWeight: 0.78 },
    ],
  },
  program: {
    dayBgHex: "#082b20",
    nightBgHex: "#051712",
    keyframes: [
      { pos: [10.8, 7.4, 9.8], target: [0.2, 2.3, -0.3], nightWeight: 0.22 },
      { pos: [9.8, 3.2, 3.8], target: [1.8, 2.4, -0.2], nightWeight: 0.36 },
      { pos: [-3.8, 3.8, 9.8], target: [-0.2, 2.6, 0.6], nightWeight: 0.54 },
      { pos: [12.4, 4.9, 9.6], target: [0.1, 2.8, -0.3], nightWeight: 0.82 },
    ],
  },
  dakwah: {
    dayBgHex: "#08261d",
    nightBgHex: "#04130f",
    keyframes: [
      { pos: [0.0, 1.5, 8.8], target: [1.4, 0.9, -0.4], nightWeight: 0.35 },
      { pos: [4.8, 2.4, 6.4], target: [1.8, 1.0, -0.6], nightWeight: 0.52 },
      { pos: [-3.6, 2.9, 6.8], target: [1.6, 1.1, -0.5], nightWeight: 0.68 },
      { pos: [0.8, 0.9, 5.8], target: [2.0, 0.9, -0.4], nightWeight: 0.86 },
    ],
  },
  rishlah: {
    dayBgHex: "#0b241d",
    nightBgHex: "#06110e",
    keyframes: [
      { pos: [-0.4, 2.3, 9.4], target: [1.6, 1.1, -0.4], nightWeight: 0.45 },
      { pos: [5.4, 3.1, 6.2], target: [2.0, 1.2, -0.5], nightWeight: 0.62 },
      { pos: [-3.8, 0.8, 6.6], target: [1.8, 1.3, -0.4], nightWeight: 0.78 },
      { pos: [1.6, 2.6, 5.6], target: [2.2, 1.1, -0.5], nightWeight: 0.9 },
    ],
  },
  galeri: {
    dayBgHex: "#09291f",
    nightBgHex: "#051511",
    keyframes: [
      { pos: [11.8, 4.6, 10.8], target: [0.0, 2.6, -0.3], nightWeight: 0.2 },
      { pos: [8.2, 5.2, -10.4], target: [-0.3, 2.6, -0.3], nightWeight: 0.4 },
      { pos: [-9.4, 3.9, -8.2], target: [-0.4, 2.8, -0.4], nightWeight: 0.62 },
      { pos: [-2.4, 3.3, 10.6], target: [-0.2, 2.5, 1.2], nightWeight: 0.84 },
    ],
  },
  jadwal: {
    dayBgHex: "#07221c",
    nightBgHex: "#04100e",
    keyframes: [
      { pos: [-0.2, 1.9, 8.8], target: [1.6, 1.2, -0.4], nightWeight: 0.55 },
      { pos: [4.9, 2.8, 6.4], target: [2.0, 1.3, -0.5], nightWeight: 0.72 },
      { pos: [-3.4, 1.2, 6.8], target: [1.9, 1.3, -0.5], nightWeight: 0.85 },
      { pos: [1.2, 2.5, 5.7], target: [2.1, 1.3, -0.5], nightWeight: 0.95 },
    ],
  },
  donasi: {
    dayBgHex: "#09241c",
    nightBgHex: "#05120f",
    keyframes: [
      { pos: [12.4, 3.8, 9.8], target: [0.1, 2.5, -0.3], nightWeight: 0.65 },
      { pos: [7.6, 2.7, 6.8], target: [1.6, 2.3, 0.2], nightWeight: 0.78 },
      { pos: [-3.6, 3.3, 9.6], target: [-0.2, 2.6, 1.2], nightWeight: 0.88 },
      { pos: [11.2, 5.1, 10.6], target: [0.0, 2.7, -0.3], nightWeight: 0.96 },
    ],
  },
  kontak: {
    dayBgHex: "#08291f",
    nightBgHex: "#051511",
    keyframes: [
      { pos: [10.4, 2.7, 2.6], target: [2.6, 2.2, -0.4], nightWeight: 0.28 },
      { pos: [7.4, 2.4, 7.2], target: [1.2, 2.2, 0.4], nightWeight: 0.44 },
      { pos: [-2.6, 3.2, 10.2], target: [-0.2, 2.5, 1.4], nightWeight: 0.64 },
      { pos: [11.6, 4.6, 10.4], target: [0.0, 2.6, -0.3], nightWeight: 0.82 },
    ],
  },
};

/** Three symbolic orbiting rings for Program (ZIS, Sosial, Pendidikan) */
function ProgramThreePillarsAura({
  paused,
  scrollProgressRef,
}: {
  paused: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const idleRotRef = useRef(0);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    if (!paused) {
      idleRotRef.current += delta * 0.14;
    }
    const scrollSpin = scrollProgressRef.current * Math.PI * 1.35;
    groupRef.current.rotation.y = idleRotRef.current + scrollSpin;
    groupRef.current.position.y = 4.8 + Math.sin(scrollProgressRef.current * Math.PI) * 0.55;
  });

  return (
    <group ref={groupRef} position={[0, 4.8, 0]}>
      {[
        [5.8, 0.04, 0.2, "#10b981"],
        [6.6, 0.035, -0.18, "#c8a96b"],
        [7.4, 0.03, 0.12, "#34d399"],
      ].map(([r, tube, tilt, color], idx) => (
        <mesh
          key={`pillar-ring-${idx}`}
          rotation={[Math.PI / 2 + Number(tilt), 0, idx * 0.7]}
        >
          <torusGeometry args={[Number(r), Number(tube), 12, 96]} />
          <meshStandardMaterial
            color={String(color)}
            emissive={String(color)}
            emissiveIntensity={0.45}
            metalness={0.75}
            roughness={0.25}
            transparent
            opacity={0.72}
          />
        </mesh>
      ))}
    </group>
  );
}

/** Interlocking 3D Islamic Geometric Rub el Hizb Sanctuary for Dakwah */
function DakwahGeometricSanctuary({
  paused,
  scrollProgressRef,
}: {
  paused: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const outerRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Group>(null);
  const motesRef = useRef<THREE.Points>(null);
  const idleRef = useRef(0);

  const motes = useMemo(() => {
    const arr = new Float32Array(70 * 3);
    for (let i = 0; i < 70; i++) {
      arr[i * 3] = (((i * 37) % 100) / 100 - 0.5) * 14;
      arr[i * 3 + 1] = (((i * 53) % 100) / 100 - 0.2) * 8;
      arr[i * 3 + 2] = (((i * 71) % 100) / 100 - 0.5) * 8;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (!paused) {
      idleRef.current += delta;
    }
    const sp = scrollProgressRef.current;
    if (outerRef.current) {
      outerRef.current.rotation.z = idleRef.current * 0.06 + sp * Math.PI * 0.95;
      outerRef.current.rotation.y =
        (paused ? 0 : Math.sin(t * 0.25) * 0.18) + sp * 0.65;
    }
    if (innerRef.current) {
      innerRef.current.rotation.z = -idleRef.current * 0.09 - sp * Math.PI * 1.25;
      innerRef.current.position.y =
        0.9 + (paused ? 0 : Math.sin(t * 0.7) * 0.12) + Math.sin(sp * Math.PI) * 0.4;
    }
    if (motesRef.current) {
      motesRef.current.rotation.y = idleRef.current * 0.025 + sp * 0.8;
    }
  });

  return (
    <group position={[2.2, 0.3, -1]}>
      <group ref={outerRef} position={[0, 0.9, 0]}>
        {[0, Math.PI / 4].map((rot, idx) => (
          <mesh key={`rub-outer-${idx}`} rotation={[0, 0, rot]}>
            <boxGeometry args={[4.4, 4.4, 0.16]} />
            <meshStandardMaterial
              color="#c8a96b"
              metalness={0.82}
              roughness={0.22}
              wireframe
            />
          </mesh>
        ))}
        <mesh>
          <torusGeometry args={[3.45, 0.045, 16, 64]} />
          <meshStandardMaterial
            color="#10b981"
            emissive="#059669"
            emissiveIntensity={0.6}
            metalness={0.7}
            roughness={0.25}
          />
        </mesh>
      </group>

      <group ref={innerRef} position={[0, 0.9, 0.6]}>
        {[0, Math.PI / 4].map((rot, idx) => (
          <mesh key={`rub-inner-${idx}`} rotation={[0, 0, rot]}>
            <boxGeometry args={[2.2, 2.2, 0.24]} />
            <meshStandardMaterial
              color="#065f46"
              emissive="#10b981"
              emissiveIntensity={0.32}
              metalness={0.55}
              roughness={0.28}
            />
          </mesh>
        ))}
        <mesh position={[0, 0, 0.18]} rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[1.05, 1.05, 0.26]} />
          <meshStandardMaterial
            color="#dec289"
            emissive="#c8a96b"
            emissiveIntensity={0.55}
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>
      </group>

      {[-3.8, -1.9, 0, 1.9, 3.8].map((x, idx) => (
        <mesh key={`arch-rib-${idx}`} position={[x, 0.5, -2.8]}>
          <boxGeometry args={[0.08, 7.5, 0.08]} />
          <meshStandardMaterial color="#114635" roughness={0.5} />
        </mesh>
      ))}

      <points ref={motesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[motes, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.065} color="#ebd094" transparent opacity={0.55} />
      </points>
    </group>
  );
}

/** Dynamic Youthful 3D Prism & Orbital Energy for Rishlah Corps */
function RishlahDynamicScene({
  paused,
  scrollProgressRef,
}: {
  paused: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const clusterRef = useRef<THREE.Group>(null);
  const ringsRef = useRef<THREE.Group>(null);
  const idleRef = useRef(0);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (!paused) {
      idleRef.current += delta;
    }
    const sp = scrollProgressRef.current;
    if (clusterRef.current) {
      clusterRef.current.rotation.y = idleRef.current * 0.22 + sp * Math.PI * 1.6;
      clusterRef.current.rotation.x = sp * 0.7;
      clusterRef.current.position.y =
        1.1 + (paused ? 0 : Math.sin(t * 1.1) * 0.18) + Math.sin(sp * Math.PI) * 0.35;
    }
    if (ringsRef.current) {
      ringsRef.current.rotation.z = -idleRef.current * 0.18 - sp * Math.PI * 1.4;
      ringsRef.current.rotation.x =
        0.45 + (paused ? 0 : Math.sin(t * 0.6) * 0.12) + sp * 0.85;
    }
  });

  return (
    <group position={[2.4, 0, -0.5]}>
      <group ref={clusterRef} position={[0, 1.1, 0]}>
        <mesh castShadow>
          <octahedronGeometry args={[1.45, 0]} />
          <meshStandardMaterial
            color="#059669"
            emissive="#10b981"
            emissiveIntensity={0.48}
            metalness={0.65}
            roughness={0.2}
          />
        </mesh>
        <mesh scale={1.25}>
          <octahedronGeometry args={[1.45, 0]} />
          <meshStandardMaterial
            color="#ebd094"
            metalness={0.9}
            roughness={0.2}
            wireframe
          />
        </mesh>
      </group>

      <group ref={ringsRef} position={[0, 1.1, 0]}>
        <mesh>
          <torusGeometry args={[2.8, 0.045, 14, 72]} />
          <meshStandardMaterial
            color="#34d399"
            emissive="#10b981"
            emissiveIntensity={0.85}
          />
        </mesh>
        <mesh rotation={[Math.PI / 3, Math.PI / 4, 0]}>
          <torusGeometry args={[3.4, 0.035, 14, 72]} />
          <meshStandardMaterial
            color="#c8a96b"
            emissive="#c8a96b"
            emissiveIntensity={0.55}
          />
        </mesh>
      </group>

      {[
        [-3.4, 2.3, -1.2, 0.42],
        [3.1, 0.2, 1.1, 0.36],
        [-2.2, -0.6, 1.5, 0.3],
        [2.7, 2.8, -1.6, 0.48],
      ].map(([x, y, z, s], idx) => (
        <mesh key={`youth-node-${idx}`} position={[x, y, z]} scale={s}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? "#10b981" : "#c8a96b"}
            metalness={0.75}
            roughness={0.25}
          />
        </mesh>
      ))}
    </group>
  );
}

/** Celestial Hilal & Astrolabe Sanctuary for Jadwal Shalat & Kalender */
function JadwalCelestialScene({
  paused,
  scrollProgressRef,
}: {
  paused: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const astrolabeRef = useRef<THREE.Group>(null);
  const hilalRef = useRef<THREE.Group>(null);
  const idleRef = useRef(0);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (!paused) {
      idleRef.current += delta;
    }
    const sp = scrollProgressRef.current;
    if (astrolabeRef.current) {
      astrolabeRef.current.rotation.y = idleRef.current * 0.14 + sp * Math.PI * 1.5;
      astrolabeRef.current.rotation.z =
        (paused ? 0 : Math.sin(t * 0.3) * 0.08) + sp * 0.45;
    }
    if (hilalRef.current) {
      hilalRef.current.position.y =
        1.3 + (paused ? 0 : Math.sin(t * 0.8) * 0.12) + Math.sin(sp * Math.PI) * 0.3;
      hilalRef.current.rotation.y =
        (paused ? 0 : Math.sin(t * 0.4) * 0.25) + sp * 0.9;
    }
  });

  return (
    <group position={[2.3, 0, -0.5]}>
      <group ref={hilalRef} position={[0, 1.3, 0]}>
        <mesh rotation={[0, 0, 0.35]}>
          <torusGeometry args={[1.35, 0.18, 20, 48, Math.PI * 1.48]} />
          <meshStandardMaterial
            color="#e8cb8a"
            emissive="#c8a96b"
            emissiveIntensity={0.68}
            metalness={0.88}
            roughness={0.18}
          />
        </mesh>
        <pointLight color="#ebd094" intensity={3.2} distance={10} />
      </group>

      <group ref={astrolabeRef} position={[0, 1.3, 0]}>
        <mesh rotation={[Math.PI / 2.6, 0.2, 0]}>
          <torusGeometry args={[2.75, 0.035, 12, 80]} />
          <meshStandardMaterial
            color="#34d399"
            emissive="#10b981"
            emissiveIntensity={0.6}
          />
        </mesh>
        <mesh rotation={[Math.PI / 1.9, -0.35, 0.25]}>
          <torusGeometry args={[3.35, 0.03, 12, 80]} />
          <meshStandardMaterial
            color="#c8a96b"
            metalness={0.85}
            roughness={0.25}
          />
        </mesh>
        {[0, 1, 2, 3, 4].map((i) => {
          const a = (i / 5) * Math.PI * 2;
          return (
            <mesh
              key={`prayer-orb-${i}`}
              position={[Math.cos(a) * 2.75, Math.sin(a) * 0.9, Math.sin(a) * 2.75]}
            >
              <sphereGeometry args={[0.13, 16, 16]} />
              <meshStandardMaterial
                color="#ebd094"
                emissive="#ebd094"
                emissiveIntensity={1.1}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

function SceneCameraAndContent({
  variant,
  paused,
  interactive,
  freeZoom,
  forceNight,
  resetSignal,
  scrollProgressRef,
  isMobile,
}: {
  variant: ThreeSceneVariant;
  paused: boolean;
  interactive: boolean;
  freeZoom: boolean;
  forceNight: boolean | null;
  resetSignal: number;
  scrollProgressRef: React.MutableRefObject<number>;
  isMobile: boolean;
}) {
  const cfg = VARIANT_CONFIGS[variant];
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const userInteractingRef = useRef(false);
  const manualOverrideRef = useRef(false);
  const lastScrollProgressRef = useRef(0);
  const lastResetRef = useRef(resetSignal);

  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight>(null);
  const nightFactorRef = useRef(cfg.keyframes[0].nightWeight);

  const { camera, scene } = useThree();

  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const desiredTarget = useMemo(() => new THREE.Vector3(), []);
  const dayBg = useMemo(() => new THREE.Color(cfg.dayBgHex), [cfg.dayBgHex]);
  const nightBg = useMemo(() => new THREE.Color(cfg.nightBgHex), [cfg.nightBgHex]);
  const currentBg = useMemo(() => new THREE.Color(cfg.dayBgHex), [cfg.dayBgHex]);
  const daySun = useMemo(() => new THREE.Color("#fff5df"), []);
  const nightSun = useMemo(() => new THREE.Color("#ebc889"), []);

  useEffect(() => {
    const first = cfg.keyframes[0];
    nightFactorRef.current = first.nightWeight;
    manualOverrideRef.current = false;
    camera.position.set(...first.pos);
    camera.lookAt(...first.target);
    if (controlsRef.current) {
      controlsRef.current.target.set(...first.target);
      controlsRef.current.update();
    }
  }, [camera, cfg]);

  useEffect(() => {
    if (resetSignal !== lastResetRef.current) {
      lastResetRef.current = resetSignal;
      manualOverrideRef.current = false;
    }
  }, [resetSignal]);

  useFrame((_, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    const totalSegments = cfg.keyframes.length - 1;
    const rawProgress = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);

    if (Math.abs(rawProgress - lastScrollProgressRef.current) > 0.0025) {
      manualOverrideRef.current = false;
      lastScrollProgressRef.current = rawProgress;
    }

    const scaled = rawProgress * totalSegments;
    const idxA = Math.min(Math.floor(scaled), totalSegments - 1);
    const idxB = Math.min(idxA + 1, totalSegments);
    const localT = THREE.MathUtils.smoothstep(scaled - idxA, 0, 1);

    const kfA = cfg.keyframes[idxA];
    const kfB = cfg.keyframes[idxB];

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

    currentBg.lerpColors(dayBg, nightBg, nightFactorRef.current);
    if (scene.background instanceof THREE.Color) {
      scene.background.copy(currentBg);
    }
    if (scene.fog instanceof THREE.Fog) {
      scene.fog.color.copy(currentBg);
    }
    if (keyLightRef.current) {
      keyLightRef.current.intensity = THREE.MathUtils.lerp(
        2.15,
        1.0,
        nightFactorRef.current
      );
      keyLightRef.current.color.lerpColors(daySun, nightSun, nightFactorRef.current);
    }
    if (hemiLightRef.current) {
      hemiLightRef.current.intensity = THREE.MathUtils.lerp(
        0.8,
        0.4,
        nightFactorRef.current
      );
    }

    if (interactive && controlsRef.current) {
      if (!userInteractingRef.current && !manualOverrideRef.current) {
        const lerpAlpha = 1 - Math.exp(-clampedDelta * 4.2);
        camera.position.lerp(desiredPos, lerpAlpha);
        controlsRef.current.target.lerp(desiredTarget, lerpAlpha);
      }
      controlsRef.current.update();
    } else {
      const lerpAlpha = 1 - Math.exp(-clampedDelta * 4.0);
      camera.position.lerp(desiredPos, lerpAlpha);
      camera.lookAt(desiredTarget);
    }
  });

  const usesArchitecture =
    variant === "profil" ||
    variant === "program" ||
    variant === "galeri" ||
    variant === "donasi" ||
    variant === "kontak";

  return (
    <>
      <color attach="background" args={[cfg.dayBgHex]} />
      <fog attach="fog" args={[cfg.dayBgHex, 16, 44]} />

      <hemisphereLight ref={hemiLightRef} args={["#d7efe4", "#10211b", 0.72]} />
      <directionalLight
        ref={keyLightRef}
        position={[12, 16, 10]}
        intensity={1.95}
        color="#fff6e3"
        castShadow={usesArchitecture && !isMobile}
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
      />
      <directionalLight position={[-10, 6, -8]} intensity={0.75} color="#34d399" />

      <Environment resolution={isMobile ? 64 : 128}>
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#f8faf5"
          position={[0, 8, -5]}
          scale={[12, 5, 1]}
        />
        <Lightformer
          form="ring"
          intensity={1.0}
          color="#c8a96b"
          position={[7, 4, 6]}
          scale={5}
        />
      </Environment>

      {usesArchitecture && (
        <>
          {!isMobile && (
            <ContactShadows
              position={[0, 0.03, 0]}
              opacity={0.5}
              scale={22}
              blur={2.2}
              far={8}
              frames={1}
              resolution={256}
              color="#04120e"
            />
          )}
          <MasjidAlIshlah3DModel paused={paused} nightFactorRef={nightFactorRef} />
          {variant === "program" && (
            <ProgramThreePillarsAura
              paused={paused}
              scrollProgressRef={scrollProgressRef}
            />
          )}
        </>
      )}

      {variant === "dakwah" && (
        <DakwahGeometricSanctuary
          paused={paused}
          scrollProgressRef={scrollProgressRef}
        />
      )}
      {variant === "rishlah" && (
        <RishlahDynamicScene
          paused={paused}
          scrollProgressRef={scrollProgressRef}
        />
      )}
      {variant === "jadwal" && (
        <JadwalCelestialScene
          paused={paused}
          scrollProgressRef={scrollProgressRef}
        />
      )}

      {interactive && (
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
          minDistance={5.2}
          maxDistance={21}
          minPolarAngle={0.22}
          maxPolarAngle={Math.PI / 2 - 0.06}
          autoRotate={!paused && !userInteractingRef.current}
          autoRotateSpeed={0.3}
          onStart={() => {
            userInteractingRef.current = true;
            manualOverrideRef.current = true;
          }}
          onEnd={() => {
            userInteractingRef.current = false;
          }}
        />
      )}
    </>
  );
}

interface ThreeSceneProps {
  variant: ThreeSceneVariant;
  paused?: boolean;
  interactive?: boolean;
  freeZoom?: boolean;
  forceNight?: boolean | null;
  resetSignal?: number;
  scrollProgressRef?: React.MutableRefObject<number>;
  className?: string;
}

/**
 * Reusable Three.js architectural & Islamic geometric 3D engine used across all subpages,
 * with continuous scroll-linked 3D camera dolly/orbit/tilt choreography and atmospheric transitions.
 */
export function ThreeScene({
  variant,
  paused = false,
  interactive = true,
  freeZoom = false,
  forceNight = null,
  resetSignal = 0,
  scrollProgressRef,
  className = "absolute inset-0 h-full w-full",
}: ThreeSceneProps) {
  const [webglReady, setWebglReady] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const fallbackScrollRef = useRef(0);
  const activeScrollRef = scrollProgressRef ?? fallbackScrollRef;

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
          alt="Arsitektur Masjid Al-Ishlah Soreang Indah"
          className="h-full w-full object-cover opacity-35"
        />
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
        dpr={isMobile ? [0.85, 1] : [1, 1.5]}
        camera={{
          position: VARIANT_CONFIGS[variant].keyframes[0].pos,
          fov: isMobile ? 46 : 38,
          near: 0.2,
          far: 100,
        }}
        gl={{
          antialias: !isMobile,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.06,
          powerPreference: "high-performance",
        }}
        aria-label={`Latar arsitektur 3D interaktif halaman ${variant}`}
      >
        <Suspense fallback={null}>
          <SceneCameraAndContent
            variant={variant}
            paused={paused}
            interactive={interactive}
            freeZoom={freeZoom}
            forceNight={forceNight}
            resetSignal={resetSignal}
            scrollProgressRef={activeScrollRef}
            isMobile={isMobile}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
