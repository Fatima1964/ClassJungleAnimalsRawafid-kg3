/* Adapted from AniDoodle input.ts, Apache-2.0. Copyright 2026 Alex Greenshpun. Source commit 4ae27d2c281fcfd01bce87ab13dc5ad4df81a795. TypeScript types removed; helpers exposed for Jungle Animals. See LICENSE and NOTICE. */
(function(){'use strict';
const evalSeg = (s, w, t, z = 1) => {
  const dt = t - s.t0; if (dt <= 0) return { x: s.tgt.map((g, i) => g + s.x0[i]), v: s.v0.slice() };
  if (z < 1) { // underdamped, still closed form: x(t) = g + e^(-z w t) (A cos wd t + B sin wd t)
    const wd = w * Math.sqrt(1 - z * z), ex = Math.exp(-z * w * dt), co = Math.cos(wd * dt), si = Math.sin(wd * dt);
    return {
      x: s.tgt.map((g, i) => { const A = s.x0[i], B = (s.v0[i] + z * w * A) / wd; return g + ex * (A * co + B * si); }),
      v: s.tgt.map((_, i) => { const A = s.x0[i], B = (s.v0[i] + z * w * A) / wd; return ex * ((B * wd - z * w * A) * co - (A * wd + z * w * B) * si); }),
    };
  }
  const e = Math.exp(-w * dt);
  return {
    x: s.tgt.map((g, i) => { const c = s.v0[i] + w * s.x0[i]; return g + (s.x0[i] + c * dt) * e; }),
    v: s.tgt.map((_, i) => { const c = s.v0[i] + w * s.x0[i]; return (s.v0[i] - w * c * dt) * e; }),
  };
};

const clamp01 = (v) => (v <= 0 ? 0 : v >= 1 ? 1 : v);
const ease = (u) => { const v = clamp01(u); return v >= 1 ? 1 : v * v * (3 - 2 * v); }; // exactly 1 at and past 1
const lerp = (a, b, u) => (u >= 1 ? b : a + (b - a) * u);

const reactionSeed = (s, key) => { let h = 2166136261; const str = `${key}|${s.since[key] ?? -1}|${s.count[key] ?? 0}`; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };

window.JungleAniMath={evalSeg,clamp01,ease,lerp,reactionSeed};})();