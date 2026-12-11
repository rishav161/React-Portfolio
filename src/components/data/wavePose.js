const smoothstep = (v) => {
  const t = Math.max(0, Math.min(1, v));
  return t * t * (3 - 2 * t);
};
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

// Separate raise / wrist wave / return phases keep the hand outside the face.
export function wavePose(elapsed) {
  const active = elapsed >= 0 && elapsed < 3.2;
  const lift = active
    ? smoothstep(elapsed / 0.65) * (1 - smoothstep((elapsed - 2.5) / 0.7))
    : 0;
  const swing =
    elapsed > 0.65 && elapsed < 2.5
      ? Math.sin((elapsed - 0.65) * Math.PI * 3.3) *
        0.22 *
        smoothstep((elapsed - 0.65) / 0.15) *
        (1 - smoothstep((elapsed - 2.35) / 0.15))
      : 0;
  return {
    lift,
    elbow: mix([0.65, 0.82, 0.2], [0.84, 1.43, 0.12], lift),
    wrist: mix([0.34, 0.75, 0.61], [0.98 + swing * 0.2, 1.98, 0.18], lift),
    palmX: -1.2 * (1 - lift),
    palmZ: swing * lift,
    active,
  };
}
