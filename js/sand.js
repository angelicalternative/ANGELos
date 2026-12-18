/* Pixel sand for My Work.
   Sand.pour(fromEl, color, onFull): grains of the project color spray out of an element (the folder),
   pile up from the bottom and fill the screen; onFull runs once it's covered. Returns { fadeOut() }.
   Sand.drop(color): covers the screen in that color's sand at once, then lets it fall out of the frame. */
(() => {
  'use strict';

  function shades(hex) {
    const n = parseInt(hex.replace('#', ''), 16), r = n >> 16 & 255, g = n >> 8 & 255, b = n & 255;
    const mix = f => {
      const m = v => Math.max(0, Math.min(255, Math.round(f > 0 ? v + (255 - v) * f : v * (1 + f))));
      return `rgb(${m(r)},${m(g)},${m(b)})`;
    };
    return [mix(0), mix(0), mix(0.12), mix(-0.08), mix(-0.16)];
  }

  function layer() {
    const c = document.createElement('canvas');
    c.className = 'sand-layer';
    c.width = innerWidth;
    c.height = innerHeight;
    document.body.appendChild(c);
    return c;
  }

  function pour(fromEl, color, onFull) {
    const cv = layer(), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
    const cs = W < 700 ? 6 : 8, cols = Math.ceil(W / cs), rows = Math.ceil(H / cs);
    const heights = new Int16Array(cols), pal = shades(color);
    const pile = document.createElement('canvas');
    pile.width = W; pile.height = H;
    const pctx = pile.getContext('2d');
    const r = fromEl.getBoundingClientRect();
    const ox = r.left + r.width / 2, oy = r.top + r.height * 0.35;
    const grains = [];
    const t0 = performance.now();
    let filled = 0, done = false, raf = 0;
    const total = cols * rows;

    function place(c) {
      // Slide down the slope a little so the pile stays level, like real sand.
      for (let k = 0; k < 8; k++) {
        const h = heights[c], L = c > 0 && heights[c - 1] < h - 1, R = c < cols - 1 && heights[c + 1] < h - 1;
        if (L && R) c += Math.random() < 0.5 ? -1 : 1;
        else if (L) c--;
        else if (R) c++;
        else break;
      }
      if (heights[c] >= rows) return;
      pctx.fillStyle = pal[(Math.random() * pal.length) | 0];
      pctx.fillRect(c * cs, H - (heights[c] + 1) * cs, cs, cs);
      heights[c]++;
      filled++;
    }

    function frame(now) {
      const t = (now - t0) / 1000;
      // Pour: starts as a trickle and quickly becomes a gush.
      const rate = Math.min(1, t / 0.5) * total / 55;
      for (let i = 0; i < rate; i++) {
        const sp = Math.random();
        grains.push({
          x: ox + (Math.random() - 0.5) * r.width * 0.6,
          y: oy + Math.random() * 6,
          vx: (Math.random() * 2 - 1) * (W / 75) * (0.35 + sp),
          vy: -(2 + Math.random() * 9),
          c: (Math.random() * pal.length) | 0,
        });
      }
      // After a moment the whole floor rises fast, so it never takes too long.
      if (t > 1.0) {
        const lift = Math.ceil(((t - 1.0) / 0.5) * rows);
        for (let c = 0; c < cols; c++) while (heights[c] < Math.min(rows, lift)) place(c);
      }
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(pile, 0, 0);
      for (let i = grains.length - 1; i >= 0; i--) {
        const g = grains[i];
        g.vy += 0.7;
        g.x += g.vx;
        g.y += g.vy;
        if (g.x < 0) { g.x = 0; g.vx = -g.vx * 0.3; }
        if (g.x > W - 1) { g.x = W - 1; g.vx = -g.vx * 0.3; }
        const c = Math.min(cols - 1, Math.max(0, (g.x / cs) | 0));
        if (g.vy > 0 && g.y >= H - (heights[c] + 1) * cs) {
          place(c);
          grains[i] = grains[grains.length - 1];
          grains.pop();
          continue;
        }
        ctx.fillStyle = pal[g.c];
        ctx.fillRect(((g.x / cs) | 0) * cs, ((g.y / cs) | 0) * cs, cs, cs);
      }
      if (!done && filled >= total * 0.995) {
        done = true;
        ctx.fillStyle = pal[0];
        ctx.clearRect(0, 0, W, H);
        ctx.fillRect(0, 0, W, H);
        ctx.drawImage(pile, 0, 0);
        onFull && onFull();
        return;
      }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return {
      fadeOut() {
        cancelAnimationFrame(raf);
        cv.classList.add('is-fading');
        setTimeout(() => cv.remove(), 450);
      },
    };
  }

  function drop(color, onCovered) {
    const cv = layer(), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
    const cs = W < 700 ? 6 : 8, cols = Math.ceil(W / cs), rows = Math.ceil(H / cs);
    const pal = shades(color), n = cols * rows;
    const shade = new Uint8Array(n), delay = new Float32Array(n), colLag = new Float32Array(cols);
    for (let c = 0; c < cols; c++) colLag[c] = Math.random() * 0.22;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const i = r * cols + c;
      shade[i] = (Math.random() * pal.length) | 0;
      // The bottom gives way first; everything above follows it down.
      delay[i] = ((rows - 1 - r) / rows) * 0.4 + colLag[c] + Math.random() * 0.015;
    }
    const G = H * 4.2; // px/s²
    function paint(t) {
      ctx.clearRect(0, 0, W, H);
      let alive = false;
      for (let s = 0; s < pal.length; s++) {
        ctx.fillStyle = pal[s];
        for (let i = 0; i < n; i++) {
          if (shade[i] !== s) continue;
          const dt = t - delay[i], r = (i / cols) | 0, c = i - r * cols;
          const y = r * cs + (dt > 0 ? 0.5 * G * dt * dt : 0);
          if (y >= H) continue;
          alive = true;
          ctx.fillRect(c * cs, Math.round(y), cs, cs);
        }
      }
      return alive;
    }
    paint(0);
    onCovered && onCovered();
    setTimeout(() => {
      const t1 = performance.now();
      (function frame(now) {
        if (paint((now - t1) / 1000)) requestAnimationFrame(frame);
        else cv.remove();
      })(t1);
    }, 140);
  }

  window.Sand = { pour, drop };
})();
