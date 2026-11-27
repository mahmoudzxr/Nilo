"use client";

/**
 * PipelineScene — the R3F canvas for the "Idea → Shipped" hero.
 *
 * Purpose:
 *   The camera flies forward down a corridor past five recognizable stations
 *   (idea spark → design frame → code slab → cloud deploy → finished device),
 *   while a light pulse travels the connecting rail — the visitor's idea moving
 *   through Nilo's process into a shipped product. Positions and copy come from
 *   `pipeline.ts`; this file only draws and animates.
 *
 * Dependencies: @react-three/fiber, @react-three/drei, three, framer-motion (type only).
 *
 * Performance notes:
 *   - Recognizable but light placeholder geometry (Phase 1). Phase 2 swaps the
 *     final device screen for real Nilo UI / a Higgsfield asset.
 *   - No per-frame React state: motion is applied by mutating refs in useFrame.
 *   - White fog fades distant stations into the page background for clean depth.
 *   - `quality` drives dpr + env resolution for a lighter mobile tier.
 */

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import type { MotionValue } from "framer-motion";
import {
  CanvasTexture,
  CatmullRomCurve3,
  MathUtils,
  SRGBColorSpace,
  Vector3,
  type Group,
  type Mesh,
  type Material,
  type MeshBasicMaterial,
} from "three";
import {
  STAGES,
  cameraZAtProgress,
  clamp01,
  smoothstep,
  stageVisibility,
  type PipelineStage,
} from "./pipeline";

// Brand tokens (nilo_identity.jpeg + Docs/09_DESIGN_TOKENS): emerald accent,
// deep navy base, soft glass, near-white fog.
const ACCENT = "#10b991";
const ACCENT_BRIGHT = "#34d399";
const NAVY = "#091320";
const NAVY_2 = "#1f2a44";
const GLASS = "#e6f2ee";
const FOG = "#f6f9f8";

export type SceneQuality = "high" | "low";

/* ----------------------------- station shapes ----------------------------- */

/** 01 — a glass spark: the idea. */
function IdeaSpark() {
  return (
    <group>
      <mesh>
        <icosahedronGeometry args={[0.55, 1]} />
        <meshPhysicalMaterial
          transparent
          opacity={0}
          color={GLASS}
          transmission={0.9}
          thickness={1}
          roughness={0.14}
          ior={1.3}
          emissive={ACCENT}
          emissiveIntensity={0.4}
          attenuationColor={ACCENT}
          attenuationDistance={2}
        />
      </mesh>
    </group>
  );
}

/** 02 — a wireframe design frame (a mockup being drawn). */
function DesignFrame() {
  const bar = 0.05;
  const w = 1.5;
  const h = 1;
  return (
    <group>
      {/* frame edges */}
      <mesh position={[0, h / 2, 0]}>
        <boxGeometry args={[w, bar, bar]} />
        <meshStandardMaterial transparent opacity={0} color={ACCENT} emissive={ACCENT} emissiveIntensity={0.5} toneMapped={false} />
      </mesh>
      <mesh position={[0, -h / 2, 0]}>
        <boxGeometry args={[w, bar, bar]} />
        <meshStandardMaterial transparent opacity={0} color={ACCENT} emissive={ACCENT} emissiveIntensity={0.5} toneMapped={false} />
      </mesh>
      <mesh position={[-w / 2, 0, 0]}>
        <boxGeometry args={[bar, h, bar]} />
        <meshStandardMaterial transparent opacity={0} color={ACCENT} emissive={ACCENT} emissiveIntensity={0.5} toneMapped={false} />
      </mesh>
      <mesh position={[w / 2, 0, 0]}>
        <boxGeometry args={[bar, h, bar]} />
        <meshStandardMaterial transparent opacity={0} color={ACCENT} emissive={ACCENT} emissiveIntensity={0.5} toneMapped={false} />
      </mesh>
      {/* inner blocks = layout being designed */}
      <mesh position={[-0.35, 0.2, 0]}>
        <boxGeometry args={[0.5, 0.3, 0.02]} />
        <meshStandardMaterial transparent opacity={0} color={GLASS} roughness={0.4} />
      </mesh>
      <mesh position={[0.4, -0.15, 0]}>
        <boxGeometry args={[0.55, 0.45, 0.02]} />
        <meshStandardMaterial transparent opacity={0} color={GLASS} roughness={0.4} />
      </mesh>
    </group>
  );
}

/** 03 — a code slab: real code, written by hand. */
function CodeSlab() {
  const lines = [0.7, 0.45, 0.6, 0.3, 0.5];
  return (
    <group>
      <mesh>
        <boxGeometry args={[1.5, 1, 0.06]} />
        <meshPhysicalMaterial transparent opacity={0} color={GLASS} transmission={0.4} thickness={0.4} roughness={0.2} clearcoat={0.6} />
      </mesh>
      {lines.map((len, i) => (
        <mesh key={i} position={[-0.68 + len / 2, 0.32 - i * 0.15, 0.04]}>
          <boxGeometry args={[len, 0.05, 0.01]} />
          <meshStandardMaterial transparent opacity={0} color={ACCENT} emissive={ACCENT} emissiveIntensity={0.7} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

/** 04 — cloud deploy: shipped to production. */
function CloudDeploy() {
  return (
    <group>
      {[[-0.35, 0, 0], [0.35, 0.06, 0], [0, 0.28, 0]].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]}>
          <sphereGeometry args={[0.42, 24, 24]} />
          <meshPhysicalMaterial transparent opacity={0} color={GLASS} transmission={0.55} thickness={0.6} roughness={0.25} clearcoat={0.7} />
        </mesh>
      ))}
      {[[-0.2, 0.7, 0], [0.12, 0.9, 0], [0.32, 0.66, 0]].map((p, i) => (
        <mesh key={`u${i}`} position={p as [number, number, number]}>
          <boxGeometry args={[0.12, 0.12, 0.12]} />
          <meshStandardMaterial transparent opacity={0} color={ACCENT} emissive={ACCENT} emissiveIntensity={0.6} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------- brand screen textures -------------------------- */

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/**
 * Draws an exact-brand Nilo UI to a canvas → a crisp screen texture. Zero
 * credits and pixel-perfect brand colors (unlike a generated screenshot, which
 * garbles UI text). Deterministic data so it renders identically every time.
 */
function makeScreenTexture(kind: "dashboard" | "app"): CanvasTexture {
  const canvas = document.createElement("canvas");
  const w = kind === "dashboard" ? 1024 : 520;
  const h = kind === "dashboard" ? 600 : 1040;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, "#0b1729");
  bg.addColorStop(1, NAVY);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const pad = Math.round(w * 0.06);
  const card = "rgba(255,255,255,0.05)";
  const cardBorder = "rgba(255,255,255,0.10)";
  const sub = "rgba(255,255,255,0.55)";

  // header: emerald N tile + "Nilo" wordmark
  ctx.textBaseline = "middle";
  ctx.fillStyle = ACCENT;
  roundRect(ctx, pad, pad, 40, 40, 10);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 30px Poppins, system-ui, sans-serif";
  ctx.fillText("Nilo", pad + 54, pad + 20);

  if (kind === "dashboard") {
    const stats = [
      { label: "Revenue", value: "+92%" },
      { label: "Active users", value: "3,481" },
      { label: "Uptime", value: "99.9%" },
    ];
    const cw = (w - pad * 2 - 32) / 3;
    stats.forEach((s, i) => {
      const x = pad + i * (cw + 16);
      const y = pad + 64;
      ctx.fillStyle = card;
      roundRect(ctx, x, y, cw, 96, 14);
      ctx.fill();
      ctx.strokeStyle = cardBorder;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = sub;
      ctx.font = "500 18px system-ui";
      ctx.fillText(s.label, x + 18, y + 30);
      ctx.fillStyle = ACCENT_BRIGHT;
      ctx.font = "700 34px system-ui";
      ctx.fillText(s.value, x + 18, y + 66);
    });

    // area chart card
    const chx = pad;
    const chy = pad + 180;
    const chw = w - pad * 2;
    const chh = h - chy - pad - 96;
    ctx.fillStyle = card;
    roundRect(ctx, chx, chy, chw, chh, 16);
    ctx.fill();
    ctx.strokeStyle = cardBorder;
    ctx.stroke();

    const pts = [0.2, 0.35, 0.28, 0.5, 0.62, 0.55, 0.78, 0.92];
    const gx = chx + 24;
    const gw = chw - 48;
    const gy = chy + 24;
    const gh = chh - 48;
    ctx.beginPath();
    pts.forEach((p, i) => {
      const px = gx + (i / (pts.length - 1)) * gw;
      const py = gy + (1 - p) * gh;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.strokeStyle = ACCENT;
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.lineTo(gx + gw, gy + gh);
    ctx.lineTo(gx, gy + gh);
    ctx.closePath();
    const fill = ctx.createLinearGradient(0, gy, 0, gy + gh);
    fill.addColorStop(0, "rgba(16,185,145,0.35)");
    fill.addColorStop(1, "rgba(16,185,145,0)");
    ctx.fillStyle = fill;
    ctx.fill();

    // bottom bar row
    const bars = [0.5, 0.7, 0.45, 0.85, 0.6, 0.78, 0.55];
    const slot = (w - pad * 2) / bars.length;
    bars.forEach((b, i) => {
      const bh = b * 64;
      const x = pad + i * slot;
      const y = h - pad - bh;
      ctx.fillStyle = i % 2 ? ACCENT : ACCENT_BRIGHT;
      roundRect(ctx, x, y, slot - 12, bh, 5);
      ctx.fill();
    });
  } else {
    ctx.fillStyle = sub;
    ctx.font = "500 22px system-ui";
    ctx.fillText("Monthly growth", pad, pad + 96);
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 72px system-ui";
    ctx.fillText("+38%", pad, pad + 158);

    const chx = pad;
    const chy = pad + 214;
    const chw = w - pad * 2;
    const chh = 300;
    ctx.fillStyle = card;
    roundRect(ctx, chx, chy, chw, chh, 18);
    ctx.fill();
    const pts = [0.25, 0.4, 0.32, 0.55, 0.7, 0.62, 0.88];
    const gx = chx + 24;
    const gw = chw - 48;
    const gy = chy + 24;
    const gh = chh - 48;
    ctx.beginPath();
    pts.forEach((p, i) => {
      const px = gx + (i / (pts.length - 1)) * gw;
      const py = gy + (1 - p) * gh;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.strokeStyle = ACCENT;
    ctx.lineWidth = 5;
    ctx.stroke();

    ["Design", "Build", "Deploy"].forEach((t, i) => {
      const y = chy + chh + 40 + i * 84;
      ctx.fillStyle = card;
      roundRect(ctx, pad, y, w - pad * 2, 64, 14);
      ctx.fill();
      ctx.fillStyle = ACCENT;
      roundRect(ctx, pad + 16, y + 16, 32, 32, 8);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = "600 24px system-ui";
      ctx.fillText(t, pad + 64, y + 32);
      ctx.fillStyle = ACCENT_BRIGHT;
      ctx.font = "600 22px system-ui";
      ctx.fillText("Done", w - pad - 88, y + 32);
    });

    ctx.fillStyle = ACCENT;
    roundRect(ctx, pad, h - pad - 88, w - pad * 2, 72, 16);
    ctx.fill();
    ctx.fillStyle = NAVY;
    ctx.font = "700 28px system-ui";
    ctx.textAlign = "center";
    ctx.fillText("Let's grow", w / 2, h - pad - 50);
    ctx.textAlign = "left";
  }

  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/** 05 — the finished product: real Nilo UI on a laptop + phone. */
function ProductDevice() {
  const dashboard = useMemo(() => makeScreenTexture("dashboard"), []);
  const app = useMemo(() => makeScreenTexture("app"), []);
  return (
    <group>
      {/* laptop base */}
      <mesh position={[0, -0.35, 0]}>
        <boxGeometry args={[1.7, 0.07, 1.05]} />
        <meshPhysicalMaterial transparent opacity={0} color={NAVY_2} metalness={0.7} roughness={0.3} />
      </mesh>
      {/* laptop lid / bezel */}
      <mesh position={[0, 0.16, -0.46]} rotation={[-0.32, 0, 0]}>
        <boxGeometry args={[1.7, 1.02, 0.05]} />
        <meshStandardMaterial transparent opacity={0} color={NAVY} roughness={0.5} metalness={0.2} />
      </mesh>
      {/* laptop live screen — real dashboard */}
      <mesh position={[0, 0.17, -0.433]} rotation={[-0.32, 0, 0]}>
        <planeGeometry args={[1.55, 0.9]} />
        <meshBasicMaterial transparent opacity={0} map={dashboard} toneMapped={false} />
      </mesh>
      {/* phone body */}
      <mesh position={[1.2, -0.05, 0.2]} rotation={[0, -0.4, 0]}>
        <boxGeometry args={[0.44, 0.86, 0.05]} />
        <meshStandardMaterial transparent opacity={0} color={NAVY} roughness={0.5} metalness={0.2} />
      </mesh>
      {/* phone live screen — real app */}
      <mesh position={[1.176, -0.05, 0.222]} rotation={[0, -0.4, 0]}>
        <planeGeometry args={[0.36, 0.76]} />
        <meshBasicMaterial transparent opacity={0} map={app} toneMapped={false} />
      </mesh>
    </group>
  );
}

function StageShape({ id }: { id: PipelineStage["id"] }) {
  switch (id) {
    case "idea":
      return <IdeaSpark />;
    case "design":
      return <DesignFrame />;
    case "build":
      return <CodeSlab />;
    case "deploy":
      return <CloudDeploy />;
    case "shipped":
      return <ProductDevice />;
  }
}

/** Positions a station and fades it in/out by camera proximity. */
function Station({ stage }: { stage: PipelineStage }) {
  const ref = useRef<Group>(null);
  const [x, y, z] = stage.position;

  useFrame((state) => {
    const group = ref.current;
    if (!group) return;
    const t = state.clock.elapsedTime;
    // Visibility follows the ACTUAL camera, not the scroll target — during a
    // fast scroll the camera lags behind (damped), and fading against the
    // target would show stations the camera isn't actually near.
    const vis = stageVisibility(state.camera.position.z, z);
    group.scale.setScalar(0.9 + vis * 0.1);
    group.position.set(x, y + Math.sin(t * 0.6 + stage.index) * 0.05 * vis, z);
    group.rotation.y = Math.sin(t * 0.25 + stage.index) * 0.15 * vis;
    // Uniform fade: every material in the station follows presence.
    group.traverse((obj) => {
      const mesh = obj as Mesh;
      const mat = mesh.material as Material | undefined;
      if (mat && !Array.isArray(mat)) mat.opacity = vis;
    });
  });

  return (
    <group ref={ref}>
      <StageShape id={stage.id} />
    </group>
  );
}

/**
 * The connecting rail + a light pulse = the idea flowing forward. Both fade in
 * as the journey starts so the scroll-top hero stays minimal (the hero spec's
 * "Scroll 0% — minimal environment").
 */
function Rail({ progress }: { progress: MotionValue<number> }) {
  const pulseRef = useRef<Mesh>(null);
  const tubeMatRef = useRef<MeshBasicMaterial>(null);
  const curve = useMemo(
    () =>
      new CatmullRomCurve3(
        STAGES.map((s) => new Vector3(...s.position)),
        false,
        "catmullrom",
        0.5,
      ),
    [],
  );

  useFrame(() => {
    const p = clamp01(progress.get());
    const reveal = smoothstep(0.02, 0.08, p);
    if (pulseRef.current) {
      pulseRef.current.position.copy(curve.getPointAt(p));
      pulseRef.current.scale.setScalar(Math.max(reveal, 0.0001));
    }
    if (tubeMatRef.current) tubeMatRef.current.opacity = 0.22 * reveal;
  });

  return (
    <group>
      <mesh>
        <tubeGeometry args={[curve, 80, 0.02, 8, false]} />
        <meshBasicMaterial
          ref={tubeMatRef}
          color={ACCENT}
          transparent
          opacity={0}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshBasicMaterial color={ACCENT} toneMapped={false} />
      </mesh>
    </group>
  );
}

/** Forward dolly down the corridor + smoothed pointer parallax. No spin. */
function CameraRig({
  progress,
  quality,
}: {
  progress: MotionValue<number>;
  quality: SceneQuality;
}) {
  const parallax = quality === "low" ? 0.15 : 0.5;
  useFrame((state, delta) => {
    const cam = state.camera;
    const camZ = cameraZAtProgress(progress.get());
    const targetX = state.pointer.x * parallax;
    const targetY = 0.8 + state.pointer.y * parallax * 0.5;
    // Frame-rate-independent damping. The z rate is high enough that the
    // camera catches a fast Lenis fling within ~half a second — a lagging
    // camera left old stations on screen behind the freshly-returned intro.
    cam.position.x = MathUtils.damp(cam.position.x, targetX, 3, delta);
    cam.position.y = MathUtils.damp(cam.position.y, targetY, 3, delta);
    cam.position.z = MathUtils.damp(cam.position.z, camZ, 5, delta);
    cam.lookAt(0, 0.1, cam.position.z - 10);
  });
  return null;
}

export default function PipelineScene({
  progress,
  quality = "high",
}: {
  progress: MotionValue<number>;
  quality?: SceneQuality;
}) {
  const dpr: [number, number] = quality === "low" ? [1, 1.5] : [1, 2];
  const envResolution = quality === "low" ? 128 : 256;

  return (
    <Canvas
      camera={{ position: [0, 0.8, 5], fov: 46 }}
      dpr={dpr}
      gl={{ antialias: true, alpha: true }}
    >
      <fog attach="fog" args={[FOG, 10, 46]} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 8, 5]} intensity={0.8} color="#fff5e6" />
      <directionalLight position={[-6, 3, -6]} intensity={0.35} color={ACCENT} />

      <Environment resolution={envResolution}>
        <Lightformer form="rect" intensity={2} position={[0, 4, 2]} scale={[10, 4, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={1} position={[-5, 1, -3]} scale={[6, 6, 1]} color="#dff0ea" />
        <Lightformer form="ring" intensity={1.4} position={[4, 2, 4]} scale={3} color={ACCENT} />
      </Environment>

      <CameraRig progress={progress} quality={quality} />
      <Rail progress={progress} />
      {STAGES.map((stage) => (
        <Station key={stage.id} stage={stage} />
      ))}
    </Canvas>
  );
}
