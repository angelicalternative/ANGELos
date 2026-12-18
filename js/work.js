// My Work page: colour-band timeline → click a band to open its project.
(function () {
  const SITE = window.SITE;
  const projects = SITE.projects;
  const n = projects.length;
  const mw = document.getElementById('mw');
  const scan = mw.querySelector('.mw-scan');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const compact = () => matchMedia('(max-width: 760px), (max-aspect-ratio: 4 / 5)').matches;
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const MOVE = reduce ? 0 : 820; // how long the bands take to rearrange (ms)
  const T = I18N.t, P = I18N.pick; // English / Spanish (js/i18n.js)

  // Pixel arrows (7×7 grid) so they match the pixel type instead of a system font.
  const ARROWS = {
    left: [[0, 3, 7, 1], [1, 2, 1, 1], [2, 1, 1, 1], [3, 0, 1, 1], [1, 4, 1, 1], [2, 5, 1, 1], [3, 6, 1, 1]],
    right: [[0, 3, 7, 1], [5, 2, 1, 1], [4, 1, 1, 1], [3, 0, 1, 1], [5, 4, 1, 1], [4, 5, 1, 1], [3, 6, 1, 1]],
    down: [[3, 0, 1, 7], [0, 3, 1, 1], [1, 4, 1, 1], [2, 5, 1, 1], [6, 3, 1, 1], [5, 4, 1, 1], [4, 5, 1, 1]],
    up: [[3, 0, 1, 7], [0, 3, 1, 1], [1, 2, 1, 1], [2, 1, 1, 1], [6, 3, 1, 1], [5, 2, 1, 1], [4, 1, 1, 1]],
    ne: [[2, 0, 5, 1], [6, 0, 1, 5], [5, 1, 1, 1], [4, 2, 1, 1], [3, 3, 1, 1], [2, 4, 1, 1], [1, 5, 1, 1], [0, 6, 1, 1]],
  };
  const arrow = dir =>
    `<svg class="px-arrow px-arrow-${dir}" viewBox="0 0 7 7" aria-hidden="true" shape-rendering="crispEdges">` +
    ARROWS[dir].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="currentColor"/>`).join('') + '</svg>';
  // Pixel padlock (9×11) for locked, not-yet-released projects.
  const LOCK = '<svg class="px-lock" viewBox="0 0 9 11" aria-hidden="true" shape-rendering="crispEdges" fill="currentColor">' +
    '<rect x="2" y="0" width="5" height="1"/><rect x="1" y="1" width="1" height="4"/><rect x="7" y="1" width="1" height="4"/>' +
    '<rect x="0" y="5" width="9" height="6"/><rect x="4" y="7" width="1" height="2" style="fill:var(--lock-hole, #fff)"/></svg>';
  document.querySelectorAll('[data-arrow]').forEach(el => { el.outerHTML = arrow(el.dataset.arrow); });

  // ── Build the bands (geometry from the Figma frame, 1512×982) ──
  // Only the main projects get a band (the Figma frame fits four). Projects marked `more: true`
  // sit behind the "See more projects" button and only appear once a project is open.
  const main = projects.filter(p => !p.more), nm = main.length;
  const edges = main.map((_, k) => (k === nm - 1 ? 624 + (nm - 2) * 109 + 140 : 624 + k * 109));
  const tops = [511, ...edges.slice(0, -1)];
  const titleX = [38, 50, 116, 286];
  const bands = projects.map((p, idx) => {
    const more = !!p.more, k = more ? nm - 1 : main.indexOf(p);
    const left = k ? edges[k - 1] : 506;
    const el = document.createElement('section');
    el.className = 'band';
    el.dataset.id = p.id;
    el.style.order = idx; // phones stack the bands oldest → newest, like the desktop reads
    if (more) el.classList.add('is-more', 'is-outer');
    else if (k === nm - 1) el.classList.add('is-outer'); // the only band touching the page bottom
    const vars = {
      '--c': p.color, '--ink': p.ink, '--z': more ? 9 : 10 + (nm - k),
      '--l': '0%', '--t': (84 / 982) * 100 + '%', '--w': (edges[k] / 1512) * 100 + '%', '--h': ((edges[k] - 84) / 982) * 100 + '%',
      '--title-x': ((titleX[k] ?? 40) / edges[k]) * 100 + '%',
      '--title-y': (((tops[k] + edges[k]) / 2 - 84) / (edges[k] - 84)) * 100 + '%',
      '--date-x': (((left + edges[k]) / 2) / edges[k]) * 100 + '%',
      '--date-y': ((178 - 84) / (edges[k] - 84)) * 100 + '%',
    };
    for (const [key, v] of Object.entries(vars)) el.style.setProperty(key, v);
    el.innerHTML = `
      <button class="band-hit" type="button" aria-expanded="false" aria-controls="pj-${p.id}">
        <span class="band-title">${esc(p.title)}</span><span class="band-date">${esc(p.date)}</span>
      </button>
      <div class="band-panel" id="pj-${p.id}" role="region" aria-label="${esc(p.title)}"></div>`;
    return el;
  });
  // Outermost first in the page so inner bands sit on top.
  [...bands].reverse().forEach(b => mw.insertBefore(b, scan));

  // ── Contact + resume on the maroon field ──
  const info = mw.querySelector('.mw-info');
  const fwin = Object.assign(document.createElement('section'), { className: 'win mw-folder', id: 'mw-folder', hidden: true });
  fwin.setAttribute('role', 'dialog');
  fwin.setAttribute('aria-labelledby', 'mw-folder-title');
  document.body.appendChild(fwin);
  // On phones "See more projects" is its own bar right under the project bars.
  const moreBar = Object.assign(document.createElement('button'), { type: 'button', className: 'mw-more-bar' });
  moreBar.setAttribute('aria-haspopup', 'dialog');
  moreBar.setAttribute('aria-controls', 'mw-folder');
  mw.insertBefore(moreBar, scan);
  // Drag the window around by its title bar, like on the desktop.
  let drag = null;
  fwin.addEventListener('pointerdown', e => {
    const bar = e.target.closest('.titlebar');
    if (!bar || e.target.closest('button') || e.button > 0) return;
    const r = fwin.getBoundingClientRect();
    drag = { dx: e.clientX - r.left, dy: e.clientY - r.top, bar };
    bar.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  fwin.addEventListener('pointermove', e => {
    if (!drag) return;
    const x = Math.max(0, Math.min(innerWidth - fwin.offsetWidth - 10, e.clientX - drag.dx));
    const y = Math.max(0, Math.min(innerHeight - 58, e.clientY - drag.dy));
    fwin.classList.add('is-moved');
    fwin.style.setProperty('left', x + 'px', 'important');
    fwin.style.setProperty('top', y + 'px', 'important');
  });
  const endDrag = () => { drag = null; };
  fwin.addEventListener('pointerup', endDrag);
  fwin.addEventListener('pointercancel', endDrag);
  function drawInfo() {
    info.querySelector('.mw-info-role').innerHTML = `${esc(I18N.es ? T('siteRole') : SITE.role)}<br>${esc(I18N.es ? T('studio') : SITE.studio)}`;
    const rows = [
      ['Email', `<a href="mailto:${esc(SITE.email)}" target="_blank" rel="noopener">${esc(SITE.email)}</a>`],
      handle && ['Instagram', `<a href="${esc(SITE.instagramUrl)}" target="_blank" rel="noopener">@${esc(handle)}</a>`],
      SITE.substackUrl && ['Substack', `<a href="${esc(SITE.substackUrl)}" target="_blank" rel="noopener">${esc(SITE.substackUrl.replace(/^https?:\/\/|\/$/g, ''))}</a>`],
      SITE.location && ['Based in', esc(SITE.location)],
    ].filter(Boolean);
    info.querySelector('.mw-info-list').innerHTML = rows.map(([t, v]) => `<div><dt>${T(t)}</dt><dd>${v}</dd></div>`).join('');
    // "See more projects": the projects that don't get a band live in a little folder window
    // (kept on <body> so it sits above the bands).
    const extra = projects.filter(p => p.more), box = info.querySelector('.mw-more');
    box.hidden = !extra.length;
    const n = extra.length;
    moreBar.hidden = !extra.length;
    moreBar.innerHTML = `<span class="mw-more-bar-text"><span class="mw-more-bar-title">${T('See more projects')}</span><span class="mw-more-bar-sub">${n} ${T(n === 1 ? 'more project' : 'more projects')}</span></span><img src="assets/icons/folder95-closed.png" alt="" width="64" height="54" />`;
    box.innerHTML = `<button class="mw-info-btn mw-more-btn" type="button" aria-haspopup="dialog" aria-expanded="${!fwin.hidden}" aria-controls="mw-folder"><span class="mw-more-chip"><img src="assets/icons/folder95-open.png" alt="" width="32" height="27" />${T('See more projects')}</span></button>`;
    fwin.innerHTML = `
        <div class="titlebar">
          <button class="tb-close" type="button" aria-label="${T('Close')}"><img src="assets/icons/close.svg" alt="" /></button>
          <h2 id="mw-folder-title"><img src="assets/icons/folder95-open.png" alt="" width="32" height="27" />${T('More Projects')}</h2>
        </div>
        <div class="win-body mw-folder-body">
          <ul class="mw-folder-grid">${extra.map(p => `
            <li><button type="button" class="mw-folder-item" data-goto="${esc(p.id)}">
              <span class="mw-folder-ico"><img class="f-closed" src="assets/icons/folder95-closed.png" alt="" /><img class="f-open" src="assets/icons/folder95-open.png" alt="" /></span>
              <span class="mw-folder-name">${esc(p.title)}</span>
              <span class="mw-folder-date">${esc(p.date)}</span>
            </button></li>`).join('')}
          </ul>
        </div>
        <div class="mw-folder-status">${n} ${T(n === 1 ? 'object' : 'objects')}</div>`;
  }
  let pouring = false;
  const moreOpener = () => (moreBar.offsetParent ? moreBar : info.querySelector('.mw-more-btn'));
  function setMore(open) {
    const btn = moreOpener(), win = fwin;
    if (!btn || pouring) return;
    const was = !win.hidden;
    [moreBar, info.querySelector('.mw-more-btn')].forEach(b => b && b.setAttribute('aria-expanded', String(open)));
    if (open && !was) { win.classList.remove('is-moved'); win.style.removeProperty('left'); win.style.removeProperty('top'); }
    win.hidden = !open;
    if (open && !was) win.querySelector('.mw-folder-item, .tb-close').focus({ preventScroll: true });
    else if (!open && was && win.contains(document.activeElement)) btn.focus({ preventScroll: true });
  }
  info.addEventListener('click', e => { if (e.target.closest('.mw-more-btn')) setMore(fwin.hidden); });
  moreBar.addEventListener('click', () => setMore(fwin.hidden));
  fwin.addEventListener('click', e => {
    if (pouring) return;
    if (e.target.closest('.tb-close')) return setMore(false);
    const go = e.target.closest('[data-goto]');
    if (!go) return;
    const id = go.dataset.goto, p = projects.find(x => x.id === id);
    if (reduce || !window.Sand || !p) { setMore(false); return open(id); }
    // The project's color pours out of the folder like sand, fills the screen, and the project is underneath.
    pouring = true;
    go.classList.add('is-pouring');
    const sand = Sand.pour(go.querySelector('.mw-folder-ico'), p.color, () => {
      pouring = false;
      setMore(false);
      go.classList.remove('is-pouring');
      // Under the sand everything jumps straight into place, so the project is already there when it clears.
      mw.classList.add('is-instant');
      open(id, { instant: true });
      setTimeout(() => { sand.fadeOut(); mw.classList.remove('is-instant'); }, 120);
    });
  });
  document.addEventListener('click', e => { if (!e.target.closest('.mw-more, .mw-more-bar, .mw-folder')) setMore(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMore(false); });
  const handle = (SITE.instagramUrl.match(/instagram\.com\/([^/?#]+)/) || [])[1];
  drawInfo();
  const cover = mw.querySelector('.mw-cover');
  setTimeout(() => mw.classList.remove('loading'), 1400);

  // ── Hover: layered parallax + the hovered title leans toward the cursor ──
  let raf = 0, pointer = null;
  mw.addEventListener('pointermove', e => {
    if (reduce || compact() || mw.classList.contains('is-open') || e.pointerType === 'touch') return;
    pointer = e;
    if (!raf) raf = requestAnimationFrame(applyParallax);
  });
  mw.addEventListener('pointerleave', resetParallax);
  function applyParallax() {
    raf = 0;
    if (!pointer) return;
    const r = mw.getBoundingClientRect();
    const fx = (pointer.clientX - r.left) / r.width - 0.5, fy = (pointer.clientY - r.top) / r.height - 0.5;
    const hovered = pointer.target.closest && pointer.target.closest('.band');
    // The photo pans inside its frame, opposite the bands, like looking through a window.
    cover.style.setProperty('--cx', (-fx * 22).toFixed(1) + 'px');
    cover.style.setProperty('--cy', (-fy * 22).toFixed(1) + 'px');
    bands.forEach((b, k) => {
      const depth = 6 + (n - 1 - k) * 5; // inner bands move more
      b.style.setProperty('--px', (fx * depth).toFixed(1) + 'px');
      b.style.setProperty('--py', (fy * depth).toFixed(1) + 'px');
      if (b === hovered) {
        const t = b.querySelector('.band-title').getBoundingClientRect();
        const mx = Math.max(-14, Math.min(14, (pointer.clientX - (t.left + t.width / 2)) * 0.05));
        const my = Math.max(-8, Math.min(8, (pointer.clientY - (t.top + t.height / 2)) * 0.12));
        b.style.setProperty('--mx', mx.toFixed(1) + 'px');
        b.style.setProperty('--my', my.toFixed(1) + 'px');
      } else {
        b.style.setProperty('--mx', '0px');
        b.style.setProperty('--my', '0px');
      }
    });
  }
  function resetParallax() {
    pointer = null;
    bands.forEach(b => ['--px', '--py', '--mx', '--my'].forEach(v => b.style.setProperty(v, '0px')));
    cover.style.setProperty('--cx', '0px');
    cover.style.setProperty('--cy', '0px');
  }

  // ── Project content ──
  function build(p, k) {
    const isEvent = p.kind === 'event', isMerch = p.kind === 'merch', locked = !!p.locked;
    const facts = [['ROLE', P(p, 'role')], ['DATE', p.date], ['FORMAT', P(p, 'format')]]
      .filter(([, v]) => v);
    // Photo tiles for a gallery; empty lists show labelled placeholders.
    const tiles = (list, label, count, base) => (list || []).length
      ? list.map((im, i) => ({ ...im, caption: P(im, 'caption'), note: P(im, 'note') })).map((im, i) => im.note
        ? `<div class="pj-note reveal" style="--d:${base + i * 0.1}s"><p>${esc(im.note)}</p></div>`
        : locked && !im.unlocked
        ? `<figure class="reveal is-locked" style="--d:${base + i * 0.1}s"><img src="${esc(im.src)}" alt="" loading="lazy" /><span class="lock-badge">${LOCK}</span></figure>`
        : `<figure class="reveal" style="--d:${base + i * 0.1}s" tabindex="0" role="button" aria-label="View ${label.toLowerCase()} ${i + 1} larger"><img src="${esc(im.src)}" alt="${esc(im.caption || p.title)}" loading="lazy"${im.focus ? ` style="object-position:${esc(im.focus)}"` : ''} />${im.caption ? `<figcaption>${esc(im.caption)}</figcaption>` : ''}</figure>`).join('')
      : Array.from({ length: count }, (_, i) => `<div class="placeholder reveal" style="--d:${base + i * 0.1}s">${T(label)} 0${i + 1}<small>assets/work/${esc(p.id)}/</small></div>`).join('');
    const imgs = tiles(p.images, 'IMAGE', 4, 0.55);
    const promo = tiles(p.promo, 'POST', 3, 0.6);
    const next = projects[(k + 1) % n];
    return `
      <article class="pj">
        <div class="pj-top reveal" style="--d:.05s"><button class="pj-btn" type="button" data-close>${arrow('left')}${T('ALL WORK')}</button></div>
        <header class="pj-head reveal" style="--d:.1s">
          <p class="pj-tag">${esc(P(p, 'tag'))}</p>
          <h2 class="pj-title">${esc(p.title)}</h2>
          <p class="pj-date">${esc(p.date)}</p>
        </header>
        <div class="pj-drop"><div>
          <div class="pj-intro">
            ${locked
              ? `<p class="pj-summary pj-locked-soon reveal" style="--d:.25s">${LOCK}${T('COMING SOON')}</p>`
              : `<p class="pj-summary reveal" style="--d:.25s">${esc(P(p, 'summary'))}</p>`}
            <dl class="pj-facts reveal" style="--d:.35s">${facts.map(([t, v]) => `<div><dt>${esc(T(t))}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
          </div>
          <section class="pj-section reveal" style="--d:.45s">
            <h3>${esc(T(isEvent ? 'POSTER & RECAP' : isMerch ? 'THE CAMPAIGN' : 'THE ISSUE'))}</h3>
            ${p.cover && locked ? `
            <div class="pj-cover">
              <div class="pj-cover-art is-locked"><img src="${esc(p.cover)}" alt="" loading="lazy" /><span class="lock-badge">${LOCK}</span></div>
              <div class="pj-cover-side">
                <p>${esc(P(p, 'format'))}</p>
                <p class="pj-soon">${T('COMING SOON')}</p>
              </div>
            </div>` : p.cover ? `
            <div class="pj-cover">
              <a class="pj-cover-art" href="${esc(p.edition || p.pdf || p.cover)}" target="_blank" rel="noopener" aria-label="${p.edition || p.pdf ? 'See the full edition of' : isMerch ? 'View the campaign image for' : 'View the poster for'} ${esc(p.title)}">
                <img src="${esc(p.cover)}" alt="${isEvent ? 'Poster' : isMerch ? 'Campaign image' : 'Cover'} of ${esc(p.title)}" loading="lazy" />
              </a>
              <div class="pj-cover-side">
                <p>${esc(P(p, 'format'))}</p>
                ${p.edition || p.pdf ? `<a class="pj-btn pj-btn-big" href="${esc(p.edition || p.pdf)}" target="_blank" rel="noopener">${T('SEE FULL EDITION')}${arrow('ne')}</a>` : isEvent || isMerch ? '' : `<p class="pj-soon">${T('FULL EDITION COMING SOON')}</p>`}
              </div>
            </div>` : `
            <div class="mag" data-pdf="${esc(p.pdf || '')}">
              ${p.pdf ? `<div class="mag-spread"></div>
                <div class="mag-bar"><button class="pj-btn" type="button" data-mag="prev">${arrow('left')}${T('PREV')}</button><span class="mag-pages">${T('LOADING')}…</span><button class="pj-btn" type="button" data-mag="next">${T('NEXT')}${arrow('right')}</button></div>`
              : `<div class="placeholder">${isEvent ? 'EVENT POSTER / RECAP PDF' : 'MAGAZINE PDF'} GOES HERE<small>assets/work/${esc(p.id)}/</small></div>`}
            </div>`}
          </section>
          ${p.video ? `<section class="pj-section pj-video reveal" style="--d:.5s"><h3>${T(isEvent ? 'THE NIGHT' : 'MOTION')}</h3><video src="${esc(p.video)}" controls playsinline preload="metadata"></video></section>` : ''}
          <section class="pj-section">
            <h3 class="reveal" style="--d:.5s">${T(isEvent ? 'PHOTOS' : isMerch ? 'THE SHOOT' : 'BEHIND THE SCENES')}</h3>
            <div class="pj-gallery">${imgs}</div>
          </section>
          ${locked || !(p.promo || []).length ? '' : `<section class="pj-section">
            <h3 class="reveal" style="--d:.55s">${esc(T('INSTAGRAM & PROMO'))}</h3>
            <div class="pj-gallery pj-gallery-ig${p.promoRatio === 'auto' ? ' is-natural' : ''}" style="--cols:${p.promoCols || Math.min(3, (p.promo || []).length || 3)}${p.promoRatio && p.promoRatio !== 'auto' ? `;--ar:${esc(p.promoRatio)}` : ''}">${promo}</div>
          </section>`}
          ${locked || !(p.site || []).length ? '' : `<section class="pj-section">
            <h3 class="reveal" style="--d:.55s">${esc(T('THE WEBSITES'))}</h3>
            <div class="pj-gallery pj-gallery-site">${tiles(p.site, 'SCREEN', 1, 0.6)}</div>
          </section>`}
          ${(p.credits || []).length && !locked ? `<section class="pj-section reveal" style="--d:.6s"><h3>${T('CREDITS')}</h3><dl class="pj-credits">${p.credits.map(([r, nme], i) => `<div><dt>${esc((I18N.es && p.es && p.es.credits && p.es.credits[i]) || r)}</dt><dd>${esc(nme)}</dd></div>`).join('')}</dl></section>` : ''}
          ${(p.links || []).length ? `<section class="pj-section reveal" style="--d:.6s"><h3>${T('LINKS')}</h3><div class="pj-links">${p.links.map(l => `<a class="pj-btn" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}${arrow('ne')}</a>`).join('')}</div></section>` : ''}
          <footer class="pj-foot reveal" style="--d:.7s">
            <button class="pj-btn" type="button" data-close>${arrow('left')}${T('ALL WORK')}</button>
            <button class="pj-btn" type="button" data-goto="${esc(next.id)}">${T('NEXT:')} ${esc(next.title)}${arrow('right')}</button>
          </footer>
        </div></div>
      </article>`;
  }

  // ── Tab icon: each project can swap in its own favicon ──
  const iconLinks = [...document.querySelectorAll('link[rel="icon"]')].map(l => ({ l, href: l.getAttribute('href'), type: l.type }));
  function setFavicon(p) {
    iconLinks.forEach(({ l, href, type }) => {
      // The main link carries the project icon (SVG or PNG); the 32px fallback gets its matching -32.png version.
      const f = p && p.favicon, main = type === 'image/svg+xml';
      l.setAttribute('href', f ? (main ? f : f.replace(/\.(svg|png)$/, '-32.png')) : href);
      l.type = f && main ? (f.endsWith('.png') ? 'image/png' : 'image/svg+xml') : type;
    });
  }

  // ── Open / close ──
  let active = null, dropTimer = 0;
  function open(id, { push = true, instant = false } = {}) {
    const k = projects.findIndex(p => p.id === id);
    if (k < 0) return close({ push });
    const band = bands[k];
    if (active === band) return;
    clearTimeout(dropTimer);
    const switching = !!active;
    if (active) { active.classList.remove('is-active', 'is-dropped'); active.querySelector('.band-hit').setAttribute('aria-expanded', 'false'); }
    active = band;
    const panel = band.querySelector('.band-panel');
    if (!panel.dataset.built) { panel.innerHTML = build(projects[k], k); panel.dataset.built = '1'; }
    panel.scrollTop = 0;
    // The other bands become tabs on the right, in date order.
    const others = bands.filter(b => b !== band);
    others.forEach((b, i) => b.style.setProperty('--tab', String(others.length - i)));
    mw.style.setProperty('--ntabs', String(others.length));
    resetParallax();
    mw.classList.add('is-open');
    band.classList.add('is-active');
    band.querySelector('.band-hit').setAttribute('aria-expanded', 'true');
    document.title = `${projects[k].title} — Angelo Gibbs`;
    setFavicon(projects[k]);
    if (push) history.pushState({ id }, '', '#' + id);
    // Once the bands have moved, the project drops down and fades in.
    dropTimer = setTimeout(() => {
      band.classList.add('is-dropped');
      band.querySelector('[data-close]').focus({ preventScroll: true });
      loadMag(band.querySelector('.mag'));
    }, instant ? 30 : switching ? MOVE * 0.75 : MOVE);
  }
  function close({ push = true } = {}) {
    if (!active) return;
    clearTimeout(dropTimer);
    const band = active;
    // A project that came out of the folder falls back out of the frame as sand.
    if (band.classList.contains('is-more') && !reduce && window.Sand) Sand.drop(projects[bands.indexOf(band)].color);
    band.classList.remove('is-dropped');
    band.querySelectorAll('video').forEach(v => v.pause());
    setTimeout(() => {
      mw.classList.remove('is-open');
      band.classList.remove('is-active');
      band.querySelector('.band-hit').setAttribute('aria-expanded', 'false');
      (band.classList.contains('is-more') ? moreOpener() : band.querySelector('.band-hit')).focus({ preventScroll: true });
    }, reduce ? 0 : 280);
    active = null;
    document.title = `${T('My Work')} — Angelo Gibbs`;
    setFavicon(null);
    if (push) history.pushState({}, '', location.pathname + location.search);
  }

  mw.addEventListener('click', e => {
    const hit = e.target.closest('.band-hit');
    if (hit) return open(hit.closest('.band').dataset.id);
    if (e.target.closest('[data-close]')) return close();
    const go = e.target.closest('[data-goto]');
    if (go) return open(go.dataset.goto);
    const m = e.target.closest('[data-mag]');
    if (m) return flip(m.closest('.mag'), m.dataset.mag === 'next' ? 1 : -1);
    const fig = e.target.closest('.pj-gallery figure:not(.is-locked)');
    if (fig) openLightbox([...fig.parentElement.querySelectorAll('figure:not(.is-locked)')], fig);
  });

  // ── Lightbox: click a gallery photo to see it big, flip with ← / → ──
  const lb = document.createElement('div');
  lb.className = 'lb';
  lb.hidden = true;
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Photo viewer');
  lb.innerHTML = `
    <button class="lb-btn lb-close" type="button" aria-label="Close">${T('CLOSE')}</button>
    <button class="lb-btn lb-prev" type="button" aria-label="Previous photo">${arrow('left')}</button>
    <figure class="lb-stage"><img alt="" /><figcaption><span class="lb-cap"></span><span class="lb-count"></span></figcaption></figure>
    <button class="lb-btn lb-next" type="button" aria-label="Next photo">${arrow('right')}</button>`;
  document.body.appendChild(lb);
  let lbItems = [], lbAt = 0, lbReturn = null;
  function openLightbox(figs, fig) {
    lbItems = figs.map(f => ({ src: f.querySelector('img').src, alt: f.querySelector('img').alt, cap: f.querySelector('figcaption')?.textContent || '' }));
    lbReturn = fig;
    lb.style.setProperty('--lb-ink', active ? getComputedStyle(active).getPropertyValue('--c') : '#F2EEE3');
    showLightbox(figs.indexOf(fig));
    lb.hidden = false;
    requestAnimationFrame(() => lb.classList.add('is-open'));
    lb.querySelector('.lb-close').focus({ preventScroll: true });
  }
  function showLightbox(i) {
    lbAt = (i + lbItems.length) % lbItems.length;
    const it = lbItems[lbAt], img = lb.querySelector('.lb-stage img');
    img.classList.remove('is-in');
    img.onload = () => img.classList.add('is-in');
    img.src = it.src;
    img.alt = it.alt;
    if (img.complete) img.classList.add('is-in');
    lb.querySelector('.lb-cap').textContent = it.cap;
    lb.querySelector('.lb-count').textContent = `${String(lbAt + 1).padStart(2, '0')} / ${String(lbItems.length).padStart(2, '0')}`;
  }
  function closeLightbox() {
    lb.classList.remove('is-open');
    setTimeout(() => { lb.hidden = true; }, reduce ? 0 : 250);
    if (lbReturn) lbReturn.focus({ preventScroll: true });
  }
  lb.addEventListener('click', e => {
    if (e.target.closest('.lb-prev')) return showLightbox(lbAt - 1);
    if (e.target.closest('.lb-next')) return showLightbox(lbAt + 1);
    if (e.target.closest('.lb-close') || !e.target.closest('.lb-stage img')) closeLightbox();
  });

  document.addEventListener('keydown', e => {
    if (!lb.hidden) {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowRight') showLightbox(lbAt + 1);
      else if (e.key === 'ArrowLeft') showLightbox(lbAt - 1);
      return;
    }
    if (!active) return;
    const f = document.activeElement && document.activeElement.closest && document.activeElement.closest('.pj-gallery figure');
    if (f && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); return openLightbox([...f.parentElement.querySelectorAll('figure:not(.is-locked)')], f); }
    if (e.key === 'Escape') return close();
    const mag = active.classList.contains('is-dropped') && active.querySelector('.mag[data-pdf]:not([data-pdf=""])');
    if (mag && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) flip(mag, e.key === 'ArrowRight' ? 1 : -1);
  });
  // Switching EN / ES: redraw the info block and the open project; others rebuild when opened.
  I18N.on(() => {
    drawInfo();
    lb.querySelector('.lb-close').textContent = T('CLOSE');
    bands.forEach(b => { const pnl = b.querySelector('.band-panel'); if (b !== active) { delete pnl.dataset.built; pnl.innerHTML = ''; } });
    if (active) {
      const k = bands.indexOf(active), pnl = active.querySelector('.band-panel'), top = pnl.scrollTop;
      pnl.innerHTML = build(projects[k], k);
      pnl.scrollTop = top;
      loadMag(active.querySelector('.mag'));
    } else document.title = `${T('My Work')} — Angelo Gibbs`;
  });
  if (I18N.es) document.title = `${T('My Work')} — Angelo Gibbs`;

  window.addEventListener('popstate', () => {
    const id = location.hash.slice(1);
    id ? open(id, { push: false }) : close({ push: false });
  });
  if (location.hash.length > 1) setTimeout(() => open(location.hash.slice(1), { push: false }), 300);

  // ── Magazine viewer (PDF.js): cover alone, then two-page spreads ──
  let pdfjsReady = null;
  const loadPdfJs = () => pdfjsReady || (pdfjsReady = new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
    s.onload = () => { pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'; res(); };
    s.onerror = rej;
    document.head.appendChild(s);
  }));
  const spreads = pages => { const out = [[1]]; for (let p = 2; p <= pages; p += 2) out.push(p + 1 <= pages ? [p, p + 1] : [p]); return out; };
  async function loadMag(mag) {
    if (!mag || !mag.dataset.pdf || mag.doc || mag.loading) return;
    mag.loading = true;
    const label = mag.querySelector('.mag-pages');
    // Opened straight from disk (file://): browsers block PDF.js there, so use the built-in viewer.
    if (location.protocol === 'file:') return nativeViewer(mag);
    try {
      await loadPdfJs();
      const task = pdfjsLib.getDocument(mag.dataset.pdf);
      task.onProgress = ({ loaded, total }) => {
        // Ignore late progress once pages are showing (the rest streams in the background).
        if (total && label && !mag.doc) label.textContent = `${T('LOADING')} ${Math.min(99, Math.round((loaded / total) * 100))}%`;
      };
      mag.doc = await task.promise;
      mag.spreads = compact() ? Array.from({ length: mag.doc.numPages }, (_, i) => [i + 1]) : spreads(mag.doc.numPages);
      mag.at = 0;
      await renderSpread(mag);
      mag.classList.add('loaded');
    } catch (e) {
      console.warn('Magazine viewer fell back to the browser PDF viewer:', e);
      nativeViewer(mag);
    }
  }
  // Fallback: the browser's own PDF viewer, plus a button to open it full-screen.
  function nativeViewer(mag) {
    const src = mag.dataset.pdf;
    mag.innerHTML = `<iframe class="mag-native" src="${esc(src)}#view=FitH" title="Magazine PDF"></iframe>
      <div class="mag-bar"><span></span><a class="pj-btn" href="${esc(src)}" target="_blank" rel="noopener">${T('OPEN PDF')}${arrow('ne')}</a></div>`;
    mag.classList.add('loaded');
  }
  async function renderSpread(mag) {
    const wrap = mag.querySelector('.mag-spread');
    const pages = mag.spreads[mag.at];
    const canvases = await Promise.all(pages.map(async num => {
      const page = await mag.doc.getPage(num);
      const vp = page.getViewport({ scale: 2 });
      const c = document.createElement('canvas');
      c.width = vp.width; c.height = vp.height;
      // 'print' intent renders without requestAnimationFrame, so pages still
      // draw when the project was opened in a background tab.
      await page.render({ canvasContext: c.getContext('2d'), viewport: vp, intent: 'print' }).promise;
      return c;
    }));
    wrap.replaceChildren(...canvases);
    const total = mag.doc.numPages;
    mag.querySelector('.mag-pages').textContent =
      `${pages.length > 1 ? `${T('PAGES')} ${pages[0]}–${pages[1]}` : `${T('PAGE')} ${pages[0]}`} / ${total}`;
    mag.querySelector('[data-mag="prev"]').disabled = mag.at === 0;
    mag.querySelector('[data-mag="next"]').disabled = mag.at === mag.spreads.length - 1;
  }
  async function flip(mag, dir) {
    if (!mag.doc || mag.busy) return;
    const to = mag.at + dir;
    if (to < 0 || to >= mag.spreads.length) return;
    mag.busy = true;
    mag.classList.remove('loaded');
    await new Promise(r => setTimeout(r, reduce ? 0 : 220));
    mag.at = to;
    await renderSpread(mag);
    mag.classList.add('loaded');
    mag.busy = false;
  }
})();
