/**
 * Deterministic pseudo-random variation generator for Patrika Rubber Stamp.
 *
 * Simulates the subtle physical variations of a person pressing the same
 * physical rubber stamp onto different pages in a notebook.
 */

export interface StampVariation {
  /** Rotation angle in degrees (e.g. -4.5deg to +4.5deg) */
  rotation: number;
  /** Horizontal placement offset in px (e.g. -4px to +4px) */
  offsetX: number;
  /** Vertical placement offset in px (e.g. -3px to +3px) */
  offsetY: number;
  /** Overall ink opacity (e.g. 0.72 to 0.88) */
  opacity: number;
  /** Outer ring stroke width (e.g. 1.6 to 2.0) */
  outerStrokeWidth: number;
  /** Outer ring stroke opacity (e.g. 0.80 to 0.92) */
  outerStrokeOpacity: number;
  /** Inner ring stroke width (e.g. 1.0 to 1.3) */
  innerStrokeWidth: number;
  /** Inner ring stroke opacity (e.g. 0.65 to 0.80) */
  innerStrokeOpacity: number;
  /** Micro-eccentricity center shift for inner ring (e.g. -0.4 to +0.4) */
  innerCenterX: number;
  innerCenterY: number;
  /** Directional ink pressure gradient angle in degrees */
  gradientAngle: number;
  /** Ink pressure gradient stop opacities */
  gradientStartOpacity: number;
  gradientEndOpacity: number;
  /** Subtle stroke dash gap variation */
  outerDashGap: number;
  innerDashGap: number;
}

/**
 * Fast 32-bit FNV-1a hash for string seeds.
 */
export function hashSeed(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  }
  return h >>> 0;
}

/**
 * Mulberry32 PRNG.
 * Takes a 32-bit unsigned integer seed and returns a float in [0, 1).
 */
export function createPRNG(seed: number): () => number {
  let s = seed >>> 0;
  return function () {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Computes deterministic physical stamp variations for a given stable note identifier.
 *
 * The variations simulate:
 * 1. Hand placement angle (-4.2deg to +3.8deg)
 * 2. Positional shift (-3.5px to +3.5px horizontal, -2.5px to +2.5px vertical)
 * 3. Ink pressure & absorption (overall opacity 0.72 - 0.88, directional gradient)
 * 4. Micro-imperfections in ring concentricity and stroke pressure
 */
export function getStampVariation(noteId: string): StampVariation {
  const seed = hashSeed(noteId);
  const rand = createPRNG(seed);

  // 1. Rotation: range approx -4.5deg to +4.0deg (most stamps cluster between -2.5 and +2.0)
  // Slightly biased towards negative angle to match notebook margin handwriting tilt
  const rawR = rand();
  const rotation = Number(((rawR * 8.5 - 4.5)).toFixed(1));

  // 2. Position offsets: safe within card header boundaries
  const offsetX = Number(((rand() * 7 - 3.5)).toFixed(1)); // -3.5px to +3.5px
  const offsetY = Number(((rand() * 5 - 2.5)).toFixed(1)); // -2.5px to +2.5px

  // 3. Ink opacity & pressure
  const opacity = Number((0.72 + rand() * 0.16).toFixed(2)); // 0.72 to 0.88

  // Outer ring
  const outerStrokeWidth = Number((1.6 + rand() * 0.4).toFixed(2)); // 1.6 to 2.0
  const outerStrokeOpacity = Number((0.80 + rand() * 0.12).toFixed(2)); // 0.80 to 0.92
  const outerDashGap = Number((0.6 + rand() * 0.6).toFixed(2)); // 0.6 to 1.2

  // Inner ring
  const innerStrokeWidth = Number((1.0 + rand() * 0.3).toFixed(2)); // 1.0 to 1.3
  const innerStrokeOpacity = Number((0.65 + rand() * 0.15).toFixed(2)); // 0.65 to 0.80
  const innerDashGap = Number((0.4 + rand() * 0.5).toFixed(2)); // 0.4 to 0.9

  // Ring micro-eccentricity (barely noticeable at 96px, prevents mechanical CAD look)
  const innerCenterX = Number((50 + (rand() * 0.6 - 0.3)).toFixed(2)); // 49.7 to 50.3
  const innerCenterY = Number((50 + (rand() * 0.6 - 0.3)).toFixed(2)); // 49.7 to 50.3

  // Directional ink pressure gradient
  const gradientAngle = Math.round(rand() * 360);
  const gradientStartOpacity = Number((0.95 + rand() * 0.05).toFixed(2)); // 0.95 to 1.0
  const gradientEndOpacity = Number((0.80 + rand() * 0.10).toFixed(2)); // 0.80 to 0.90

  return {
    rotation,
    offsetX,
    offsetY,
    opacity,
    outerStrokeWidth,
    outerStrokeOpacity,
    innerStrokeWidth,
    innerStrokeOpacity,
    innerCenterX,
    innerCenterY,
    gradientAngle,
    gradientStartOpacity,
    gradientEndOpacity,
    outerDashGap,
    innerDashGap,
  };
}
