/**
 * Defensive reader for the declarative Scene3D scene graph: primitive shapes,
 * numeric transforms and colors only. No textures, URLs, scripts or shaders.
 */

export type Scene3DShape = "box" | "sphere" | "cone" | "cylinder" | "torus";
export type Scene3DVec3 = readonly [number, number, number];
export type Scene3DSize = number | Scene3DVec3;

export interface Scene3DMesh {
  readonly shape: Scene3DShape;
  readonly color: string | null;
  readonly position: Scene3DVec3;
  readonly rotation: Scene3DVec3;
  readonly scale: Scene3DSize;
  readonly size: Scene3DSize | null;
  /** 0..1; 1 is opaque. */
  readonly opacity: number;
  readonly metalness: number;
  readonly roughness: number;
}

export interface Scene3DScene {
  readonly meshes: readonly Scene3DMesh[];
  /** Ambient light intensity, 0..2.5. */
  readonly ambient: number;
  readonly background: string | null;
}

export interface Scene3DResult {
  readonly scene: Scene3DScene | null;
  readonly problem: string | null;
  readonly skipped: number;
}

const SHAPES: readonly Scene3DShape[] = ["box", "sphere", "cone", "cylinder", "torus"];
const MAX_MESHES = 32;
const SAFE_COLOR =
  /^(?:#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})|[a-z]{3,20}|rgba?\([\d.,\s%]{1,48}\))$/i;

function finite(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function vec3(value: unknown, fallback: Scene3DVec3): Scene3DVec3 {
  if (!Array.isArray(value) || value.length < 3) return fallback;
  const a = finite(value[0]);
  const b = finite(value[1]);
  const c = finite(value[2]);
  if (a === null || b === null || c === null) return fallback;
  return [a, b, c];
}

function readScale(value: unknown): Scene3DSize {
  if (Array.isArray(value)) {
    const v = vec3(value, [1, 1, 1]);
    return [clamp(v[0], 0.05, 20), clamp(v[1], 0.05, 20), clamp(v[2], 0.05, 20)];
  }
  const n = finite(value);
  return n === null ? 1 : clamp(n, 0.05, 20);
}

function readSize(value: unknown): Scene3DSize | null {
  if (Array.isArray(value)) {
    // Cone / cylinder / torus use [radius, height] or [radius, tube]; Box uses
    // [w, h, d]. Widen a two-value pair to a triple so every shape gets numbers.
    if (value.length === 0) return null;
    const a = finite(value[0]);
    const b = value.length >= 2 ? finite(value[1]) : a;
    const c = value.length >= 3 ? finite(value[2]) : b;
    if (a === null || b === null || c === null) return null;
    return [clamp(a, 0.05, 50), clamp(b, 0.05, 50), clamp(c, 0.05, 50)];
  }
  const n = finite(value);
  return n === null ? null : clamp(n, 0.05, 50);
}

function safeColor(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const text = value.trim();
  return SAFE_COLOR.test(text) ? text : null;
}

function unit(value: unknown, fallback: number): number {
  const n = finite(value);
  return n === null ? fallback : clamp(n, 0, 1);
}

/** Read `props.meshes`, `props.ambient`, `props.background` into a safe scene. */
export function readScene3D(props: Readonly<Record<string, unknown>>): Scene3DResult {
  const raw = props.meshes;
  if (!Array.isArray(raw)) {
    return { scene: null, problem: "Scene3D needs a meshes list", skipped: 0 };
  }
  const meshes: Scene3DMesh[] = [];
  let skipped = 0;
  for (const item of raw.slice(0, MAX_MESHES)) {
    if (typeof item !== "object" || item === null || Array.isArray(item)) {
      skipped += 1;
      continue;
    }
    const rec = item as Record<string, unknown>;
    const shapeText = typeof rec.shape === "string" ? rec.shape.trim().toLowerCase() : "";
    if (!(SHAPES as readonly string[]).includes(shapeText)) {
      skipped += 1;
      continue;
    }
    meshes.push({
      shape: shapeText as Scene3DShape,
      color: safeColor(rec.color),
      position: vec3(rec.position, [0, 0, 0]),
      rotation: vec3(rec.rotation, [0, 0, 0]),
      scale: readScale(rec.scale),
      size: readSize(rec.size),
      opacity: unit(rec.opacity, 1),
      metalness: unit(rec.metalness, 0.15),
      roughness: unit(rec.roughness, 0.35),
    });
  }
  if (meshes.length === 0) {
    return { scene: null, problem: "Scene3D has no valid meshes (shape must be box, sphere, cone, cylinder or torus)", skipped };
  }
  const ambientValue = finite(props.ambient);
  return {
    scene: {
      meshes,
      ambient: ambientValue === null ? 0.8 : clamp(ambientValue, 0, 2.5),
      background: safeColor(props.background),
    },
    problem: null,
    skipped,
  };
}
