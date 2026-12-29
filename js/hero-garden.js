/* Hero garden: a pixel meadow under the name. Flowers sway, butterflies wander, and a click plants a flower.
   It runs only while on screen, and stays still with reduced motion. */
(() => {
  const cv = document.querySelector('[data-garden]');
  if (!cv) return;
  const g = cv.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const R = 68;
  let cell = 4, gap = .5, cols = 360, dpr = 1, back, flowers = [], t = 0, ctx = g;

  const rnd = n => { const x = Math.sin(n * 127.1 + 31.3) * 43758.5453; return x - Math.floor(x); };
  const px = (x, y, c) => { x = Math.floor(x); y = Math.floor(y); if (x < 0 || y < 0 || x >= cols || y >= R) return; ctx.fillStyle = c; ctx.fillRect(x * cell, y * cell, cell - gap, cell - gap); };
  const disc = (x, y, r, c) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r + r * .6) px(x + i, y + j, typeof c === 'function' ? c(i, j) : c); };

  const PETALS = [['#ffffff', '#f6a04d'], ['#f3a0bc', '#f7c948'], ['#c4a3ee', '#fff6e4'], ['#f7c948', '#f4846a'], ['#f4846a', '#f7c948'], ['#7167d9', '#f7c948'], ['#7fa4ee', '#fff6e4']];
  const BIG = [[-1, -3], [0, -3], [1, -3], [-1, -2], [0, -2], [1, -2], [0, -1], [-1, 3], [0, 3], [1, 3], [-1, 2], [0, 2], [1, 2], [0, 1], [-3, -1], [-3, 0], [-3, 1], [-2, -1], [-2, 0], [-2, 1], [-1, 0], [3, -1], [3, 0], [3, 1], [2, -1], [2, 0], [2, 1], [1, 0]];
  const MID = [[0, -2], [-1, -1], [0, -1], [1, -1], [-2, 0], [-1, 0], [1, 0], [2, 0], [-1, 1], [0, 1], [1, 1], [0, 2]];
  const SMALL = [[0, -1], [-1, 0], [1, 0], [0, 1]];
  const flower = f => {
    const age = still ? 1 : Math.min(1, (t - f.t0) / 14);
    const size = age < .4 ? 0 : age < .75 ? Math.min(1, f.size) : f.size;
    const sway = still ? 0 : Math.round(Math.sin(t * .09 + f.x * .12) * .7), x = f.x + sway, y = Math.round(f.y + (1 - age) * 6);
    for (let j = 2; j < 8; j++) px(j < 5 ? x : f.x, y + j, '#4a8c70');
    if (size > 0) { px(f.x + 1, y + 5, '#63a583'); px(f.x + 2, y + 4, '#63a583'); }
    [SMALL, MID, BIG][size].forEach(([a, b]) => px(x + a, y + b, f.p));
    px(x, y, f.m);
  };

  const ridge = (x, base, a, f, p) => Math.round(base - Math.sin(x * f + p) * a - Math.sin(x * f * 2.6 + p * 3) * a * .35);
  function paintBack() {
    back = document.createElement('canvas'); back.width = cv.width; back.height = cv.height;
    ctx = back.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    /* sun, up on the left */
    const sx = Math.round(cols * .09), sy = 15;
    ctx.globalAlpha = .18; disc(sx, sy, 12, '#f7c948'); ctx.globalAlpha = .4; disc(sx, sy, 9, '#f7c948'); ctx.globalAlpha = 1;
    disc(sx, sy, 6, (i, j) => (j > 2 ? '#f4846a' : j > -2 ? '#f6a04d' : '#f7c948'));
    /* two pale ridges that fade out at the top */
    [[36, 7, .028, 1, '#c2e0b8'], [45, 5, .045, 4, '#a2d0ac']].forEach(([base, a, f, p, c]) => {
      for (let x = 0; x < cols; x++) { const top = ridge(x, base, a, f, p); for (let y = top; y < R; y++) { ctx.globalAlpha = Math.min(1, .6 + (y - top) * .1); px(x, y, c); } }
    });
    ctx.globalAlpha = 1;
    /* the meadow */
    for (let x = 0; x < cols; x++) {
      const top = ridge(x, 54, 3, .06, 2) - (rnd(x + 9) > .7 ? 2 : rnd(x + 3) > .5 ? 1 : 0);
      for (let y = top; y < R; y++) { const n = rnd(x * 3 + y * 19), d = y - top; px(x, y, d < 4 ? (n > .6 ? '#86bf9a' : '#a3d1b2') : n > .8 ? '#4a8c70' : n > .4 ? '#63a583' : '#86bf9a'); }
    }
    ctx = g;
  }

  const butterfly = (x, y, c, c2, open) => { const w = open ? 4 : 2; for (let i = 1; i <= w; i++) { [-3, -2, -1].forEach(j => { if (!(j === -3 && (i === 1 || i === w))) { px(x - i, y + j, c); px(x + i, y + j, c); } }); if (i < w || !open) [0, 1].forEach(j => { px(x - i, y + j, c2); px(x + i, y + j, c2); }); } for (let j = -3; j < 2; j++) px(x, y + j, '#3b3552'); px(x - 1, y - 4, '#3b3552'); px(x + 1, y - 4, '#3b3552'); };
  const cloud = (x, y, w) => { [[0, 0, w, 3, '#dbe4fa'], [4, -2, w - 10, 2, '#dbe4fa'], [9, -4, Math.max(5, Math.round(w * .4)), 2, '#e6ecfc'], [3, 3, w - 8, 1, '#e6ecfc']].forEach(([a, b, cw, ch, c]) => { for (let i = 0; i < cw; i++) for (let j = 0; j < ch; j++) px(x + a + i, y + b + j, c); }); };

  function draw() {
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    [[.14, 12, 30], [.78, 9, 34]].forEach(([p, y, w], i) => cloud(Math.floor((cols * p + t * .05 * (1 + i * .4)) % (cols + 60)) - 40, y, w));
    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(back, 0, 0); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    flowers.forEach(flower);
    [[.17, 30, '#f4846a', '#f6a04d'], [.8, 24, '#c4a3ee', '#7167d9'], [.9, 40, '#f7c948', '#f4846a']].forEach(([p, y, a, b], i) =>
      butterfly(Math.round(cols * p + Math.sin(t * .04 + i * 2) * 14), Math.round(y + Math.sin(t * .1 + i) * 5), a, b, still || Math.floor(t / 3 + i) % 2));
  }

  function size() {
    const w = cv.clientWidth; if (!w) return;
    cell = w < 1100 ? 3 : 4; cols = Math.ceil(w / cell); dpr = Math.min(2, devicePixelRatio || 1); gap = dpr > 1 ? .5 : 1;
    cv.style.height = R * cell + 'px'; cv.width = w * dpr; cv.height = R * cell * dpr;
    flowers = [];
    for (let x = 4, k = 1; x < cols - 2; k++) {
      const s = rnd(k + 90) > .5 ? 2 : rnd(k + 40) > .4 ? 1 : 0, [p, m] = PETALS[Math.floor(rnd(k + 400) * PETALS.length)];
      flowers.push({ x, y: Math.round(55 + rnd(k + 7) * 8 - s), size: s, p, m, t0: -99 });
      x += 3 + s * 2 + Math.floor(rnd(k + 900) * 4);
    }
    flowers.sort((a, b) => a.y - b.y);
    paintBack(); draw();
  }
  size(); let w0 = cv.clientWidth;
  new ResizeObserver(() => { if (cv.clientWidth !== w0) { w0 = cv.clientWidth; size(); } }).observe(cv);

  let planted = 0;
  cv.addEventListener('click', e => {
    const r = cv.getBoundingClientRect(), [p, m] = PETALS[planted++ % PETALS.length];
    flowers.push({ x: Math.round((e.clientX - r.left) / cell), y: Math.round(Math.min(R - 6, Math.max(40, (e.clientY - r.top) / cell))), size: 2, p, m, t0: still ? -99 : t });
    draw();
  });
  if (still) return;
  let on = false, last = 0;
  const loop = now => { if (!on) return; if (now - last > 90) { last = now; t++; draw(); } requestAnimationFrame(loop); };
  new IntersectionObserver(es => { const v = es[es.length - 1].isIntersecting; if (v && !on) { on = true; requestAnimationFrame(loop); } else if (!v) on = false; }).observe(cv);
})();

/* The name, set on the same pixel grid as the garden. The real text stays in place (selection, lens, editing);
   only its fill is swapped for square tiles, and the smooth letters come back while it is being edited. */
(() => {
  const el = document.querySelector('.wordmark');
  if (!el) return;
  const cv = document.createElement('canvas'), g = cv.getContext('2d', { willReadFrequently: true }), out = document.createElement('canvas'), o = out.getContext('2d');
  let queued = false, last = '';
  function paint() {
    queued = false;
    if (el.isContentEditable) { el.classList.remove('is-pixel'); return; }
    const w = el.offsetWidth, h = el.offsetHeight, style = getComputedStyle(el), size = parseFloat(style.fontSize);
    if (!w || !h) return;
    const probe = document.createElement('i'); probe.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
    el.insertBefore(probe, el.firstChild);
    const r = el.getBoundingClientRect(), k = r.width / w || 1, baseline = (probe.getBoundingClientRect().top - r.top) / k;
    probe.remove();
    const cell = size > 150 ? 4 : size > 110 ? 3 : 2, dpr = Math.min(2, devicePixelRatio || 1);
    out.width = w * dpr; out.height = h * dpr; o.setTransform(dpr, 0, 0, dpr, 0, 0);
    cv.width = w; cv.height = h;
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: n => (n.parentElement.closest('.lens-text') ? 2 : 1) });
    for (let node = walk.nextNode(); node; node = walk.nextNode()) {
      const accent = node.parentElement !== el;
      for (let i = 0; i < node.length; i++) {
        if (!node.data[i].trim()) continue;
        const range = document.createRange(); range.setStart(node, i); range.setEnd(node, i + 1);
        const x = (range.getBoundingClientRect().left - r.left) / k;
        g.clearRect(0, 0, w, h); g.font = `${style.fontWeight} ${size}px ${style.fontFamily}`; g.textBaseline = 'alphabetic'; g.fillText(node.data[i], x, baseline);
        const a = g.getImageData(0, 0, w, h).data, on = (px, py) => px < w && py < h && a[(py * w + px) * 4 + 3] > 110;
        for (let cy = 0; cy < h; cy += cell) for (let cx = 0; cx < w; cx += cell) {
          if (!on(cx + (cell >> 1), cy + (cell >> 1))) continue;
          o.fillStyle = accent ? '#5d54b8' : '#0c0c0e';   // solid, the same ink as the buttons
          o.fillRect(cx, cy, cell, cell);   // no seams: only the stepped outline shows the grid
        }
      }
    }
    const url = out.toDataURL();
    if (url !== last) { last = url; el.style.setProperty('--pixels', `url(${url})`); }
    el.classList.add('is-pixel');
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
  document.fonts.ready.then(queue);
  new ResizeObserver(queue).observe(el);
  new MutationObserver(records => { if (records.some(m => m.type !== 'childList' || ![...m.addedNodes, ...m.removedNodes].every(n => n.nodeName === 'I'))) queue(); })
    .observe(el, { attributes: true, attributeFilter: ['contenteditable', 'style'], characterData: true, childList: true, subtree: true });
})();
