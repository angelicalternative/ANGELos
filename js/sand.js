/* Pixel sand for My Work.
   Sand.pour(fromEl, color, onFull): a stream of the project's color pours out of an element (the folder)
   and fills the room from the floor up; onFull runs once it's covered. Returns { fadeOut() }.
   Sand.drop(color): covers the screen in that color's sand at once, then lets it fall out of the frame. */
(() => {
  'use strict';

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
    const cs = W < 700 ? 5 : 6, cols = Math.ceil(W / cs), rows = Math.ceil(H / cs);
    const r = fromEl.getBoundingClientRect();
    const sx = r.left + r.width / 2, sy = r.top + r.height * 0.75;
    const sc = Math.round(sx / cs);
    const grains = [];
    const T = 1.7; // seconds to fill the room
    const t0 = performance.now();
    let raf = 0;
    ctx.fillStyle = color;

    // The floor of sand: a level that rises, with a soft mound under the stream.
    function surface(c, t) {
      const k = Math.max(0, (t - 0.25) / T);
      const level = rows * Math.pow(k, 1.35);
      const d = (c - sc) / (cols * 0.18);
      const mound = Math.min(rows * 0.12, 4 + k * rows * 0.25) * Math.exp(-d * d);
      return Math.min(rows + 1, Math.floor(level + (k > 0 ? mound : 0)));
    }

    function frame(now) {
      const t = (now - t0) / 1000;
      // A steady stream falls straight out of the folder.
      const flow = 3 + Math.min(1, t / 0.3) * 9;
      for (let i = 0; i < flow; i++) {
        grains.push({ x: sx + (Math.random() - 0.5) * cs * 3, y: sy + Math.random() * cs, vx: (Math.random() - 0.5) * 0.35, vy: 1 + Math.random() * 1.5 });
      }
      ctx.clearRect(0, 0, W, H);
      for (let c = 0; c < cols; c++) {
        const h = surface(c, t);
        if (h > 0) ctx.fillRect(c * cs, H - h * cs, cs, h * cs);
      }
      for (let i = grains.length - 1; i >= 0; i--) {
        const g = grains[i];
        g.vy += 0.8;
        g.x += g.vx;
        g.y += g.vy;
        const c = Math.min(cols - 1, Math.max(0, (g.x / cs) | 0));
        if (g.y >= H - surface(c, t) * cs) { grains[i] = grains[grains.length - 1]; grains.pop(); continue; }
        ctx.fillRect(c * cs, ((g.y / cs) | 0) * cs, cs, cs);
      }
      let full = true;
      for (let c = 0; c < cols; c += 4) if (surface(c, t) < rows) { full = false; break; }
      if (full) {
        ctx.fillRect(0, 0, W, H);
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
        setTimeout(() => cv.remove(), 300);
      },
    };
  }

  function drop(color, onCovered) {
    const cv = layer(), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
    const cs = W < 700 ? 5 : 6, cols = Math.ceil(W / cs);
    // Each thin column of sand lets go a moment apart, so the top edge stays grainy as it falls.
    const lag = new Float32Array(cols);
    let v = Math.random() * 0.1;
    for (let c = 0; c < cols; c++) { v = Math.max(0, Math.min(0.22, v + (Math.random() - 0.5) * 0.06)); lag[c] = v + Math.random() * 0.03; }
    const G = H * 3.6; // px/s²
    ctx.fillStyle = color;
    function paint(t) {
      ctx.clearRect(0, 0, W, H);
      let alive = false;
      for (let c = 0; c < cols; c++) {
        const dt = Math.max(0, t - lag[c]);
        const y = Math.round((0.5 * G * dt * dt) / cs) * cs;
        if (y >= H) continue;
        alive = true;
        ctx.fillRect(c * cs, y, cs, H - y);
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
    }, 200);
  }

  window.Sand = { pour, drop };
})();
