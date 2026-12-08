// Desktop shell: the taskbar (Start menu, open windows, tray with EN/ES + accessibility and a
// clock), Shut Down, and the screensaver. Uses the window manager from js/app.js.
(function () {
  const Win = window.ANGELOS_WIN;
  const desktop = document.getElementById('desktop');
  if (!Win || !desktop) return;
  const T = s => I18N.t(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Icons for the taskbar buttons, by window id.
  const ICON = { about: 'about.svg', contact: 'contact.svg', photos: 'photos.svg', globe: 'globe.svg', mines: 'minesweeper.svg',
                 junk: 'junk.png', viewer: 'photos.svg', resume: 'folder.svg', playlist: 'music.svg', notepad: 'notepad.svg' };
  const icon = id => `assets/icons/${ICON[id] || 'folder.svg'}`;

  // ── The bar ──
  const bar = document.createElement('footer');
  bar.className = 'taskbar';
  bar.innerHTML = `
    <button class="tb-start" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="start-menu">
      <img src="assets/icons/sun.svg" alt="" /><span>ANGELos</span>
    </button>
    <div class="tb-tasks" role="group"></div>
    <div class="tb-tray"><time class="tb-clock"></time></div>
    <nav class="start-menu" id="start-menu" role="menu" hidden>
      <div class="sm-side" aria-hidden="true"><span>ANGEL<b>os</b></span></div>
      <ul class="sm-list"></ul>
    </nav>`;
  document.body.appendChild(bar);
  const startBtn = bar.querySelector('.tb-start'), menu = bar.querySelector('.start-menu'), list = bar.querySelector('.sm-list');
  const tasks = bar.querySelector('.tb-tasks'), tray = bar.querySelector('.tb-tray'), clock = bar.querySelector('.tb-clock');

  // ── Start menu: every desktop app, plus Notepad and Shut Down ──
  function buildMenu() {
    const apps = [...desktop.querySelectorAll('.icons .icon')].map((el, i) => ({
      i, label: el.querySelector('span').textContent, img: el.querySelector('img').getAttribute('src'),
    }));
    const row = (act, img, label, extra = '') =>
      `<li role="none"><button type="button" role="menuitem" class="sm-item" data-sm="${act}" ${extra}><img src="${esc(img)}" alt="" /><span>${esc(label)}</span></button></li>`;
    const junk = apps.findIndex(a => /junk/i.test(a.img));
    const items = apps.map(a => row('app', a.img, a.label, `data-i="${a.i}"`));
    items.splice(junk + 1, 0, row('notepad', 'assets/icons/notepad.svg', T('NOTEPAD')));
    list.innerHTML = items.join('') + '<li class="sm-sep" role="separator"></li>' +
      row('shutdown', 'assets/icons/about.svg', T('Shut Down…'));
  }
  buildMenu();
  const isOpen = () => !menu.hidden;
  function showMenu(on) {
    menu.hidden = !on;
    startBtn.setAttribute('aria-expanded', String(on));
    startBtn.classList.toggle('is-down', on);
    if (on) list.querySelector('.sm-item').focus({ preventScroll: true });
  }
  startBtn.addEventListener('click', () => showMenu(!isOpen()));
  list.addEventListener('click', e => {
    const b = e.target.closest('.sm-item');
    if (!b) return;
    showMenu(false);
    if (b.dataset.sm === 'app') desktop.querySelectorAll('.icons .icon')[+b.dataset.i].click(); // same as the desktop icon
    else if (b.dataset.sm === 'notepad') Win.open('notepad');
    else if (b.dataset.sm === 'shutdown') shutDown();
  });
  document.addEventListener('pointerdown', e => { if (isOpen() && !e.target.closest('.start-menu, .tb-start')) showMenu(false); });
  document.addEventListener('keydown', e => {
    if (!isOpen()) return;
    if (e.key === 'Escape') { showMenu(false); startBtn.focus(); }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const items = [...list.querySelectorAll('.sm-item')], k = items.indexOf(document.activeElement);
      items[(k + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus();
    }
  });

  // ── Open windows: one button each. Click to bring to front; click the front one to minimise. ──
  const wins = [...document.querySelectorAll('[data-win]')].filter(w => w.id !== 'win-welcome');
  let order = [];
  const idOf = w => w.id.slice(4);
  const isTop = w => !w.hidden && +w.style.zIndex === Math.max(...wins.filter(x => !x.hidden).map(x => +x.style.zIndex || 0));
  function renderTasks() {
    order = order.filter(w => !w.hidden || w.dataset.min);
    wins.forEach(w => { if (!w.hidden && !order.includes(w)) order.push(w); });
    tasks.innerHTML = order.map(w => {
      const title = (w.querySelector('.titlebar h2') || {}).textContent || idOf(w);
      return `<button type="button" class="tb-task${isTop(w) ? ' is-active' : ''}${w.dataset.min ? ' is-min' : ''}" data-win-id="${idOf(w)}" title="${esc(title)}"><img src="${icon(idOf(w))}" alt="" /><span>${esc(title)}</span></button>`;
    }).join('');
  }
  let queued = false;
  const later = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; renderTasks(); }); } };
  const mo = new MutationObserver(later);
  wins.forEach(w => {
    mo.observe(w, { attributes: true, attributeFilter: ['hidden', 'style'] });
    w.addEventListener('win:open', () => { delete w.dataset.min; later(); });
    w.addEventListener('win:close', () => { delete w.dataset.min; later(); });
  });
  tasks.addEventListener('click', e => {
    const b = e.target.closest('.tb-task');
    if (!b) return;
    const w = Win.get(b.dataset.winId);
    if (w.dataset.min) { delete w.dataset.min; w.hidden = false; Win.focus(w); }
    else if (isTop(w)) { w.dataset.min = '1'; w.hidden = true; } // minimise (keeps its place in the bar)
    else Win.focus(w);
    later();
  });

  // ── Tray: the EN/ES + accessibility switches move in here, then the clock ──
  function movePrefs() {
    const prefs = document.querySelector('body > .site-prefs');
    if (prefs) { tray.insertBefore(prefs, clock); return true; }
  }
  if (!movePrefs()) {
    const wait = new MutationObserver(() => { if (movePrefs()) wait.disconnect(); });
    wait.observe(document.body, { childList: true });
  }
  function tick() {
    const now = new Date(), locale = I18N.es ? 'es-CO' : 'en-US';
    clock.textContent = now.toLocaleTimeString(locale, { hour: 'numeric', minute: '2-digit' });
    clock.dateTime = now.toISOString();
    clock.title = now.toLocaleDateString(locale, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  }
  tick();
  setInterval(tick, 10000);
  I18N.on(() => { buildMenu(); renderTasks(); tick(); });

  // ── Shut Down: "It's now safe to turn off your computer." Click to boot back up. ──
  let off = false;
  function shutDown() {
    if (off) return;
    off = true;
    if (window.ANGELOS_PLAYER) window.ANGELOS_PLAYER.pause();
    stopSaver();
    const s = document.createElement('div');
    s.className = 'shutdown';
    s.setAttribute('role', 'alert');
    s.innerHTML = `<p class="sd-wait">${esc(T('Please wait while ANGELos shuts down…'))}</p>`;
    document.body.appendChild(s);
    setTimeout(() => {
      s.classList.add('is-off');
      s.innerHTML = `<p class="sd-safe">${esc(T('It’s now safe to turn off your computer.'))}</p><p class="sd-hint">${esc(T('Click anywhere to start up again'))}</p>`;
      const boot = () => { location.href = location.pathname + '?boot'; };
      s.addEventListener('click', boot);
      document.addEventListener('keydown', boot);
    }, still() ? 300 : 2200);
  }

  // ── Screensaver: after a minute without input, the ANGELos logo bounces around in the dark ──
  const IDLE = 60000;
  let idleTimer = null, saver = null;
  const sunImg = new Image();
  sunImg.src = 'assets/icons/sun.svg';
  function resetIdle() {
    if (saver) stopSaver();
    clearTimeout(idleTimer);
    idleTimer = setTimeout(startSaver, IDLE);
  }
  ['pointermove', 'pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'].forEach(ev => addEventListener(ev, resetIdle, { passive: true, capture: true }));
  document.addEventListener('visibilitychange', resetIdle);
  resetIdle();
  function startSaver() {
    const boot = document.getElementById('boot');
    if (off || still() || document.hidden || (boot && !boot.hidden)) return resetIdle();
    if ([...document.querySelectorAll('video')].some(v => !v.paused)) return resetIdle();
    const PX = 3; // one logo pixel = 3 screen pixels
    const c = document.createElement('canvas');
    c.className = 'saver';
    c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c);
    const W = c.width = Math.ceil(innerWidth / PX), H = c.height = Math.ceil(innerHeight / PX);
    const ctx = c.getContext('2d');
    const COLORS = ['#F7D417', '#FF8DE2', '#44D95F', '#4FA3D9', '#E04A4A', '#FFFFFF', '#E79B5C'];
    let ci = 0;
    ctx.font = '16px W95FA, monospace';
    const text = 'ANGELos', tw = Math.ceil(ctx.measureText(text).width), lw = 20 + 4 + tw, lh = 20;
    let x = Math.random() * (W - lw), y = Math.random() * (H - lh), vx = 0.45, vy = 0.32;
    const stars = Array.from({ length: Math.round(W * H / 900) }, () => ({ x: Math.random() * W, y: Math.random() * H, p: Math.random() * 6 }));
    let t = 0;
    saver = { c, raf: 0 };
    (function frame() {
      t++;
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
      stars.forEach(s => { const a = 0.35 + 0.65 * Math.abs(Math.sin(t / 40 + s.p)); ctx.fillStyle = `rgba(255,255,255,${a.toFixed(2)})`; ctx.fillRect(Math.round(s.x), Math.round(s.y), 1, 1); });
      x += vx; y += vy;
      let hit = false;
      if (x <= 0 || x + lw >= W) { vx = -vx; x = Math.max(0, Math.min(W - lw, x)); hit = true; }
      if (y <= 0 || y + lh >= H) { vy = -vy; y = Math.max(0, Math.min(H - lh, y)); hit = true; }
      if (hit) ci = (ci + 1) % COLORS.length; // new colour on every bounce
      ctx.imageSmoothingEnabled = false;
      if (sunImg.complete) ctx.drawImage(sunImg, Math.round(x), Math.round(y), 20, 20);
      ctx.fillStyle = COLORS[ci]; ctx.textBaseline = 'middle';
      ctx.fillText(text, Math.round(x) + 24, Math.round(y) + 11);
      saver.raf = requestAnimationFrame(frame);
    })();
  }
  function stopSaver() {
    if (!saver) return;
    cancelAnimationFrame(saver.raf);
    saver.c.remove();
    saver = null;
  }
})();
