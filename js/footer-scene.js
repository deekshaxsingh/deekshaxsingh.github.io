/* Footer scene: a Delhi spring on a fine pixel grid. A metro crosses, butterflies drift, kites sway,
   and a click in the sky flies a new one. It runs only while on screen, and stays still with reduced motion. */
(() => {
  const cv = document.querySelector('[data-scene]');
  if (!cv) return;
  const g = cv.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const C = {
    ink: '#3b3552', white: '#ffffff', cream: '#fff6e4', cloud: '#e3eafb', cloud2: '#eef2fc',
    hill1: '#d5ead0', hill2: '#bfdfc0', hill3: '#a3d1b2', leaf: '#86bf9a', leaf2: '#63a583', leaf3: '#4a8c70', trunk: '#8a6a58',
    stone: '#e9b48f', stone2: '#d69272', stone3: '#b8705a', sand: '#f0d2a0', sand2: '#deb57c', sand3: '#bd9262',
    marble: '#fdfaf5', marble2: '#eee6ee', marble3: '#cbbdd3',
    coral: '#f4846a', orange: '#f6a04d', yellow: '#f7c948', pink: '#f3a0bc', rose: '#e5749b', lilac: '#c4a3ee', violet: '#7167d9', violet2: '#5d54b8', blue: '#7fa4ee', teal: '#4fb6ae'
  };
  const R = 104;                   // rows; the number of columns follows the width
  const B = R - 30;                // the row the city stands on
  let cell = 4, gap = .8, cols = 360, dpr = 1, back, kites = [], t = 0;

  const rnd = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
  let ctx = g;
  const px = (x, y, c) => { x = Math.floor(x); y = Math.floor(y); if (x < 0 || y < 0 || x >= cols || y >= R) return; x *= cell; y *= cell; if (ctx.globalAlpha === 1) ctx.clearRect(x, y, cell, cell); ctx.fillStyle = c; ctx.fillRect(x, y, cell - gap, cell - gap); };
  const box = (x, y, w, h, c) => { for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) px(x + i, y + j, typeof c === 'function' ? c(i, j) : c); };
  const disc = (x, y, r, c) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r + r * .6) px(x + i, y + j, typeof c === 'function' ? c(i, j) : c); };
  /* an opening with a pointed or round head */
  const arch = (x, top, half, h, c) => { for (let j = 0; j < h; j++) { const w = j < half ? Math.round(Math.sqrt(Math.max(0, half * half - (half - j - .5) ** 2))) : half; for (let i = -w; i <= w; i++) px(x + i, top + j, c); } };
  const dome = (x, base, w, h, fill, lit, shade) => { for (let j = 0; j <= h; j++) { const q = j / h, half = Math.round(w * Math.sqrt(Math.max(0, 1 - q * q)) * (q < .2 ? .92 + q * .4 : 1)); for (let i = -half; i <= half; i++) px(x + i, base - j, i > half * .45 ? shade : i < -half * .45 ? lit : fill); } };

  /* ---- landmarks: x is the centre column, h counts up from the ground ---- */
  const qutub = x => {
    const top = 62, rings = [20, 35, 47, 56];
    for (let h = 0; h <= top; h++) {
      const w = Math.round(6 - h / top * 3.6);
      for (let i = -w; i <= w; i++) px(x + i, B - h, i > w * .4 ? C.stone3 : (i + 20) % 3 === 0 ? C.stone2 : h > 47 ? C.cream : C.stone);
    }
    rings.forEach(h => { const w = Math.round(6 - h / top * 3.6) + 2; box(x - w, B - h - 1, w * 2 + 1, 1, C.cream); box(x - w, B - h, w * 2 + 1, 1, C.stone3); for (let i = -w + 1; i < w; i += 2) px(x + i, B - h + 1, C.stone3); });
    arch(x, B - 8, 2, 9, C.ink); box(x - 1, B - top - 3, 3, 3, C.stone3); px(x, B - top - 5, C.stone3); px(x, B - top - 4, C.stone3);
  };
  const gate = x => {
    const side = i => (i > 31 ? C.sand3 : i < 10 ? C.cream : C.sand);
    box(x - 21, B - 35, 43, 36, side);
    box(x - 24, B - 37, 49, 2, C.sand2); box(x - 22, B - 39, 45, 2, C.sand); box(x - 24, B - 30, 49, 1, C.sand3); box(x - 21, B - 28, 43, 1, C.sand2);
    box(x - 18, B - 45, 37, 6, i => (i > 27 ? C.sand3 : C.sand)); box(x - 19, B - 46, 39, 1, C.sand2);
    box(x - 13, B - 49, 27, 3, i => (i > 19 ? C.sand3 : C.cream)); box(x - 7, B - 51, 15, 2, C.sand2);
    for (let i = -12; i <= 12; i += 3) px(x + i, B - 43, C.sand3);
    arch(x, B - 26, 8, 27, C.sand3); arch(x, B - 24, 7, 25, C.cloud2);
    [-16, 16].forEach(d => { arch(x + d, B - 16, 2, 17, C.sand3); disc(x + d, B - 23, 2, C.sand2); });
    box(x - 26, B - 1, 53, 2, C.sand2);
    px(x, B, C.orange); px(x, B - 1, C.yellow); px(x, B - 2, C.coral);
  };
  const tomb = x => {
    box(x - 37, B - 8, 75, 9, i => (i > 52 ? C.stone3 : C.stone2)); box(x - 37, B - 9, 75, 1, C.cream);
    for (let i = -32; i <= 32; i += 8) arch(x + i, B - 6, 2, 7, C.stone3);
    box(x - 29, B - 28, 59, 19, i => (i > 41 ? C.stone3 : C.stone)); box(x - 29, B - 29, 59, 1, C.cream);
    arch(x, B - 29, 10, 20, C.cream); arch(x, B - 27, 8, 18, C.stone3); arch(x, B - 19, 4, 10, C.ink);
    [-21, 21].forEach(d => { arch(x + d, B - 25, 5, 16, C.cream); arch(x + d, B - 23, 3, 14, C.stone3); });
    box(x - 13, B - 37, 27, 8, i => (i > 18 ? C.stone3 : C.stone2)); box(x - 14, B - 38, 29, 1, C.cream);
    for (let i = -9; i <= 9; i += 6) arch(x + i, B - 35, 1, 5, C.stone3);
    dome(x, B - 39, 13, 17, C.marble, C.white, C.marble3); box(x, B - 62, 1, 7, C.sand3); px(x - 1, B - 59, C.sand3); px(x + 1, B - 59, C.sand3);
    [-24, 24].forEach(d => { box(x + d - 4, B - 33, 9, 4, (i, j) => (i % 2 && j ? C.stone3 : C.cream)); dome(x + d, B - 34, 4, 5, C.marble2, C.white, C.marble3); px(x + d, B - 40, C.sand3); });
  };
  const lotus = x => {
    const petal = (cx, w, h, lean, c, e) => { for (let j = 0; j <= h; j++) { const q = j / h, half = Math.round(w * Math.pow(Math.sin(Math.min(1, .3 + q * .7) * Math.PI), .8)), m = cx + Math.round(lean * q * q); for (let i = -half; i <= half; i++) px(m + i, B - j - 2, Math.abs(i) === half || j === h ? e : c); } };
    petal(x - 17, 8, 26, -9, C.marble2, C.marble3); petal(x + 17, 8, 26, 9, C.marble2, C.marble3);
    petal(x - 9, 8, 37, -4, C.marble, C.marble3); petal(x + 9, 8, 37, 4, C.marble, C.marble3);
    petal(x, 8, 43, 0, C.white, C.marble3);
    petal(x - 20, 8, 15, -7, C.white, C.pink); petal(x + 20, 8, 15, 7, C.white, C.pink);
    petal(x - 8, 7, 20, -2, C.cream, C.pink); petal(x + 8, 7, 20, 2, C.cream, C.pink); petal(x, 7, 17, 0, C.white, C.pink);
    box(x - 31, B - 1, 63, 3, (i, j) => (j === 0 ? C.marble3 : (i % 5 < 3 ? C.blue : C.cloud)));
  };

  const BLOOM = [[C.coral, C.orange], [C.yellow, C.orange], [C.lilac, C.violet], [C.pink, C.rose]];
  const tree = (x, r, k) => {
    const y = B - r + 1, kind = rnd(k + 71) > .62 ? BLOOM[Math.floor(rnd(k + 5) * BLOOM.length)] : null;
    box(x, y + r - 2, 1, 5, C.trunk);
    disc(x, y, r, (i, j) => { const n = rnd(k * 13 + i * 31 + j * 7); if (kind) return n > .68 ? kind[1] : j < r * .3 || n > .4 ? kind[0] : C.leaf2; return j < -r * .2 && i < r * .3 ? (n > .5 ? C.hill3 : C.leaf) : n > .75 ? C.leaf3 : C.leaf2; });
  };
  const flower = (x, y, petal, mid, big) => {
    /* five-by-five petals with notches between them, so they read as flowers rather than dots */
    const o = big ? [[-1, -3], [0, -3], [1, -3], [-1, -2], [0, -2], [1, -2], [0, -1], [-1, 3], [0, 3], [1, 3], [-1, 2], [0, 2], [1, 2], [0, 1], [-3, -1], [-3, 0], [-3, 1], [-2, -1], [-2, 0], [-2, 1], [-1, 0], [3, -1], [3, 0], [3, 1], [2, -1], [2, 0], [2, 1], [1, 0]] : [[0, -1], [-1, 0], [1, 0], [0, 1]];
    o.forEach(([a, b]) => px(x + a, y + b, petal)); px(x, y, mid); if (big) [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => px(x + a, y + b, C.cream));
  };

  function paintBack() {
    back = document.createElement('canvas'); back.width = cv.width; back.height = cv.height;
    ctx = back.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const small = cols < 260;
    /* a warm wash that gathers towards the horizon */
    for (let y = 16; y < B; y++) { ctx.globalAlpha = Math.min(1, (y - 16) / (B - 30)) * .6; for (let x = 0; x < cols; x++) px(x, y, y > B - 26 ? '#fbe6d6' : '#f6eee8'); } ctx.globalAlpha = 1;
    /* sun */
    const sx = Math.round(cols * (small ? .62 : .66)), sy = small ? 17 : 24;
    ctx.globalAlpha = .18; disc(sx, sy, 15, C.yellow); ctx.globalAlpha = .4; disc(sx, sy, 11, C.yellow); ctx.globalAlpha = 1;
    disc(sx, sy, 8, (i, j) => (j > 2 ? C.coral : j > -3 ? C.orange : C.yellow));
    /* rolling hills */
    [[C.hill1, 24, 7, .031, 1], [C.hill2, 16, 5, .047, 3], [C.hill3, 8, 3, .071, 5]].forEach(([c, h, a, f, p]) => {
      for (let x = 0; x < cols; x++) { const top = Math.round(B - h - Math.sin(x * f + p) * a - Math.sin(x * f * 2.3 + p * 2) * a * .4); for (let y = top; y <= B; y++) px(x, y, c); }
    });
    if (small) { qutub(Math.round(cols * .09)); gate(Math.round(cols * .42)); lotus(Math.round(cols * .78)); }
    else { qutub(Math.round(cols * .075)); tomb(Math.round(cols * .27)); gate(Math.round(cols * .545)); lotus(Math.round(cols * .8)); }
    /* trees: low in front of the buildings, taller in the spaces between them */
    const open = small ? [0, .22, .6, 1] : [0, .14, .41, .47, .63, .69, .91, .96, 1];
    for (let x = 3, k = 1; x < cols; k++) { const tall = open.some(p => Math.abs(x - cols * p) < 9); const r = Math.round((tall ? 6 : 2.5) + rnd(k) * (tall ? 4 : 2)); tree(x, r, k); x += r + 2 + Math.floor(rnd(k + 33) * 4); }
    /* meadow under the viaduct */
    for (let y = B + 2; y < R; y++) for (let x = 0; x < cols; x++) { const n = rnd(x * 3 + y * 17); px(x, y, y < B + 8 ? (n > .8 ? C.hill3 : C.hill2) : n > .78 ? C.leaf3 : n > .42 ? C.leaf2 : C.leaf); }
    /* metro viaduct */
    for (let x = 9; x < cols; x += 30) box(x - 1, R - 19, 4, 13, i => (i > 1 ? C.marble3 : C.marble2));
    box(0, R - 21, cols, 1, C.marble2); box(0, R - 20, cols, 2, C.marble3);
    /* flowers */
    const F = [[C.white, C.orange], [C.pink, C.yellow], [C.coral, C.yellow], [C.yellow, C.coral], [C.lilac, C.cream], [C.blue, C.yellow]];
    for (let x = 2, k = 1; x < cols; k++) { const [p, m] = F[Math.floor(rnd(k + 400) * F.length)], big = rnd(k + 90) > .45; flower(x, R - 4 - Math.floor(rnd(k + 7) * (big ? 8 : 12)), p, m, big); x += (big ? 6 : 3) + Math.floor(rnd(k + 900) * 4); }
    ctx = g;
  }

  /* ---- moving parts ---- */
  const LEN = 34, CARS = 4;
  const train = head => { for (let c = 0; c < CARS; c++) {
    const x0 = head - c * (LEN + 1) - LEN;
    box(x0 + 1, R - 31, LEN - 2, 1, C.marble3); box(x0, R - 30, LEN, 8, (i, j) => { if (j === 0 && (i < 1 || i > LEN - 2)) return C.marble3; if (j >= 1 && j <= 3) return i % 9 === 7 || i % 9 === 8 ? C.marble3 : i % 9 === 0 || i < 2 || i > LEN - 3 ? C.marble : C.ink; if (j === 5) return C.violet; if (j === 6) return C.violet2; return C.marble; });
    [3, 8, LEN - 10, LEN - 5].forEach(d => box(x0 + d, R - 22, 3, 1, C.ink)); if (c) box(x0 + LEN, R - 27, 1, 4, C.ink);
  } };
  const KITE = [[C.violet, C.pink], [C.coral, C.yellow], [C.teal, C.cream], [C.rose, C.orange], [C.blue, C.lilac]];
  const kite = k => {
    const age = Math.min(1, (t - k.t0) / 34), up = 1 - (1 - age) ** 3;
    const x = Math.round(k.x + Math.sin(t * .045 + k.p) * 5 * up), y = Math.round(B - 8 - (B - 8 - k.y) * up + Math.sin(t * .07 + k.p) * 2 * up);
    const [a, b] = KITE[k.c % KITE.length], ax = k.x + k.lean, ay = B - 4;
    for (let s = 1; s < 60; s++) { const q = s / 60; if (s % 2) { g.globalAlpha = .6; px(x + (ax - x) * q, y + 6 + (ay - y - 6) * q + Math.sin(q * Math.PI) * 5, C.marble3); g.globalAlpha = 1; } }
    for (let j = -6; j <= 6; j++) { const w = 6 - Math.abs(j); for (let i = -w; i <= w; i++) px(x + i, y + j, i === 0 || j === 0 ? C.ink : i * j > 0 ? a : b); }
    for (let s = 1; s <= 7; s++) { const lx = x + Math.round(Math.sin(s * .9 - t * .25 + k.p) * 2); px(lx, y + 6 + s, s % 3 === 0 ? a : C.marble3); if (s % 3 === 0) { px(lx - 1, y + 6 + s, b); px(lx + 1, y + 6 + s, b); } }
  };
  const bird = (x, y, up) => [[-3, up ? -1 : 1], [-2, up ? -1 : 0], [-1, 0], [0, 0], [1, 0], [2, up ? -1 : 0], [3, up ? -1 : 1]].forEach(([a, b]) => px(x + a, y + b, C.violet2));
  const butterfly = (x, y, c, c2, open) => { const w = open ? 4 : 2; for (let i = 1; i <= w; i++) { [-3, -2, -1].forEach(j => { if (!(j === -3 && (i === 1 || i === w))) { px(x - i, y + j, c); px(x + i, y + j, c); } }); if (i < w || !open) [0, 1].forEach(j => { px(x - i, y + j, c2); px(x + i, y + j, c2); }); } box(x, y - 3, 1, 5, C.ink); px(x - 1, y - 4, C.ink); px(x + 1, y - 4, C.ink); };
  const cloud = (x, y, w) => { box(x, y, w, 3, C.cloud); box(x + 4, y - 2, w - 10, 2, C.cloud); box(x + 9, y - 4, Math.max(5, Math.round(w * .4)), 2, C.cloud2); box(x + 3, y + 3, w - 8, 1, C.cloud2); };

  function draw() {
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.drawImage(back, 0, 0); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    /* clouds pass behind everything already drawn */
    g.globalCompositeOperation = 'destination-over';
    [[.06, 22, 34], [.4, 12, 26], [.76, 26, 40]].forEach(([p, y, w], i) => cloud(Math.floor((cols * p + t * .07 * (1 + i * .3)) % (cols + 60)) - 45, y, w));
    g.globalCompositeOperation = 'source-over';
    [[0, 26], [11, 31], [-12, 32]].forEach(([d, y], i) => bird(Math.floor((cols * .36 + t * .25) % (cols + 60)) - 24 + d, y, (Math.floor(t / 5) + i) % 2));
    kites.forEach(kite);
    train(Math.floor((t * 1.2 + cols * .62) % (cols + CARS * (LEN + 1) + 120)));
    [[.17, B - 12, C.coral, C.orange], [.66, B - 34, C.lilac, C.violet], [.93, B - 8, C.yellow, C.coral]].forEach(([p, y, a, b], i) =>
      butterfly(Math.round(cols * p + Math.sin(t * .05 + i * 2) * 9), Math.round(y + Math.sin(t * .11 + i) * 4), a, b, Math.floor(t / 3 + i) % 2));
  }

  function size() {
    const w = cv.clientWidth; if (!w) return;
    cell = w < 1100 ? 3 : 4; cols = Math.ceil(w / cell); dpr = Math.min(2, devicePixelRatio || 1); gap = dpr > 1 ? .5 : 1;
    cv.style.height = R * cell + 'px'; cv.width = w * dpr; cv.height = R * cell * dpr;
    const small = cols < 260;
    kites = (small ? [[.24, 18, 14], [.8, 14, -16]] : [[.17, 22, 22], [.42, 13, 18], [.69, 30, -18], [.93, 16, -24]]).map(([p, y, lean], i) => ({ x: Math.round(cols * p), y, lean, c: i, p: i * 1.9, t0: -99 }));
    paintBack(); draw();
  }
  size(); let w0 = cv.clientWidth;
  new ResizeObserver(() => { if (cv.clientWidth !== w0) { w0 = cv.clientWidth; size(); } }).observe(cv);

  let flown = 4;
  cv.addEventListener('click', e => {
    const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / cell, y = Math.min(B - 24, Math.max(8, (e.clientY - r.top) / cell));
    kites.push({ x: Math.round(x), y: Math.round(y), lean: x > cols / 2 ? -22 : 22, c: flown++, p: Math.random() * 6, t0: still ? -99 : t }); if (kites.length > 9) kites.shift(); draw();
  });
  if (still) return;
  let on = false, last = 0;
  const loop = now => { if (!on) return; if (now - last > 66) { last = now; t++; draw(); } requestAnimationFrame(loop); };
  new IntersectionObserver(es => { const v = es[es.length - 1].isIntersecting; if (v && !on) { on = true; requestAnimationFrame(loop); } else if (!v) on = false; }).observe(cv);
})();
