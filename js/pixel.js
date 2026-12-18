// Pixel-art drawing helpers: stepped ("pixelated") rounded shapes as SVG.
(function () {
  // Rounded rectangle whose corners are drawn as a staircase of u-sized pixels.
  function sr(x, y, w, h, r, fill, u = 4) {
    r = Math.min(r, w / 2, h / 2);
    const n = Math.floor(r / u);
    const dx = [];
    for (let k = 0; k < n; k++) {
      const yy = r - (k + 0.5) * u;
      dx.push(Math.round((r - Math.sqrt(Math.max(0, r * r - yy * yy))) / u) * u);
    }
    dx.push(0);
    const P = [];
    for (let k = n - 1; k >= 0; k--) { P.push([x + dx[k + 1], y + (k + 1) * u]); P.push([x + dx[k], y + (k + 1) * u]); }
    P.push([x + dx[0], y]);
    for (let k = 0; k < n; k++) { P.push([x + w - dx[k], y + k * u]); P.push([x + w - dx[k], y + (k + 1) * u]); }
    P.push([x + w, y + n * u]);
    for (let k = n - 1; k >= 0; k--) { P.push([x + w - dx[k + 1], y + h - (k + 1) * u]); P.push([x + w - dx[k], y + h - (k + 1) * u]); }
    P.push([x + w - dx[0], y + h]);
    for (let k = 0; k < n; k++) { P.push([x + dx[k], y + h - k * u]); P.push([x + dx[k], y + h - (k + 1) * u]); }
    P.push([x, y + h - n * u]);
    return `<path d="M${P.map(p => p.join(' ')).join(' L')} Z" fill="${fill}"/>`;
  }
  const rect = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
  // Left/right pointing triangles built from 2px columns.
  function triL(x0, cy, n, fill) { let s = ''; for (let i = 0; i < n; i++) { const h = 2 + 4 * i; s += rect(x0 + 2 * i, cy - h / 2, 2, h, fill); } return s; }
  function triR(x0, cy, n, fill) { let s = ''; for (let i = 0; i < n; i++) { const h = 2 + 4 * (n - 1 - i); s += rect(x0 + 2 * i, cy - h / 2, 2, h, fill); } return s; }
  const svg = (w, h, inner, attrs = '') =>
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" ${attrs}>${inner}</svg>`;

  const C = 'currentColor';
  const glyphs = {
    prev: rect(2, 2, 4, 20, C) + triL(6, 12, 5, C) + triL(16, 12, 5, C),
    next: triR(0, 12, 5, C) + triR(10, 12, 5, C) + rect(22, 2, 4, 20, C),
    play: triR(8, 12, 6, C),
    pause: rect(5, 1, 7, 22, C) + rect(16, 1, 7, 22, C),
    shuffle: rect(0, 4, 20, 4, C) + rect(20, 0, 4, 12, C) + rect(24, 4, 4, 4, C) +
             rect(8, 16, 20, 4, C) + rect(4, 12, 4, 12, C) + rect(0, 16, 4, 4, C),
    repeat: rect(2, 4, 24, 4, C) + rect(2, 16, 24, 4, C) + rect(2, 4, 4, 16, C) + rect(22, 4, 4, 16, C) + rect(16, 0, 4, 12, C),
    mail: rect(0, 2, 28, 2, C) + rect(0, 20, 28, 2, C) + rect(0, 2, 2, 20, C) + rect(26, 2, 2, 20, C) +
          [0, 1, 2, 3, 4, 5].map(i => rect(2 + i * 2, 4 + i * 2, 2, 2, C) + rect(24 - i * 2, 4 + i * 2, 2, 2, C)).join(''),
    instagram: rect(6, 0, 16, 3, C) + rect(6, 21, 16, 3, C) + rect(2, 4, 3, 16, C) + rect(23, 4, 3, 16, C) +
               rect(4, 2, 3, 3, C) + rect(21, 2, 3, 3, C) + rect(4, 19, 3, 3, C) + rect(21, 19, 3, 3, C) +
               rect(11, 6, 6, 2, C) + rect(11, 16, 6, 2, C) + rect(8, 9, 2, 6, C) + rect(18, 9, 2, 6, C) +
               rect(9, 7, 2, 2, C) + rect(17, 7, 2, 2, C) + rect(9, 15, 2, 2, C) + rect(17, 15, 2, 2, C) + rect(19, 4, 3, 3, C),
    download:rect(10, 0, 8, 12, C) + triR(0, 0, 0, C) + rect(4, 12, 20, 2, C) + rect(6, 14, 16, 2, C) + rect(8, 16, 12, 2, C) + rect(10, 18, 8, 2, C) + rect(12, 20, 4, 2, C) + rect(2, 22, 24, 2, C),
  };
  const glyph = name => svg(28, 24, glyphs[name] || '', 'class="glyph" aria-hidden="true"');

  // Pixel red close button (matches the Figma window chrome).
  let x = '';
  for (let i = 0; i < 7; i++) x += rect(9 + i * 2, 9 + i * 2, 2, 2, '#fff') + rect(21 - i * 2, 9 + i * 2, 2, 2, '#fff');
  const closeIcon = svg(32, 32, sr(0, 0, 32, 32, 16, '#5A0000', 2) + sr(2, 2, 28, 28, 14, '#E52222', 2) + x, 'aria-hidden="true"');

  // Pixel CD tinted with a song's colours: { rim, face, ring, hub, shine, stickers }.
  const heart = (x, y, c) => rect(x, y, 4, 4, c) + rect(x + 8, y, 4, 4, c) + rect(x - 2, y + 2, 16, 6, c) +
                             rect(x, y + 8, 12, 2, c) + rect(x + 2, y + 10, 8, 2, c) + rect(x + 4, y + 12, 4, 2, c);
  function disc(p = {}) {
    if (p.type === 'sunflower') return sunflower();
    if (p.type === 'detour') return detour();
    if (p.type === 'pearl') return pearl();
    let s = sr(10, 10, 88, 88, 44, p.rim || '#9C9C9C') + sr(14, 14, 80, 80, 40, p.face || '#E6E6E6') +
            sr(30, 30, 48, 48, 24, p.ring || '#CFCFCF') + sr(46, 46, 16, 16, 8, p.hub || '#7A5F00') +
            rect(26, 24, 8, 8, p.shine || '#fff') + rect(34, 20, 8, 4, p.shine || '#fff');
    if (p.stickers) s += heart(66, 22, p.stickers) + heart(24, 70, p.stickers);
    return svg(108, 108, s, 'aria-hidden="true"');
  }

  const cd = disc();

  // Pixel sunflower, drawn cell by cell from a 12-petal polar shape.
  function sunflower() {
    const U = 4, N = 27, C = 54;
    const petalR = t => 30 + 18 * Math.pow(Math.abs(Math.cos(6 * t)), 0.7);
    const kind = (i, j) => {
      const dx = i * U + U / 2 - C, dy = j * U + U / 2 - C, r = Math.hypot(dx, dy), t = Math.atan2(dy, dx);
      if (r < 18) return 'center';
      if (r < petalR(t)) return 'petal';
      return null;
    };
    let s = '';
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const k = kind(i, j);
      if (!k) continue;
      const dx = i * U + U / 2 - C, dy = j * U + U / 2 - C, r = Math.hypot(dx, dy), t = Math.atan2(dy, dx);
      let c;
      if (k === 'center') {
        c = r > 14 ? '#7A4A16' : (i + j) % 2 ? '#3B1F08' : '#5A3210';
      } else {
        const edge = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => !kind(i + a, j + b));
        const inner = r < petalR(t) - 9;
        c = edge ? '#9C5B00' : inner ? '#FFD21F' : '#F2A900';
        if (!edge && inner && dx < 0 && dy < 0 && (i + j) % 3 === 0) c = '#FFF09A';
      }
      s += rect(i * U, j * U, U, U, c);
    }
    return svg(108, 108, s, 'aria-hidden="true"');
  }

  // Pixel DETOUR road sign: hot-pink diamond, black border, up arrow (Kim Petras – Detour).
  function detour() {
    const U = 4, N = 27, C = 13;
    let s = '';
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const d = Math.abs(i - C) + Math.abs(j - C);
      if (d > 12) continue;
      let c = d > 10 ? '#14141A' : d > 9 ? '#F6D2D8' : '#EB6075';
      // a little shine on the top-left edge
      if (d === 9 && i < C && j < C) c = '#FFE6EA';
      s += rect(i * U, j * U, U, U, c);
    }
    // the arrow: a shaft and a stepped head
    const k = (i, j, w = 1, h = 1) => { s += rect(i * U, j * U, w * U, h * U, '#14141A'); };
    k(12, 9, 3, 10);
    k(13, 5, 1, 1); k(12, 6, 3, 1); k(11, 7, 5, 1); k(10, 8, 7, 1); k(9, 9, 9, 1);
    return svg(108, 108, s, 'aria-hidden="true"');
  }

  // Pixel pearl with an opal sheen (Björk & Rosalía – Oral): ivory body, pink and blue lustre, a bright highlight.
  function pearl() {
    const U = 4, N = 27, C = 13.5, R = 11.5;
    let s = '';
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const dx = i + 0.5 - C, dy = j + 0.5 - C, d = Math.hypot(dx, dy);
      if (d > R) continue;
      let c;
      if (d > R - 1) c = '#2A2228';                                   // outline
      else {
        const lx = dx + 4, ly = dy + 4, l = Math.hypot(lx, ly);       // light from the top-left
        c = l < 3 ? '#FFFFFF' : l < 6 ? '#FBF6EC' : '#EDE3D6';
        if (d > R - 4 && dx + dy > 2) c = '#C9BBB0';                  // shade, bottom-right
        if (d > R - 3 && dx + dy > 8) c = '#A8998E';
        if (l > 6 && d < R - 2 && dy < -3 && dx > 0) c = '#F2D6DE';   // pink lustre
        if (l > 6 && d < R - 2 && dx < -3 && dy > 1) c = '#D2DEF4';   // blue lustre
      }
      s += rect(i * U, j * U, U, U, c);
    }
    return svg(108, 108, s, 'aria-hidden="true"');
  }

  // A pixel "gradient": hard colour bands top to bottom, no blending (e.g. Detour's sunset).
  // With `steps`, the key colours are blended into that many thinner bands (smoother, still stepped).
  function bandsGrad(id, colors, steps) {
    if (steps && steps > colors.length) {
      const hex = c => [1, 3, 5].map(k => parseInt(c.slice(k, k + 2), 16));
      const keys = colors.map(hex), out = [];
      for (let s = 0; s < steps; s++) {
        const t = s / (steps - 1) * (keys.length - 1), k = Math.min(keys.length - 2, Math.floor(t)), f = t - k;
        out.push('#' + keys[k].map((v, j) => Math.round(v + (keys[k + 1][j] - v) * f).toString(16).padStart(2, '0')).join(''));
      }
      colors = out;
    }
    const n = colors.length;
    const stops = colors.map((c, k) => `<stop offset="${k / n}" stop-color="${c}"/><stop offset="${(k + 1) / n}" stop-color="${c}"/>`).join('');
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops}</linearGradient></defs>`;
  }

  // A halftone dither laid over a screen: a diagonal lattice of square dots whose size swells and fades
  // in soft drifting patches, like a printed gradient. clipD is the screen's outline path (dots stay inside it).
  // opts: { color, opacity, cell } from the song's lcd.halftone.
  function halftone(id, x, y, w, h, clipD, opts) {
    const cell = opts.cell || 4, half = cell / 2;
    let d = '';
    for (let j = 0, yy = y; yy < y + h; j++, yy += half) {
      for (let xx = x + (j % 2 ? half : 0); xx < x + w; xx += cell) {
        const u = (xx - x) / w, v = (yy - y) / h;
        // Soft patches + a gentle drift from sparse top-left to dense bottom-right.
        const f = 0.32 + 0.38 * (u * 0.45 + v * 0.55)
          + 0.16 * Math.sin(u * 7.1 + v * 3.3 + 0.6) + 0.14 * Math.sin(v * 9.4 - u * 4.2 + 2.1);
        const s = Math.max(0, Math.min(cell - 2, Math.round(f * (cell - 1) - 0.4)));
        if (s > 0) d += `M${xx + (half - s / 2)} ${yy + (half - s / 2)}h${s}v${s}h${-s}z`;
      }
    }
    return `<defs><clipPath id="${id}"><path d="${clipD}"/></clipPath></defs>` +
      `<path class="px-halftone" d="${d}" fill="${opts.color || '#fff'}" fill-opacity="${opts.opacity || 0.5}" clip-path="url(#${id})" shape-rendering="crispEdges"/>`;
  }
  const pathD = html => (html.match(/ d="([^"]+)"/) || [])[1] || '';

  // Draws a stepped-corner background behind any element with class="px-box".
  // data-r: corner radius, data-fill, data-border, data-gloss (optional highlight colour).
  function decorate(el) {
    const draw = () => {
      const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);
      if (!w || !h) return;
      const r = +(el.dataset.r || 16), b = el.dataset.border, g = el.dataset.gloss;
      let f = el.dataset.fill || '#fff', defs = '';
      if (el.dataset.bands) { el.pxId = el.pxId || 'pxb' + Math.random().toString(36).slice(2, 8); defs = bandsGrad(el.pxId, el.dataset.bands.split(','), +el.dataset.steps || 0); f = `url(#${el.pxId})`; }
      let inner = defs + (b ? sr(0, 0, w, h, r + 4, b) + sr(4, 4, w - 8, h - 8, r, f) : sr(0, 0, w, h, r, f));
      if (el.dataset.halftone) {
        const ht = JSON.parse(el.dataset.halftone), o = b ? 4 : 0;
        el.pxHt = el.pxHt || 'pxh' + Math.random().toString(36).slice(2, 8);
        inner += halftone(el.pxHt, o, o, w - 2 * o, h - 2 * o, pathD(sr(o, o, w - 2 * o, h - 2 * o, r, '#000')), ht);
      }
      if (g) inner += sr(12, 8, w - 24, Math.min(24, h / 4), 12, g);
      let bg = el.querySelector(':scope > .px-bg');
      if (!bg) { bg = document.createElement('div'); bg.className = 'px-bg'; el.prepend(bg); }
      bg.innerHTML = svg(w, h, inner);
    };
    el.pxRedraw = draw; // call after changing data-fill / data-border / data-gloss
    draw();
    if ('ResizeObserver' in window) new ResizeObserver(draw).observe(el);
  }

  // Player screen colours for a track (falls back to the classic yellow).
  const LCD = { fill: '#F7D417', gloss: '#FFE766', dark: '#7A5F00', track: '#EBC80C', off: '#D6B000', on: '#7A5F00', ink: '#3B2F00' };
  // `sub` (small labels) defaults to the dark edge colour; dark screens set their own.
  const lcd = t => { const p = Object.assign({}, LCD, (t && t.lcd) || {}); p.sub = p.sub || p.dark; return p; };

  // Writes a copyright line, drawing © and ℗ as pixel marks (the pixel font has neither).
  function legal(el, text) {
    el.textContent = '';
    text.split(/([©℗])/).forEach(part => {
      if (part === '©' || part === '℗') {
        const c = document.createElement('i');
        c.className = part === '℗' ? 'px-copy px-pcopy' : 'px-copy';
        c.setAttribute('role', 'img'); c.setAttribute('aria-label', part);
        el.append(c);
      } else el.append(part);
    });
    el.title = text;
  }

  window.Pixel = { legal, halftone, lcd, sr, rect, triL, triR, svg, glyph, closeIcon, cd, disc, sunflower, detour, pearl, bandsGrad, decorate };
})();
