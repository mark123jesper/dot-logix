"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { logoLayers } from "@/lib/logo-geometry";

export type LogoSceneProps = {
  slide: number;
  paused: boolean;
  compact?: boolean;
};

/** Per-slide lighting moods, taken from the original artwork's palette. */
const ACCENTS = [
  ["#ff2079", "#6fe0ff"],
  ["#e92efb", "#ff2079"],
  ["#ff6f91", "#ffd166"],
];

const AURA_COLORS = ["#ff2079", "#a855f7", "#ff8a5c"].map(
  (value) => new THREE.Color(value),
);

const MATERIALS: Record<
  string,
  { metalness: number; roughness: number; emissive: string; emissiveIntensity: number }
> = {
  "#ff2079": {
    metalness: 0.3,
    roughness: 0.42,
    emissive: "#ff2079",
    emissiveIntensity: 0.4,
  },
  "#160a55": {
    metalness: 0.5,
    roughness: 0.36,
    emissive: "#4408d4",
    emissiveIntensity: 0.45,
  },
  "#4a0fd0": {
    metalness: 0.28,
    roughness: 0.3,
    emissive: "#7a45ff",
    emissiveIntensity: 0.5,
  },
};

/** Soft radial sprite that sits behind the mark like studio haze. */
function GlowDisc({ slide }: { slide: number }) {
  const material = useRef<THREE.MeshBasicMaterial>(null);
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 256;
    const context = canvas.getContext("2d");
    if (context) {
      const gradient = context.createRadialGradient(128, 128, 0, 128, 128, 128);
      gradient.addColorStop(0, "rgba(255,255,255,1)");
      gradient.addColorStop(0.4, "rgba(255,255,255,0.34)");
      gradient.addColorStop(1, "rgba(255,255,255,0)");
      context.fillStyle = gradient;
      context.fillRect(0, 0, 256, 256);
    }
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    return map;
  }, []);

  useEffect(() => () => texture.dispose(), [texture]);

  useFrame((_, delta) => {
    const m = material.current;
    if (!m) return;
    m.color.lerp(AURA_COLORS[slide % AURA_COLORS.length], Math.min(delta * 2, 1));
  });

  return (
    <mesh position={[0, 1.1, -2.4]}>
      <planeGeometry args={[12, 12]} />
      <meshBasicMaterial
        ref={material}
        map={texture}
        color={AURA_COLORS[0]}
        transparent
        opacity={0.34}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

function LogoMark({ slide, paused, compact }: LogoSceneProps) {
  const outer = useRef<THREE.Group>(null);
  const drift = useRef<THREE.Group>(null);
  const time = useRef(0);
  const grow = useRef(0.25);

  // The mark is extruded once from the traced artwork, one slab per colour.
  const parts = useMemo(
    () =>
      logoLayers.flatMap((layer) =>
        layer.shapes.map(({ points, holes }) => {
          const shape = new THREE.Shape(
            points.map(([x, y]) => new THREE.Vector2(x, y)),
          );
          holes.forEach((hole) => {
            shape.holes.push(
              new THREE.Path(hole.map(([x, y]) => new THREE.Vector2(x, y))),
            );
          });

          const geometry = new THREE.ExtrudeGeometry(shape, {
            depth: layer.depth,
            bevelEnabled: true,
            bevelThickness: 0.012,
            bevelSize: 0.009,
            bevelSegments: 2,
            curveSegments: 4,
            steps: 1,
          });
          geometry.translate(0, 0, -layer.depth / 2);

          return {
            key: `${layer.color}-${points[0][0]}`,
            geometry,
            color: layer.color,
            material:
              MATERIALS[layer.color] ?? {
                metalness: 0.45,
                roughness: 0.3,
                emissive: layer.color,
                emissiveIntensity: 0.25,
              },
          };
        }),
      ),
    [],
  );

  useEffect(() => () => parts.forEach((part) => part.geometry.dispose()), [parts]);

  useFrame((state, delta) => {
    if (paused) return;
    const dt = Math.min(delta, 0.05);
    time.current += dt;
    const t = time.current;

    grow.current = THREE.MathUtils.lerp(grow.current, 1, Math.min(dt * 2.4, 1));
    const base = compact ? 2.35 : 2.65;

    if (drift.current) {
      drift.current.scale.setScalar(base * grow.current);
      // A full turntable would turn the mark edge-on and unreadable, so it turns
      // a little either side of face-on instead, with the same float and roll.
      drift.current.position.y = Math.sin(t * 0.5) * 0.15;
      drift.current.position.x = Math.sin(t * 0.31) * 0.08;
      drift.current.rotation.y = Math.sin(t * 0.3) * 0.76;
      drift.current.rotation.x = Math.sin(t * 0.37) * 0.15;
      drift.current.rotation.z = Math.sin(t * 0.23) * 0.09;
    }

    if (outer.current) {
      // Touch screens have no pointer to follow, so the mark drifts on its own.
      outer.current.rotation.y = THREE.MathUtils.lerp(
        outer.current.rotation.y,
        compact ? 0 : state.pointer.x * 0.2,
        0.05,
      );
      outer.current.rotation.x = THREE.MathUtils.lerp(
        outer.current.rotation.x,
        compact ? 0 : -state.pointer.y * 0.14,
        0.05,
      );
    }
  });

  return (
    <group ref={outer} position={[0, compact ? 1.45 : 1.12, 0]}>
      <group ref={drift}>
        {parts.map((part) => (
          <mesh key={part.key} geometry={part.geometry}>
            <meshStandardMaterial
              color={part.color}
              metalness={part.material.metalness}
              roughness={part.material.roughness}
              emissive={part.material.emissive}
              emissiveIntensity={part.material.emissiveIntensity}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Lights({ slide }: { slide: number }) {
  const palette = ACCENTS[slide % ACCENTS.length];
  return (
    <>
      <ambientLight intensity={0.78} />
      <directionalLight position={[4, 6, 8]} intensity={0.95} color="#ffffff" />
      <directionalLight
        position={[-6, -2, -4]}
        intensity={0.55}
        color={palette[1]}
      />
      <pointLight
        position={[5, 3, 6]}
        intensity={60}
        distance={26}
        decay={2}
        color={palette[0]}
      />
      <pointLight
        position={[-6, -3, 4]}
        intensity={28}
        distance={26}
        decay={2}
        color={palette[1]}
      />
    </>
  );
}

export default function LogoScene({
  slide,
  paused,
  compact = false,
}: LogoSceneProps) {
  return (
    <Canvas
      dpr={[1, compact ? 1.4 : 1.7]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, compact ? 10 : 9], fov: compact ? 58 : 50 }}
      style={{ width: "100%", height: "100%", touchAction: "pan-y" }}
      onCreated={({ gl: renderer }) => renderer.setClearColor(0x000000, 0)}
    >
      <GlowDisc slide={slide} />
      <LogoMark slide={slide} paused={paused} compact={compact} />
      <Lights slide={slide} />
    </Canvas>
  );
}
