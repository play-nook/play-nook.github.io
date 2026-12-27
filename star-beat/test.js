// 只在网址带 #test-bot 时用：假骨架自己量身高、踩着拍子接星星。
(() => {
  "use strict";
  let at = -1, dy = 0, dx = 0; const hand = [[-0.8, 1.2], [0.8, 1.2]];
  window.__feed = (now, G) => {
    if (now - at < 30) return null; at = now;
    const { W, H } = G, sw = Math.min(W * 0.16, H * 0.12), cx = W / 2, sy = H * 0.56, goal = [[-0.8, 1.2], [0.8, 1.2]]; let gy = 0, gx = 0;
    if (G.phase === "calReach") { goal[0] = [-0.5, -2.1]; goal[1] = [0.5, -2.1]; }
    if (G.phase === "play") for (const s of G.stars) {
      if (s.done || (s.hitT == null ? s.t < 0.6 : s.hitT - G.beat > 0.1)) continue;
      const u = (s.x - cx) / sw, v = (s.y - sy) / sw;
      if (s.kind === "jump") { gy = -0.75; gx = u; } else if (s.kind === "squat") { gy = 0.95; gx = u; } else goal[u < 0 ? 0 : 1] = [u, v];
    }
    dy += (gy - dy) * 0.6; dx += (gx - dx) * 0.6; hand.forEach((h, i) => { h[0] += (goal[i][0] - h[0]) * 0.7; h[1] += (goal[i][1] - h[1]) * 0.7; });
    const pt = (u, v) => ({ x: 1 - (cx + u * sw) / W, y: (sy + v * sw) / H, visibility: 0.95 }), lm = Array.from({ length: 33 }, () => pt(dx, dy));
    lm[0] = pt(dx, dy - 0.75); lm[11] = pt(dx - 0.5, dy); lm[12] = pt(dx + 0.5, dy);
    [[13, 15, 17, 19], [14, 16, 18, 20]].forEach(([e, ...w], i) => { const [a, b] = hand[i]; lm[e] = pt((a + dx + (i ? 0.5 : -0.5)) / 2, (b + dy) / 2 + 0.1); for (const j of w) lm[j] = pt(a, b); });
    return { landmarks: [lm] };
  };
})();
