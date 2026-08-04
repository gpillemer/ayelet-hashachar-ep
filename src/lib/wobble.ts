/**
 * The cover is one marker pen. So every rule, border and scrubber on this site is
 * a drawn stroke rather than a 1px CSS border. These generators are deterministic
 * (seeded) so the server and the client agree on the same path.
 */

function rng(seed: number) {
  let t = seed + 0x6d2b79f5;
  return () => {
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A near-horizontal stroke across a 100 x 8 box. Use preserveAspectRatio="none". */
export function wobbleLine(seed: number, segments = 14, amplitude = 1.1): string {
  const next = rng(seed);
  const mid = 4;
  const step = 100 / segments;
  let d = `M 0 ${(mid + (next() - 0.5) * amplitude).toFixed(2)}`;
  for (let i = 1; i <= segments; i++) {
    const x = i * step;
    const y = mid + (next() - 0.5) * amplitude * 2;
    const cx = x - step / 2;
    const cy = mid + (next() - 0.5) * amplitude * 2.2;
    d += ` Q ${cx.toFixed(2)} ${cy.toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return d;
}

/**
 * A once-round circle in a 100 x 100 box. Control points sit on the arc (radius
 * scaled by 1/cos(half-step)) so the curve stays round instead of reading as a
 * polygon, with the jitter applied on top.
 */
export function wobbleCircle(seed: number, segments = 12, jitter = 2.6): string {
  const next = rng(seed);
  const base = 43;
  const step = (Math.PI * 2) / segments;
  const bulge = 1 / Math.cos(step / 2);

  const at = (angle: number, radius: number): [number, number] => [
    50 + Math.cos(angle) * radius,
    50 + Math.sin(angle) * radius,
  ];

  const radii = Array.from({ length: segments }, () => base + (next() - 0.5) * jitter);
  const start = at(0, radii[0]);
  let d = `M ${start[0].toFixed(2)} ${start[1].toFixed(2)}`;

  for (let i = 1; i <= segments; i++) {
    const radius = radii[i % segments];
    const [x, y] = at(i * step, radius);
    const control = at(
      (i - 0.5) * step,
      ((radii[i - 1] + radius) / 2) * bulge + (next() - 0.5) * jitter,
    );
    d += ` Q ${control[0].toFixed(2)} ${control[1].toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return d;
}

/** A highlighter swipe: a filled blob with ragged top and bottom edges, 100 x 100. */
export function highlighterBlob(seed: number, segments = 10): string {
  const next = rng(seed);
  const step = 100 / segments;
  let top = `M -2 ${(12 + next() * 8).toFixed(2)}`;
  for (let i = 1; i <= segments; i++) {
    top += ` L ${(i * step).toFixed(2)} ${(10 + next() * 10).toFixed(2)}`;
  }
  let bottom = "";
  for (let i = segments; i >= 0; i--) {
    bottom += ` L ${(i * step).toFixed(2)} ${(80 + next() * 12).toFixed(2)}`;
  }
  return `${top} L 102 ${(14 + next() * 8).toFixed(2)}${bottom} Z`;
}
