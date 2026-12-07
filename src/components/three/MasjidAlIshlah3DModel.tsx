"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { createMasjidPbrTextures } from "./MasjidTextures";

interface MasjidAlIshlah3DModelProps {
  paused: boolean;
  nightFactorRef: React.MutableRefObject<number>;
}

/**
 * Architectural Diamond-Crowned Vertical Slit Recess
 * Direct geometric reconstruction of Masjid Al-Ishlah's signature granite corner piers.
 */
function ArchitecturalDiamondSlit({
  position,
  rotation = [0, 0, 0],
  height = 3.55,
  nightMaterialRef,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  height?: number;
  nightMaterialRef: React.MutableRefObject<THREE.MeshStandardMaterial[]>;
}) {
  const diamondGlowRef = useRef<THREE.MeshStandardMaterial>(null);

  useEffect(() => {
    const mat = diamondGlowRef.current;
    if (!mat) return;
    nightMaterialRef.current.push(mat);
    return () => {
      nightMaterialRef.current = nightMaterialRef.current.filter((m) => m !== mat);
    };
  }, [nightMaterialRef]);

  return (
    <group position={position} rotation={rotation}>
      {/* Beveled outer dark charcoal surround */}
      <mesh position={[0, -0.35, 0.01]} castShadow>
        <boxGeometry args={[0.36, height - 0.72, 0.1]} />
        <meshStandardMaterial color="#181e1c" roughness={0.32} metalness={0.45} />
      </mesh>
      {/* Deep recessed vertical obsidian glass channel */}
      <mesh position={[0, -0.35, 0.04]}>
        <boxGeometry args={[0.24, height - 0.82, 0.08]} />
        <meshStandardMaterial color="#0b100e" roughness={0.14} metalness={0.75} />
      </mesh>
      {/* Rotated Diamond / Kite Crown Frame */}
      <mesh
        position={[0, height / 2 - 0.24, 0.015]}
        rotation={[0, 0, Math.PI / 4]}
        castShadow
      >
        <boxGeometry args={[0.62, 0.62, 0.11]} />
        <meshStandardMaterial color="#181e1c" roughness={0.3} metalness={0.5} />
      </mesh>
      {/* Warm architectural light inside diamond window */}
      <mesh position={[0, height / 2 - 0.24, 0.075]} rotation={[0, 0, Math.PI / 4]}>
        <planeGeometry args={[0.42, 0.42]} />
        <meshStandardMaterial
          ref={diamondGlowRef}
          color="#d8be86"
          emissive="#e8c67a"
          emissiveIntensity={0.45}
          roughness={0.2}
          metalness={0.2}
        />
      </mesh>
    </group>
  );
}

/**
 * Realistic multi-leaf botanical planter matching the real potted greenery
 * lining Masjid Al-Ishlah's Soreang Indah facade base.
 */
function BotanicalPlanterCluster({
  position,
  scale = 1,
  variant = 0,
}: {
  position: [number, number, number];
  scale?: number;
  variant?: number;
}) {
  const leafColorA = variant % 2 === 0 ? "#065f46" : "#0b7054";
  const leafColorB = variant % 3 === 0 ? "#10b981" : "#059669";

  return (
    <group position={position} scale={scale}>
      {/* Charcoal architectural pot */}
      <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.17, 0.13, 0.28, 12]} />
        <meshStandardMaterial color="#27302d" roughness={0.82} />
      </mesh>
      {/* Layered foliage leaves */}
      <mesh position={[0, 0.38, 0]} castShadow>
        <icosahedronGeometry args={[0.24, 1]} />
        <meshStandardMaterial color={leafColorA} roughness={0.78} />
      </mesh>
      <mesh position={[0.1, 0.5, 0.06]} castShadow>
        <icosahedronGeometry args={[0.16, 1]} />
        <meshStandardMaterial color={leafColorB} roughness={0.74} />
      </mesh>
      <mesh position={[-0.09, 0.47, -0.05]} castShadow>
        <icosahedronGeometry args={[0.15, 1]} />
        <meshStandardMaterial color="#047857" roughness={0.78} />
      </mesh>
    </group>
  );
}

/**
 * Architectural pathway bollard light casting emerald-gold warmth around the mosque plinth.
 */
function CourtyardBollard({
  position,
  nightMaterialRef,
}: {
  position: [number, number, number];
  nightMaterialRef: React.MutableRefObject<THREE.MeshStandardMaterial[]>;
}) {
  const lampRef = useRef<THREE.MeshStandardMaterial>(null);

  useEffect(() => {
    const mat = lampRef.current;
    if (!mat) return;
    nightMaterialRef.current.push(mat);
    return () => {
      nightMaterialRef.current = nightMaterialRef.current.filter((m) => m !== mat);
    };
  }, [nightMaterialRef]);

  return (
    <group position={position}>
      <mesh position={[0, 0.35, 0]} castShadow>
        <boxGeometry args={[0.12, 0.7, 0.12]} />
        <meshStandardMaterial color="#1d2522" roughness={0.4} metalness={0.6} />
      </mesh>
      <mesh position={[0, 0.58, 0]}>
        <boxGeometry args={[0.13, 0.12, 0.13]} />
        <meshStandardMaterial
          ref={lampRef}
          color="#f3d99d"
          emissive="#e8c67a"
          emissiveIntensity={0.9}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

/**
 * High-Detail Procedural 3D Architectural Reconstruction of Masjid Al-Ishlah Soreang Indah
 * Faithfully derived from the real facade photograph & official logo:
 * - Wide flat-roofed rectangular sanctuary (7.6 x 4.9 x 9.6 architectural proportion)
 * - Polished veined grey granite corner piers with iconic diamond-crowned vertical slits
 * - Perforated white GRC geometric Islamic star-rosette lattice panels with real interior depth
 * - Dark anodized charcoal vertical structural mullions
 * - Recessed main entrance portal with metallic signage, Rub el Hizb emblem, glass double doors & ramp handrails
 * - Slender white-and-charcoal minaret tower rising on the back-left with steel adzan balcony & crescent finial
 * - Integrated architectural Soreang Indah corner courtyard, tiered planter boxes, botanical clusters & bollard lights
 */
export function MasjidAlIshlah3DModel({
  paused,
  nightFactorRef,
}: MasjidAlIshlah3DModelProps) {
  const tex = useMemo(() => createMasjidPbrTextures(), []);
  const nightEmissiveMats = useRef<THREE.MeshStandardMaterial[]>([]);
  const interiorLightRef = useRef<THREE.PointLight>(null);
  const minaretCrownLightRef = useRef<THREE.PointLight>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const floatingStarsRef = useRef<THREE.Group>(null);

  useEffect(() => {
    return () => {
      tex.dispose();
    };
  }, [tex]);

  const motesPositions = useMemo(() => {
    const count = 90;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i * 2.39996) % (Math.PI * 2);
      const radius = 5.5 + ((i * 17) % 100) / 10;
      arr[i * 3] = Math.cos(angle) * radius;
      arr[i * 3 + 1] = 0.8 + (((i * 29) % 100) / 100) * 8.5;
      arr[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const nf = nightFactorRef.current;

    // Modulate architectural interior & diamond-slit lighting smoothly as scene moves into twilight/night
    for (const mat of nightEmissiveMats.current) {
      mat.emissiveIntensity = THREE.MathUtils.lerp(0.32, 1.85, nf);
    }
    if (interiorLightRef.current) {
      interiorLightRef.current.intensity = THREE.MathUtils.lerp(1.2, 5.2, nf);
    }
    if (minaretCrownLightRef.current) {
      minaretCrownLightRef.current.intensity = THREE.MathUtils.lerp(0.5, 3.8, nf);
    }

    if (paused) return;
    const t = state.clock.getElapsedTime();
    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.022;
    }
    if (floatingStarsRef.current) {
      floatingStarsRef.current.position.y = Math.sin(t * 0.65) * 0.14;
      floatingStarsRef.current.rotation.y += delta * 0.09;
    }
  });

  // Left-street tiered wooden rack & potted greenery positions (matching photo!)
  const frontLeftPlanters: [number, number, number][] = [
    [2.15, 0.24, 4.18],
    [1.45, 0.24, 4.18],
    [0.75, 0.24, 4.18],
    [0.05, 0.24, 4.18],
    [-0.65, 0.24, 4.18],
    [-1.35, 0.24, 4.18],
    [-2.05, 0.24, 4.18],
    [-2.75, 0.24, 4.18],
    [4.12, 0.24, 3.35],
    [4.12, 0.24, 2.55],
    [4.12, 0.24, 1.8],
    [4.12, 0.24, -2.5],
    [4.12, 0.24, -3.35],
  ];

  const interiorGlowMatRef = useRef<THREE.MeshStandardMaterial>(null);
  useEffect(() => {
    const m = interiorGlowMatRef.current;
    if (!m) return;
    nightEmissiveMats.current.push(m);
    return () => {
      nightEmissiveMats.current = nightEmissiveMats.current.filter((x) => x !== m);
    };
  }, []);

  return (
    <group position={[0, 0, 0]}>
      {/* ====================================================================
          1. INTEGRATED ARCHITECTURAL GROUND & SOREANG CORNER COURTYARD
         ==================================================================== */}
      {/* Vast seamless architectural plaza plane blending into emerald fog */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <circleGeometry args={[52, 64]} />
        <meshStandardMaterial
          map={tex.courtyardMap}
          color="#24302c"
          roughness={0.88}
          metalness={0.05}
        />
      </mesh>

      {/* Corner intersecting neighborhood paved concrete road apron */}
      <mesh position={[0, 0.02, 6.2]} receiveShadow>
        <boxGeometry args={[28, 0.04, 3.4]} />
        <meshStandardMaterial color="#313c38" roughness={0.9} />
      </mesh>
      <mesh position={[6.2, 0.02, 0]} receiveShadow>
        <boxGeometry args={[3.4, 0.04, 28]} />
        <meshStandardMaterial color="#313c38" roughness={0.9} />
      </mesh>

      {/* Stepped Granite Foundation Plinth with perimeter stone curb */}
      <mesh position={[-0.2, 0.14, 0]} receiveShadow castShadow>
        <boxGeometry args={[8.75, 0.28, 8.75]} />
        <meshStandardMaterial
          map={tex.graniteMap}
          color="#555e61"
          roughness={0.62}
        />
      </mesh>
      {/* Low corner planter curb ledge (exact detail from foreground of photo) */}
      <mesh position={[0.45, 0.18, 4.18]} receiveShadow castShadow>
        <boxGeometry args={[6.9, 0.24, 0.65]} />
        <meshStandardMaterial color="#70787b" roughness={0.7} />
      </mesh>
      <mesh position={[4.15, 0.18, 2.55]} receiveShadow castShadow>
        <boxGeometry args={[0.62, 0.24, 2.65]} />
        <meshStandardMaterial color="#70787b" roughness={0.7} />
      </mesh>

      {/* ====================================================================
          2. MAIN SANCTUARY MASS & WARM INTERIOR PRAYER HALL CORE
         ==================================================================== */}
      {/* Inner sanctuary volume */}
      <mesh position={[-0.2, 2.48, 0]} castShadow receiveShadow>
        <boxGeometry args={[7.42, 4.42, 7.42]} />
        <meshStandardMaterial
          map={tex.graniteMap}
          bumpMap={tex.graniteBump}
          bumpScale={0.03}
          color="#646d71"
          roughness={0.44}
          metalness={0.16}
        />
      </mesh>

      {/* Warm interior emerald-gold glow behind perforated roster panels */}
      <mesh position={[-0.2, 2.35, 0]}>
        <boxGeometry args={[7.52, 3.85, 7.52]} />
        <meshStandardMaterial
          ref={interiorGlowMatRef}
          color="#143c2e"
          emissive="#c8a96b"
          emissiveIntensity={0.35}
          roughness={0.8}
        />
      </mesh>

      {/* Stepped Architectural Flat Roof Parapet, Drip Cornice & Recessed Roof Deck */}
      <mesh position={[-0.2, 4.78, 0]} castShadow receiveShadow>
        <boxGeometry args={[8.12, 0.24, 8.12]} />
        <meshStandardMaterial
          map={tex.graniteMap}
          color="#9aa2a4"
          roughness={0.48}
          metalness={0.12}
        />
      </mesh>
      <mesh position={[-0.2, 4.96, 0]} castShadow>
        <boxGeometry args={[7.92, 0.14, 7.92]} />
        <meshStandardMaterial color="#3c4447" roughness={0.5} />
      </mesh>
      {/* Subtle low-profile modern hip roof crown hidden neatly behind parapet */}
      <mesh position={[-0.2, 5.22, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[4.4, 0.52, 4]} />
        <meshStandardMaterial color="#27322e" roughness={0.75} />
      </mesh>

      {/* ====================================================================
          3. ICONIC CORNER GRANITE PIER (+X / +Z CORNER) WITH DIAMOND SLITS
         ==================================================================== */}
      {/* Front-Left Corner Face (+Z) */}
      <mesh position={[2.82, 2.48, 3.82]} castShadow receiveShadow>
        <boxGeometry args={[1.92, 4.44, 0.24]} />
        <meshStandardMaterial
          map={tex.graniteMap}
          bumpMap={tex.graniteBump}
          bumpScale={0.035}
          color="#677074"
          roughness={0.32}
          metalness={0.24}
        />
      </mesh>
      <ArchitecturalDiamondSlit
        position={[2.82, 2.6, 3.94]}
        height={3.58}
        nightMaterialRef={nightEmissiveMats}
      />

      {/* Front-Right Corner Face (+X) */}
      <mesh position={[3.66, 2.48, 2.98]} castShadow receiveShadow>
        <boxGeometry args={[0.24, 4.44, 1.92]} />
        <meshStandardMaterial
          map={tex.graniteMap}
          bumpMap={tex.graniteBump}
          bumpScale={0.035}
          color="#677074"
          roughness={0.32}
          metalness={0.24}
        />
      </mesh>
      <ArchitecturalDiamondSlit
        position={[3.78, 2.6, 2.98]}
        rotation={[0, Math.PI / 2, 0]}
        height={3.58}
        nightMaterialRef={nightEmissiveMats}
      />

      {/* ====================================================================
          4. LEFT STREET FACADE (+Z): WHITE GEOMETRIC GRC ROSTER & CHARCOAL MULLIONS
         ==================================================================== */}
      {/* Three large perforated white geometric Islamic roster bays */}
      {[1.18, -0.45, -2.18].map((bx, idx) => (
        <group key={`left-roster-bay-${idx}`} position={[bx, 2.48, 3.79]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[1.38, 4.02, 0.1]} />
            <meshStandardMaterial
              map={tex.rosterMap}
              bumpMap={tex.rosterBump}
              bumpScale={0.06}
              color="#f2f5f2"
              roughness={0.62}
              metalness={0.05}
            />
          </mesh>
          {/* Recessed perimeter shadow frame */}
          <mesh position={[0, 2.04, 0.04]}>
            <boxGeometry args={[1.44, 0.08, 0.1]} />
            <meshStandardMaterial color="#3c4447" roughness={0.45} />
          </mesh>
        </group>
      ))}

      {/* Glossy dark charcoal vertical structural mullions dividing roster bays */}
      {[1.88, 0.36, -1.28, -2.98].map((mx, idx) => (
        <mesh key={`left-mullion-${idx}`} position={[mx, 2.48, 3.88]} castShadow>
          <boxGeometry args={[0.17, 4.26, 0.2]} />
          <meshStandardMaterial color="#181f1d" roughness={0.28} metalness={0.42} />
        </mesh>
      ))}

      {/* Back-Left stepped geometric relief wing (matching left rear wall under minaret in photo) */}
      <group position={[-3.52, 2.48, 3.82]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.05, 4.44, 0.22]} />
          <meshStandardMaterial
            map={tex.graniteMap}
            color="#757d80"
            roughness={0.42}
          />
        </mesh>
        {/* Stepped dark Islamic geometric outline accent */}
        <mesh position={[0, 0.2, 0.13]} rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.72, 0.72, 0.05]} />
          <meshStandardMaterial color="#181f1d" roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.2, 0.16]} rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.52, 0.52, 0.04]} />
          <meshStandardMaterial color="#dfe5e1" roughness={0.5} />
        </mesh>
      </group>

      {/* ====================================================================
          5. MAIN ENTRANCE FACADE (+X): GRANITE PORTAL, SIGNAGE, RUB EL HIZB & RAMP
         ==================================================================== */}
      {/* Flanking white GRC roster bays around the Main Entrance Portal */}
      {[1.48, -2.28].map((bz, idx) => (
        <mesh key={`front-roster-${idx}`} position={[3.64, 2.48, bz]} castShadow receiveShadow>
          <boxGeometry args={[0.1, 4.02, 1.05]} />
          <meshStandardMaterial
            map={tex.rosterMap}
            bumpMap={tex.rosterBump}
            bumpScale={0.06}
            color="#f2f5f2"
            roughness={0.62}
          />
        </mesh>
      ))}

      {/* Vertical Charcoal Mullions on Front Entrance Facade */}
      {[2.02, 0.92, -1.72, -2.86].map((mz, idx) => (
        <mesh key={`front-mullion-${idx}`} position={[3.72, 2.48, mz]} castShadow>
          <boxGeometry args={[0.2, 4.26, 0.17]} />
          <meshStandardMaterial color="#181f1d" roughness={0.28} metalness={0.42} />
        </mesh>
      ))}

      {/* Back-Right Corner Granite Pier (+X / -Z) */}
      <mesh position={[3.66, 2.48, -3.45]} castShadow receiveShadow>
        <boxGeometry args={[0.24, 4.44, 1.15]} />
        <meshStandardMaterial
          map={tex.graniteMap}
          bumpMap={tex.graniteBump}
          bumpScale={0.03}
          color="#646d71"
          roughness={0.35}
          metalness={0.22}
        />
      </mesh>

      {/* Main Entrance Portal Assembly (+X, centered at z = -0.4) */}
      <group position={[3.72, 0, -0.4]}>
        {/* Tall Polished Dark Granite Portal Surround */}
        <mesh position={[0.04, 2.48, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.26, 4.44, 2.52]} />
          <meshStandardMaterial
            map={tex.graniteMap}
            bumpMap={tex.graniteBump}
            bumpScale={0.03}
            color="#464f53"
            roughness={0.26}
            metalness={0.32}
          />
        </mesh>

        {/* Crisp Black Trim Portal Frame */}
        <mesh position={[0.16, 4.38, 0]}>
          <boxGeometry args={[0.08, 0.14, 2.38]} />
          <meshStandardMaterial color="#151b19" roughness={0.3} metalness={0.5} />
        </mesh>

        {/* Metallic Signage Fascia ("مسجد الاصلاح / MASJID AL-ISHLAH / SOREANG INDAH") */}
        <mesh position={[0.19, 3.45, 0]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[2.18, 1.08]} />
          <meshStandardMaterial
            map={tex.portalSignMap}
            transparent
            roughness={0.28}
            metalness={0.55}
          />
        </mesh>

        {/* Embossed Gold Rub el Hizb Medallion Above Doorway (from Official Logo) */}
        <group position={[0.2, 2.62, 0]} rotation={[0, Math.PI / 2, 0]}>
          <mesh>
            <boxGeometry args={[0.38, 0.38, 0.04]} />
            <meshStandardMaterial color="#c8a96b" metalness={0.82} roughness={0.22} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 4]}>
            <boxGeometry args={[0.38, 0.38, 0.04]} />
            <meshStandardMaterial color="#c8a96b" metalness={0.82} roughness={0.22} />
          </mesh>
          <mesh position={[0, 0, 0.025]}>
            <circleGeometry args={[0.12, 16]} />
            <meshStandardMaterial color="#065f46" roughness={0.4} />
          </mesh>
        </group>

        {/* Recessed Vestibule & Warm Illuminated Prayer Hall Interior */}
        <mesh position={[-0.08, 1.24, 0]}>
          <boxGeometry args={[0.52, 2.18, 1.66]} />
          <meshStandardMaterial color="#0b241c" roughness={0.7} />
        </mesh>
        {/* Emerald Prayer Hall Carpet Floor glimpsed inside entrance */}
        <mesh position={[-0.02, 0.22, 0]}>
          <boxGeometry args={[0.68, 0.06, 1.64]} />
          <meshStandardMaterial color="#059669" roughness={0.9} />
        </mesh>
        {/* Dark Anodized Glass Double Doors */}
        <mesh position={[0.08, 1.24, -0.42]}>
          <boxGeometry args={[0.05, 2.12, 0.78]} />
          <meshStandardMaterial
            color="#10211c"
            roughness={0.12}
            metalness={0.65}
            transparent
            opacity={0.78}
          />
        </mesh>
        <mesh position={[0.08, 1.24, 0.42]}>
          <boxGeometry args={[0.05, 2.12, 0.78]} />
          <meshStandardMaterial
            color="#10211c"
            roughness={0.12}
            metalness={0.65}
            transparent
            opacity={0.78}
          />
        </mesh>
        {/* Warm Interior Sanctuary Point Light */}
        <pointLight
          ref={interiorLightRef}
          position={[0.4, 2.1, 0]}
          color="#f3d28b"
          intensity={2.4}
          distance={7}
          decay={2}
        />

        {/* Stepped Granite Threshold & Accessible Ramp + Stainless Handrails (exact photo detail!) */}
        <mesh position={[0.52, 0.14, 0]} receiveShadow castShadow>
          <boxGeometry args={[0.88, 0.28, 2.5]} />
          <meshStandardMaterial map={tex.graniteMap} color="#586164" roughness={0.55} />
        </mesh>
        <mesh position={[0.84, 0.08, 0.55]} rotation={[0, 0, -0.18]} receiveShadow>
          <boxGeometry args={[0.92, 0.12, 1.15]} />
          <meshStandardMaterial color="#677073" roughness={0.65} />
        </mesh>
        {/* Stainless Steel Handrail Posts & Rail */}
        {[0.38, 1.18].map((rx, idx) => (
          <mesh key={`rail-post-${idx}`} position={[rx, 0.58, 1.14]} castShadow>
            <cylinderGeometry args={[0.022, 0.022, 0.85, 8]} />
            <meshStandardMaterial color="#cfd7d5" metalness={0.85} roughness={0.2} />
          </mesh>
        ))}
        <mesh position={[0.78, 0.96, 1.14]} rotation={[0, 0, -0.14]} castShadow>
          <boxGeometry args={[0.88, 0.035, 0.035]} />
          <meshStandardMaterial color="#cfd7d5" metalness={0.85} roughness={0.2} />
        </mesh>
      </group>

      {/* ====================================================================
          6. REAR & SIDE FACADES (-Z AND -X) FOR FULL 360-DEGREE ORBIT INTEGRITY
         ==================================================================== */}
      {/* Rear Facade (-Z) Roster Bays & Mullions */}
      {[-2.2, -0.4, 1.4].map((bx, idx) => (
        <mesh key={`back-roster-${idx}`} position={[bx, 2.48, -3.79]} castShadow receiveShadow>
          <boxGeometry args={[1.38, 4.02, 0.1]} />
          <meshStandardMaterial
            map={tex.rosterMap}
            bumpMap={tex.rosterBump}
            bumpScale={0.05}
            color="#eaefec"
            roughness={0.65}
          />
        </mesh>
      ))}
      {[-3.0, -1.3, 0.5, 2.3].map((mx, idx) => (
        <mesh key={`back-mullion-${idx}`} position={[mx, 2.48, -3.86]} castShadow>
          <boxGeometry args={[0.17, 4.26, 0.18]} />
          <meshStandardMaterial color="#181f1d" roughness={0.32} metalness={0.4} />
        </mesh>
      ))}

      {/* Side Courtyard Facade (-X) with Roster Bays & Modern Side Canopy */}
      {[-2.0, 0.0, 2.0].map((bz, idx) => (
        <mesh key={`west-roster-${idx}`} position={[-3.99, 2.48, bz]} castShadow receiveShadow>
          <boxGeometry args={[0.1, 4.02, 1.4]} />
          <meshStandardMaterial
            map={tex.rosterMap}
            bumpMap={tex.rosterBump}
            bumpScale={0.05}
            color="#eaefec"
            roughness={0.65}
          />
        </mesh>
      ))}
      {[-2.85, -1.0, 1.0, 2.85].map((mz, idx) => (
        <mesh key={`west-mullion-${idx}`} position={[-4.06, 2.48, mz]} castShadow>
          <boxGeometry args={[0.18, 4.26, 0.17]} />
          <meshStandardMaterial color="#181f1d" roughness={0.32} metalness={0.4} />
        </mesh>
      ))}

      {/* ====================================================================
          7. SLENDER MODERN MINARET TOWER (BACK-LEFT, FAITHFUL TO PHOTO & LOGO)
         ==================================================================== */}
      <group position={[-2.55, 0, -2.15]}>
        {/* Lower structural plinth inside roof */}
        <mesh position={[0, 4.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.55, 4.8, 1.55]} />
          <meshStandardMaterial color="#e6ebe7" roughness={0.5} />
        </mesh>

        {/* Tall Crisp White Upper Minaret Shaft */}
        <mesh position={[0, 7.6, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.26, 6.2, 1.26]} />
          <meshStandardMaterial color="#f2f5f1" roughness={0.46} />
        </mesh>

        {/* Grey Recessed Vertical Architectural Channels on all 4 Minaret Faces */}
        {[
          [0, 7.6, 0.64, 0],
          [0, 7.6, -0.64, 0],
          [0.64, 7.6, 0, Math.PI / 2],
          [-0.64, 7.6, 0, Math.PI / 2],
        ].map(([mx, my, mz, mrot], idx) => (
          <group key={`minaret-face-${idx}`} position={[mx, my, mz]} rotation={[0, mrot, 0]}>
            <mesh>
              <boxGeometry args={[0.42, 5.4, 0.04]} />
              <meshStandardMaterial color="#70797b" roughness={0.48} />
            </mesh>
            {/* Dark charcoal inner framing stripe */}
            <mesh position={[0, 0, 0.025]}>
              <boxGeometry args={[0.14, 5.1, 0.02]} />
              <meshStandardMaterial color="#1c2321" roughness={0.35} metalness={0.4} />
            </mesh>
          </group>
        ))}

        {/* Cantilevered Black-Railed Adzan Balcony (exact silhouette from photo) */}
        <group position={[0, 6.45, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[1.92, 0.16, 1.92]} />
            <meshStandardMaterial color="#343d3a" roughness={0.42} metalness={0.45} />
          </mesh>
          {/* Steel railing bars around perimeter */}
          {[
            [0, 0.34, 0.92, 1.88, 0.05],
            [0, 0.34, -0.92, 1.88, 0.05],
            [0.92, 0.34, 0, 0.05, 1.88],
            [-0.92, 0.34, 0, 0.05, 1.88],
          ].map(([rx, ry, rz, rw, rd], idx) => (
            <group key={`balcony-rail-${idx}`}>
              <mesh position={[rx, ry + 0.2, rz]}>
                <boxGeometry args={[rw, 0.04, rd]} />
                <meshStandardMaterial color="#141a18" metalness={0.7} roughness={0.3} />
              </mesh>
              <mesh position={[rx, ry - 0.05, rz]}>
                <boxGeometry args={[rw, 0.03, rd]} />
                <meshStandardMaterial color="#141a18" metalness={0.7} roughness={0.3} />
              </mesh>
            </group>
          ))}
        </group>

        {/* Upper Geometric Crown Gallery & Golden Lantern */}
        <mesh position={[0, 10.82, 0]} castShadow>
          <boxGeometry args={[1.42, 0.24, 1.42]} />
          <meshStandardMaterial color="#37403e" roughness={0.4} />
        </mesh>
        <mesh position={[0, 11.35, 0]} castShadow>
          <cylinderGeometry args={[0.42, 0.56, 0.88, 8]} />
          <meshStandardMaterial
            color="#d8be86"
            emissive="#c8a96b"
            emissiveIntensity={0.45}
            metalness={0.68}
            roughness={0.28}
          />
        </mesh>
        <pointLight
          ref={minaretCrownLightRef}
          position={[0, 11.5, 0]}
          color="#ebd094"
          intensity={1.5}
          distance={9}
        />

        {/* Sleek Finial Mast & Crescent Moon (Hilal) */}
        <mesh position={[0, 12.22, 0]} castShadow>
          <cylinderGeometry args={[0.03, 0.055, 1.12, 10]} />
          <meshStandardMaterial color="#d8be86" metalness={0.88} roughness={0.18} />
        </mesh>
        <mesh position={[0, 12.88, 0]} rotation={[0, Math.PI / 4, 0.22]}>
          <torusGeometry args={[0.22, 0.038, 12, 28, Math.PI * 1.45]} />
          <meshStandardMaterial color="#e5cb8f" metalness={0.9} roughness={0.18} />
        </mesh>
      </group>

      {/* ====================================================================
          8. BOTANICAL PLANTERS & ARCHITECTURAL BOLLARDS
         ==================================================================== */}
      {frontLeftPlanters.map((pos, idx) => (
        <BotanicalPlanterCluster
          key={`planter-${idx}`}
          position={pos}
          scale={idx % 3 === 0 ? 1.15 : 0.92}
          variant={idx}
        />
      ))}

      {/* Corner architectural garden bollard lights */}
      {[
        [4.65, 0, 4.65],
        [-3.95, 0, 4.75],
        [4.75, 0, -3.95],
        [-4.65, 0, -4.45],
      ].map((bPos, idx) => (
        <CourtyardBollard
          key={`bollard-${idx}`}
          position={bPos as [number, number, number]}
          nightMaterialRef={nightEmissiveMats}
        />
      ))}

      {/* ====================================================================
          9. SUBTLE FLOATING ISLAMIC OCTAGRAMS & ATMOSPHERIC GOLDEN MOTES
         ==================================================================== */}
      <group ref={floatingStarsRef}>
        {[
          [5.4, 5.6, 3.8, 0.36],
          [-5.2, 6.4, 3.4, 0.3],
          [3.6, 7.8, -4.6, 0.32],
        ].map(([fx, fy, fz, fscale], idx) => (
          <group
            key={`geom-halo-${idx}`}
            position={[fx, fy, fz]}
            rotation={[0.35 * idx, 0.6 * idx, 0.25]}
            scale={fscale}
          >
            <mesh>
              <octahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color="#c8a96b"
                metalness={0.85}
                roughness={0.22}
                wireframe
                transparent
                opacity={0.48}
              />
            </mesh>
          </group>
        ))}
      </group>

      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[motesPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.07}
          color="#d8be86"
          transparent
          opacity={0.42}
          sizeAttenuation
        />
      </points>
    </group>
  );
}
