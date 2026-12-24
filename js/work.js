// My Work page: colour-band timeline → click a band to open its project.
(function () {
  const SITE = window.SITE;
  const projects = SITE.projects;
  const n = projects.length;
  const mw = document.getElementById('mw');
  // Name timer (see SITE.name in config.js).
  const infoName = mw.querySelector('.mw-info-name');
  if (infoName) infoName.textContent = SITE.name;
  document.title = document.title.replace('Angelo Gibbs', SITE.name);
  const scan = mw.querySelector('.mw-scan');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PHONE = matchMedia('(max-width: 899px), (max-aspect-ratio: 4 / 5)');
  const compact = () => matchMedia('(max-width: 899px), (max-aspect-ratio: 4 / 5)').matches;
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
  // Nested bands of equal thickness between the cover (bottom at 511) and the page bottom (982),
  // the outermost one meeting the maroon contact field at x = 982.
  const nm = n, STEP = (982 - 511) / nm;
  const edges = projects.map((_, k) => Math.round(511 + (k + 1) * STEP));
  const tops = [511, ...edges.slice(0, -1)];
  const titleX = [38, 50, 116, 286];
  const bands = projects.map((p, idx) => {
    const k = idx;
    const left = k ? edges[k - 1] : 506;
    const el = document.createElement('section');
    el.className = 'band';
    el.dataset.id = p.id;
    el.style.order = idx; // phones stack the bands oldest → newest, like the desktop reads
    if (k === nm - 1) el.classList.add('is-outer'); // the only band touching the page bottom
    const vars = {
      '--c': p.color, '--ink': p.ink, '--z': 10 + (nm - k),
      '--l': '0%', '--t': (84 / 982) * 100 + '%', '--w': (edges[k] / 1512) * 100 + '%', '--h': ((edges[k] - 84) / 982) * 100 + '%',
      '--title-x': ((titleX[k] ?? 40) / edges[k]) * 100 + '%',
      '--title-y': (((tops[k] + edges[k]) / 2 - 84) / (edges[k] - 84)) * 100 + '%',
      '--date-x': (((left + edges[k]) / 2) / edges[k]) * 100 + '%',
      '--date-y': ((178 - 84) / (edges[k] - 84)) * 100 + '%',
    };
    for (const [key, v] of Object.entries(vars)) el.style.setProperty(key, v);
    el.innerHTML = `
      <button class="band-hit" type="button" aria-expanded="false" aria-controls="pj-${p.id}">
        <img class="band-thumb" src="${esc(p.thumb || p.cover)}" alt="" loading="lazy" />
        <span class="band-title"><span class="band-name">${esc(p.title)}</span><span class="band-sub"><span class="band-label">${esc(P(p, 'label'))}</span><span class="band-go" aria-hidden="true">${esc(T('View project'))} <i>→</i></span></span></span><span class="band-date">${esc(p.date)}</span>
      </button>
      <div class="band-panel" id="pj-${p.id}" role="region" aria-label="${esc(p.title)}"></div>`;
    return el;
  });
  // Date order in the page, so Tab walks the bands oldest to newest (stacking comes from --z).
  bands.forEach(b => mw.insertBefore(b, scan));

  // ── Contact + resume on the maroon field ──
  const info = mw.querySelector('.mw-info');
  function drawInfo() {
    info.querySelector('.mw-info-role').innerHTML = `${esc(I18N.es ? T('siteRole') : SITE.role)}<br>${esc(I18N.es ? T('studio') : SITE.studio)}`;
    const rows = [
      ['Email', `<a href="mailto:${esc(SITE.email)}" target="_blank" rel="noopener">${esc(SITE.email)}</a>`],
      handle && ['Instagram', `<a href="${esc(SITE.instagramUrl)}" target="_blank" rel="noopener">@${esc(handle)}</a>`],
      SITE.substackUrl && ['Substack', `<a href="${esc(SITE.substackUrl)}" target="_blank" rel="noopener">${esc(SITE.substackUrl.replace(/^https?:\/\/|\/$/g, ''))}</a>`],
      SITE.location && ['Based in', esc(SITE.location)],
    ].filter(Boolean);
    info.querySelector('.mw-info-list').innerHTML = rows.map(([t, v]) => `<div><dt>${T(t)}</dt><dd>${v}</dd></div>`).join('');
  }
  const handle = (SITE.instagramUrl.match(/instagram\.com\/([^/?#]+)/) || [])[1];
  drawInfo();

  // ── First screen: the big frame shows a project's cover (FACE A by default) ──
  // Hovering or focusing a band swaps the cover; clicking the cover opens that project.
  const cover = mw.querySelector('.mw-cover');
  const DEFAULT_COVER = projects.some(p => p.id === 'pedro') ? 'pedro' : projects[0].id;
  let shown = null;
  cover.innerHTML = `<button class="mw-cover-btn" type="button"><span class="mw-cover-stack">${projects.map(p =>
    `<img src="${esc(p.thumb || p.cover)}" alt="" data-id="${esc(p.id)}" />`).join('')}</span></button>`;
  const coverBtn = cover.querySelector('.mw-cover-btn');
  function showCover(id) {
    const p = projects.find(x => x.id === id);
    if (!p || shown === id) return;
    shown = id;
    cover.style.setProperty('--cc', p.color);
    cover.querySelectorAll('img').forEach(im => im.classList.toggle('is-on', im.dataset.id === id));
    bands.forEach(b => b.classList.toggle('is-shown', b.dataset.id === id)); // its band says "View project →"
    coverBtn.setAttribute('aria-label', `${T('Open')} ${p.title}, ${P(p, 'label')}`);
  }
  showCover(DEFAULT_COVER);
  mw.addEventListener('pointerover', e => { const b = e.target.closest('.band'); if (b && !mw.classList.contains('is-open')) showCover(b.dataset.id); });
  mw.addEventListener('focusin', e => { const b = e.target.closest('.band-hit'); if (b && !mw.classList.contains('is-open')) showCover(b.closest('.band').dataset.id); });
  coverBtn.addEventListener('click', () => open(shown));
  // ── Intro: each band pours in like an 80s rainbow ribbon, in date order. It runs down its
  // column, turns the corner and sweeps left along its row; the title and date appear as the
  // colour reaches them (they live inside the band, so the same mask uncovers them).
  // Phones get the same idea on their stacked rows: each one sweeps in from the side.
  function intro() {
    const done = () => mw.classList.remove('loading');
    if (reduce || typeof Element.prototype.animate !== 'function') return done();
    const pct = (v, total) => (v / total) * 100 + '%';
    let last = null;
    bands.forEach((b, k) => {
      const W = edges[k], H = edges[k] - 84;              // the band's box, in Figma units
      const cl = (k ? edges[k - 1] : 506), rt = tops[k] - 84; // where its column and row start
      const X = v => pct(v, W), Y = v => pct(v, H), B = '-30%';
      const poly = pts => `polygon(${pts.map(([x, y]) => `${x} ${y}`).join(', ')})`;
      const frames = PHONE.matches
        ? [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }]
        : [
            // down the column…
            { clipPath: poly([[X(cl), B], [X(W), B], [X(W), '0%'], [X(cl), '0%'], [X(cl), '0%'], [X(cl), '0%']]), offset: 0 },
            { clipPath: poly([[X(cl), B], [X(W), B], [X(W), Y(rt)], [X(cl), Y(rt)], [X(cl), Y(rt)], [X(cl), Y(rt)]]), offset: rt / (H + cl) },
            { clipPath: poly([[X(cl), B], [X(W), B], [X(W), '100%'], [X(cl), '100%'], [X(cl), Y(rt)], [X(cl), Y(rt)]]), offset: H / (H + cl) },
            // …round the corner and left along the row
            { clipPath: poly([[X(cl), B], [X(W), B], [X(W), '100%'], [B, '100%'], [B, Y(rt)], [X(cl), Y(rt)]]), offset: 1 },
          ];
      last = b.animate(frames, { duration: PHONE.matches ? 520 : 1150, delay: 120 + k * (PHONE.matches ? 110 : 170), easing: 'cubic-bezier(.55, 0, .25, 1)', fill: 'backwards' });
    });
    if (last) last.finished.then(done, done); else done();
  }
  intro();

  // The band's visible L (its colour minus the inner bands' corner), as a clip in its own box.
  // Opening grows that L into the full page; closing shrinks it back, so nothing pops on top.
  function lShape(k) {
    const W = edges[k], H = edges[k] - 84, cl = k ? edges[k - 1] : 506, rt = tops[k] - 84, B = '-30%';
    const X = v => (v / W) * 100 + '%', Y = v => (v / H) * 100 + '%';
    return { l: `polygon(${X(cl)} ${B}, 100% ${B}, 100% 100%, ${B} 100%, ${B} ${Y(rt)}, ${X(cl)} ${Y(rt)})`,
             full: `polygon(${B} ${B}, 100% ${B}, 100% 100%, ${B} 100%, ${B} ${B}, ${B} ${B})` };
  }
  const EASE = 'cubic-bezier(.7, 0, .2, 1)'; // same as --ease, so the clip and the bands move as one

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
  const sizeOf = p => [p.pages ? `${p.pages} ${T('pages')}` : '', p.pdfSize || ''].filter(Boolean).join(' · ');
  const altOf = (im, p) => P(im, 'alt') || P(im, 'caption') || p.title;
  function build(p, k) {
    const isEvent = p.kind === 'event', isMerch = p.kind === 'merch', isMag = !isEvent && !isMerch, locked = !!p.locked;
    const facts = [['DATE', p.date], ['FORMAT', P(p, 'format')]].filter(([, v]) => v);
    // Photo tiles for a gallery; empty lists show labelled placeholders.
    const tiles = (list, label, count, base) => (list || []).length
      ? list.map((im, i) => P(im, 'note')
        ? `<div class="pj-note reveal" style="--d:${base + i * 0.1}s"><p>${esc(P(im, 'note'))}</p></div>`
        : locked && !im.unlocked
        ? `<figure class="reveal is-locked" style="--d:${base + i * 0.1}s"><img src="${esc(im.src)}" alt="" loading="lazy" /><span class="lock-badge">${LOCK}</span></figure>`
        : `<figure class="reveal" style="--d:${base + i * 0.1}s" tabindex="0" role="button" aria-label="${esc(T('View larger'))}: ${esc(altOf(im, p))}"><img src="${esc(im.src)}"${im.hq ? ` data-hq="${esc(im.hq)}"` : ''} alt="${esc(altOf(im, p))}" loading="lazy" decoding="async"${im.focus ? ` style="object-position:${esc(im.focus)}"` : ''} />${P(im, 'caption') ? `<figcaption>${esc(P(im, 'caption'))}</figcaption>` : ''}</figure>`).join('')
      : Array.from({ length: count }, (_, i) => `<div class="placeholder reveal" style="--d:${base + i * 0.1}s">${T(label)} 0${i + 1}<small>assets/work/${esc(p.id)}/</small></div>`).join('');
    const next = projects[(k + 1) % n];
    const edition = p.edition || p.pdf;
    const did = P(p, 'did');
    const coverAlt = (I18N.es && p.coverAltEs) || p.coverAlt || `${T(isEvent ? 'Poster' : isMerch ? 'Campaign photo' : 'Cover')}: ${p.title}`;
    // Audience / Idea / Result (events and merch); blank answers stay hidden.
    const air = p.air ? [['AUDIENCE', 'audience'], ['IDEA', 'idea'], ['RESULT', 'result']]
      .map(([t, f]) => [t, (I18N.es && p.es && p.es.air && p.es.air[f]) || p.air[f]]).filter(([, v]) => v) : [];
    // Process strip: single images or before/after pairs. Hidden while empty.
    const proc = (p.process || []).filter(x => x.src || (x.before && x.after));
    const procHtml = proc.map((x, i) => x.before
      ? `<figure class="pj-proc-pair reveal" style="--d:${0.1 * i}s"><div class="pj-proc-ba">
          <div><img src="${esc(x.before)}" alt="${esc(T('Before'))}: ${esc(altOf(x, p))}" loading="lazy" /><span>${T('BEFORE')}</span></div>
          <div><img src="${esc(x.after)}" alt="${esc(T('After'))}: ${esc(altOf(x, p))}" loading="lazy" /><span>${T('AFTER')}</span></div>
        </div>${P(x, 'caption') ? `<figcaption>${esc(P(x, 'caption'))}</figcaption>` : ''}</figure>`
      : `<figure class="reveal" style="--d:${0.1 * i}s"><img src="${esc(x.src)}" alt="${esc(altOf(x, p))}" loading="lazy" />${P(x, 'caption') ? `<figcaption>${esc(P(x, 'caption'))}</figcaption>` : ''}</figure>`).join('');
    const shootHead = isEvent ? T('PHOTOS') : isMerch ? T('THE SHOOT') : T('BEHIND THE SCENES');
    return `
      <article class="pj">
        <div class="pj-top reveal" style="--d:.05s"><span class="pj-prefs-slot"></span><button class="pj-btn" type="button" data-close>${arrow('left')}${T('ALL WORK')}</button></div>
        <header class="pj-head reveal" style="--d:.1s">
          <p class="pj-tag">${esc(P(p, 'tag'))}</p>
          <h2 class="pj-title">${esc(p.title)}</h2>
          <p class="pj-date">${esc(p.date)}</p>
          <p class="pj-label">${esc(P(p, 'label'))}</p>
        </header>
        <div class="pj-drop"><div>
          <div class="pj-intro">
            ${locked
              ? `<p class="pj-summary pj-locked-soon reveal" style="--d:.25s">${LOCK}${T('COMING SOON')}</p>`
              : `<p class="pj-summary reveal" style="--d:.25s">${esc(P(p, 'summary'))}</p>`}
            <dl class="pj-facts reveal" style="--d:.35s">${facts.map(([t, v]) => `<div><dt>${esc(T(t))}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
          </div>
          ${p.cover ? `<section class="pj-section pj-lead reveal" style="--d:.45s">
            <h3 class="sr-only">${esc(T(isEvent ? 'POSTER' : isMerch ? 'THE BAG' : 'THE COVER'))}</h3>
            <div class="pj-cover">
              <figure class="pj-cover-art pj-gallery-one" tabindex="0" role="button" aria-label="${esc(T('View larger'))}: ${esc(coverAlt)}">
                <img src="${esc(p.cover)}" alt="${esc(coverAlt)}" />
              </figure>
              ${did ? `<div class="pj-did"><h3>${T('WHAT I DID')}</h3><p>${esc(did)}</p></div>` : ''}
            </div>
          </section>` : ''}
          ${air.length ? `<section class="pj-section reveal" style="--d:.5s"><dl class="pj-air">${air.map(([t, v]) => `<div><dt>${esc(T(t))}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></section>` : ''}
          ${(p.inside || []).length ? `<section class="pj-section">
            <h3 class="reveal" style="--d:.5s">${T('INSIDE THE ISSUE')}</h3>
            <div class="pj-gallery pj-inside">${tiles(p.inside, 'SPREAD', 0, 0.55)}</div>
          </section>` : ''}
          ${isMag && edition ? `<section class="pj-section pj-edition reveal" style="--d:.5s">
            <a class="pj-btn pj-btn-big" href="${esc(edition)}" target="_blank" rel="noopener">${T('Read the full edition')}${arrow('ne')}</a>
            ${sizeOf(p) ? `<span class="pj-edition-meta">PDF · ${esc(sizeOf(p))}</span>` : ''}
          </section>` : ''}
          ${locked || !(p.site || []).length ? '' : `<section class="pj-section">
            <h3 class="reveal" style="--d:.55s">${esc(T('THE CODE CAMPAIGN & WEBSITES'))}</h3>
            <div class="pj-gallery pj-gallery-site">${tiles(p.site, 'SCREEN', 1, 0.6)}</div>
          </section>`}
          ${p.video ? `<section class="pj-section pj-video reveal" style="--d:.5s"><h3>${T(isEvent ? 'THE NIGHT' : 'MOTION')}</h3><video src="${esc(p.video)}" controls playsinline preload="metadata"></video></section>` : ''}
          ${proc.length ? `<section class="pj-section"><h3 class="reveal" style="--d:.5s">${T('PROCESS')}</h3><div class="pj-process">${procHtml}</div></section>` : ''}
          ${(p.images || []).length ? `<section class="pj-section">
            <h3 class="reveal" style="--d:.5s">${shootHead}${p.shootCredit ? `<span class="pj-h-credit">${T('Photography by')} ${esc(p.shootCredit)}</span>` : ''}</h3>
            <div class="pj-gallery">${tiles(p.images, 'IMAGE', 4, 0.55)}</div>
          </section>` : ''}
          ${locked || !(p.promo || []).length ? '' : `<section class="pj-section">
            <h3 class="reveal" style="--d:.55s">${esc(T('INSTAGRAM & PROMO'))}</h3>
            <div class="pj-gallery pj-gallery-ig${p.promoRatio === 'auto' ? ' is-natural' : ''}" style="--cols:${p.promoCols || Math.min(3, (p.promo || []).length || 3)}${p.promoRatio && p.promoRatio !== 'auto' ? `;--ar:${esc(p.promoRatio)}` : ''}">${tiles(p.promo, 'POST', 3, 0.6)}</div>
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

  // ── EN / ES + accessibility switches ──
  // On the first screen they float in the corner; inside a project they move into its top row
  // (next to "All work") so they never cover the project's text.
  const prefsHome = () => document.querySelector('.site-prefs');
  PHONE.addEventListener('change', () => { if (!active) dockPrefs(null); });
  function dockPrefs(panel) {
    const prefs = prefsHome();
    if (!prefs) return;
    const slot = panel ? panel.querySelector('.pj-prefs-slot')
      : mw.querySelector(PHONE.matches ? '.mw-info' : '.mw-header'); // phones: under the resume buttons; desktop: in the header bar
    if (slot) { slot.appendChild(prefs); prefs.classList.add('is-docked'); }
    else if (prefs.parentElement !== document.body) { document.body.appendChild(prefs); prefs.classList.remove('is-docked'); }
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
    if (!panel.dataset.built) { dockPrefs(null); panel.innerHTML = build(projects[k], k); panel.dataset.built = '1'; }
    dockPrefs(panel);
    panel.scrollTop = 0;
    // The other bands become tabs on the right, in date order.
    const others = bands.filter(b => b !== band);
    others.forEach((b, i) => b.style.setProperty('--tab', String(others.length - i)));
    mw.style.setProperty('--ntabs', String(others.length));
    resetParallax();
    if (!switching && !instant && !reduce && !PHONE.matches) {
      const L = lShape(k);
      band.animate([{ clipPath: L.l }, { clipPath: L.full }], { duration: MOVE, easing: EASE });
    }
    mw.classList.add('is-open');
    band.classList.add('is-active');
    band.querySelector('.band-hit').setAttribute('aria-expanded', 'true');
    document.title = `${projects[k].title} · ${window.SITE.name}`;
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
    band.classList.remove('is-dropped');
    dockPrefs(null);
    showCover(band.dataset.id);
    band.querySelectorAll('video').forEach(v => v.pause());
    setTimeout(() => {
      // Stay on top while shrinking back, so the push runs cleanly in reverse.
      band.classList.add('is-leaving');
      mw.classList.add('is-settling');
      let shrink = null;
      if (!reduce && !PHONE.matches) {
        const L = lShape(bands.indexOf(band));
        shrink = band.animate([{ clipPath: L.full }, { clipPath: L.l }], { duration: MOVE, easing: EASE, fill: 'forwards' });
      }
      setTimeout(() => { band.classList.remove('is-leaving'); mw.classList.remove('is-settling'); if (shrink) shrink.cancel(); }, reduce ? 0 : MOVE + 50);
      mw.classList.remove('is-open');
      band.classList.remove('is-active');
      band.querySelector('.band-hit').setAttribute('aria-expanded', 'false');
      band.querySelector('.band-hit').focus({ preventScroll: true });
    }, reduce ? 0 : 280);
    active = null;
    document.title = `${T('My Work')} · ${window.SITE.name}`;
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
    const one = e.target.closest('.pj-gallery-one');
    if (one) return openLightbox([one], one);
    const fig = e.target.closest('.pj-gallery figure:not(.is-locked)');
    if (fig) openLightbox([...fig.parentElement.querySelectorAll('figure:not(.is-locked)')], fig);
  });

  // ── Lightbox: click a gallery photo to see it big, flip with ← / → ──
  const lb = document.createElement('div');
  lb.className = 'lb';
  lb.hidden = true;
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', T('Photo viewer'));
  lb.innerHTML = `
    <button class="lb-btn lb-close" type="button" aria-label="Close">${T('CLOSE')}</button>
    <button class="lb-btn lb-prev" type="button" aria-label="Previous photo">${arrow('left')}</button>
    <figure class="lb-stage"><div class="lb-view"><img alt="" draggable="false" /></div><figcaption><span class="lb-cap"></span><span class="lb-count"></span><span class="lb-zoom-hint"></span></figcaption></figure>
    <button class="lb-btn lb-next" type="button" aria-label="Next photo">${arrow('right')}</button>`;
  document.body.appendChild(lb);
  let lbItems = [], lbAt = 0, lbReturn = null;
  function openLightbox(figs, fig) {
    lbItems = figs.map(f => ({ src: f.querySelector('img').dataset.hq || f.querySelector('img').src, alt: f.querySelector('img').alt, cap: f.querySelector('figcaption')?.textContent || '' }));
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
    zoomReset();
    img.classList.remove('is-in');
    img.onload = () => img.classList.add('is-in');
    img.src = it.src;
    img.alt = it.alt;
    if (img.complete) img.classList.add('is-in');
    lb.querySelector('.lb-cap').textContent = it.cap;
    lb.querySelector('.lb-count').textContent = `${String(lbAt + 1).padStart(2, '0')} / ${String(lbItems.length).padStart(2, '0')}`;
    lb.querySelector('.lb-zoom-hint').textContent = T(matchMedia('(hover: none)').matches ? 'Pinch to zoom' : 'Click or scroll to zoom');
  }

  // Zoom: click (or tap) to zoom in where you point, scroll or pinch to zoom, drag to look around.
  const lbImg = lb.querySelector('.lb-stage img');
  const Z = { s: 1, x: 0, y: 0, MAX: 5 };
  const ptrs = new Map();
  let drag = null, pinch = null, moved = false;
  function zoomApply() {
    lb.classList.toggle('is-zoomed', Z.s > 1.01);
    lbImg.style.transform = Z.s > 1.01 ? `translate(${Z.x}px, ${Z.y}px) scale(${Z.s})` : '';
  }
  function zoomReset() { Z.s = 1; Z.x = 0; Z.y = 0; zoomApply(); }
  function zoomAt(cx, cy, ns) {
    ns = Math.min(Z.MAX, Math.max(1, ns));
    if (ns <= 1.01) return zoomReset();
    // Keep the point under the cursor still: work in the image's own (unscaled) coordinates.
    const r = lbImg.getBoundingClientRect();
    const lx = (cx - r.left) / Z.s, ly = (cy - r.top) / Z.s;
    Z.x += lx * (Z.s - ns); Z.y += ly * (Z.s - ns); Z.s = ns;
    zoomApply();
  }
  lbImg.addEventListener('wheel', e => {
    e.preventDefault();
    zoomAt(e.clientX, e.clientY, Z.s * Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0025)));
  }, { passive: false });
  lbImg.addEventListener('pointerdown', e => {
    lbImg.setPointerCapture(e.pointerId);
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    moved = false;
    if (ptrs.size === 2) {
      const [a, b] = [...ptrs.values()];
      pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), s: Z.s };
      drag = null;
    } else drag = { x: e.clientX, y: e.clientY };
    lb.classList.add('is-dragging');
  });
  lbImg.addEventListener('pointermove', e => {
    if (!ptrs.has(e.pointerId)) return;
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && ptrs.size === 2) {
      const [a, b] = [...ptrs.values()];
      zoomAt((a.x + b.x) / 2, (a.y + b.y) / 2, pinch.s * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d);
      moved = true;
    } else if (drag && Z.s > 1.01) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 3) moved = true;
      Z.x += dx; Z.y += dy; drag = { x: e.clientX, y: e.clientY };
      zoomApply();
    }
  });
  const lbUp = e => {
    ptrs.delete(e.pointerId);
    if (ptrs.size < 2) pinch = null;
    if (!ptrs.size) { drag = null; lb.classList.remove('is-dragging'); }
  };
  lbImg.addEventListener('pointerup', lbUp);
  lbImg.addEventListener('pointercancel', lbUp);
  lbImg.addEventListener('click', e => {
    if (moved) return;
    if (Z.s > 1.01) zoomReset(); else zoomAt(e.clientX, e.clientY, 2.5);
  });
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
      if (e.key === 'Escape') { if (Z.s > 1.01) zoomReset(); else closeLightbox(); }
      else if (e.key === '+' || e.key === '=') { const r = lbImg.getBoundingClientRect(); zoomAt(r.left + r.width / 2, r.top + r.height / 2, Z.s * 1.5); }
      else if (e.key === '-') { const r = lbImg.getBoundingClientRect(); zoomAt(r.left + r.width / 2, r.top + r.height / 2, Z.s / 1.5); }
      else if (e.key === 'ArrowRight') showLightbox(lbAt + 1);
      else if (e.key === 'ArrowLeft') showLightbox(lbAt - 1);
      return;
    }
    if (!active) return;
    const f = document.activeElement && document.activeElement.closest && document.activeElement.closest('.pj-gallery figure, .pj-gallery-one');
    if (f && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); return openLightbox(f.classList.contains('pj-gallery-one') ? [f] : [...f.parentElement.querySelectorAll('figure:not(.is-locked)')], f); }
    if (e.key === 'Escape') return close();
    const mag = active.classList.contains('is-dropped') && active.querySelector('.mag[data-pdf]:not([data-pdf=""])');
    if (mag && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) flip(mag, e.key === 'ArrowRight' ? 1 : -1);
  });
  // Switching EN / ES: redraw the info block and the open project; others rebuild when opened.
  I18N.on(() => {
    drawInfo();
    dockPrefs(null);
    bands.forEach((b, k) => { b.querySelector('.band-label').textContent = P(projects[k], 'label'); b.querySelector('.band-go').firstChild.textContent = T('View project') + ' '; });
    { const id = shown; shown = null; showCover(id); }
    lb.querySelector('.lb-close').textContent = T('CLOSE');
    bands.forEach(b => { const pnl = b.querySelector('.band-panel'); if (b !== active) { delete pnl.dataset.built; pnl.innerHTML = ''; } });
    if (active) {
      const k = bands.indexOf(active), pnl = active.querySelector('.band-panel'), top = pnl.scrollTop;
      pnl.innerHTML = build(projects[k], k);
      dockPrefs(pnl);
      pnl.scrollTop = top;
      loadMag(active.querySelector('.mag'));
    } else document.title = `${T('My Work')} · ${window.SITE.name}`;
  });
  if (I18N.es) document.title = `${T('My Work')} · ${window.SITE.name}`;

  window.addEventListener('popstate', () => {
    const id = location.hash.slice(1);
    id ? open(id, { push: false }) : close({ push: false });
  });
  if (location.hash.length > 1) setTimeout(() => open(location.hash.slice(1), { push: false }), 300);
  else dockPrefs(null);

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
