/* Builds the page from content.js and runs the interactions. */
(function () {
  'use strict';
  const D = window.CONTENT, $ = s => document.querySelector(s);
  const edit = new URLSearchParams(location.search).has('edit');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, narrow = matchMedia('(max-width: 900px)');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const slot = (v, hint) => v ? esc(v) : edit ? `<span class="todo">Add: ${esc(hint)}</span>` : '';

  /* ---------- content ---------- */
  $('#intro').textContent = D.intro;
  $('#statement').innerHTML = D.statement.split(' ').map(w => `<span>${esc(w)}</span>`).join(' ');
  $('#numbers').innerHTML = D.numbers.map(n => `<div><dt>${esc(n.label)}</dt><dd>${esc(n.value)}</dd></div>`).join('');

  $('#jobs').innerHTML = D.experience.map((j, i) => {
    const col = (t, v, h, c) => { const x = slot(v, h); return x ? `<div class="${c || ''}"><h4>${t}</h4><p>${x}</p></div>` : ''; };
    return `<li class="job"><h3><button type="button" aria-expanded="false" aria-controls="job${i}">
      <span class="when">${esc(j.dates)}</span><span class="co">${esc(j.company)}</span>
      <span class="ti">${esc(j.title)}<small>${slot(j.place, 'location')}</small></span><i class="pm" aria-hidden="true"></i></button></h3>
      <div class="body" id="job${i}"><div><div class="in"><p class="focus">${esc(j.focus)}</p>
      ${col('What I did', j.did, 'what the work was')}${col('Role I played', j.role, 'what you owned')}${col('Impact I made', j.impact, 'a result with a number', 'hit')}</div></div></div></li>`;
  }).join('');
  const jobs = [...document.querySelectorAll('.job')], all = $('#expandAll');
  const openJob = (el, v) => { el.classList.toggle('open', v); el.querySelector('button').setAttribute('aria-expanded', v); };
  const syncAll = () => { const v = jobs.every(j => j.classList.contains('open')); all.textContent = v ? 'Close all roles' : 'Open all roles'; all.setAttribute('aria-expanded', v); };
  jobs.forEach((el, i) => { el.querySelector('button').addEventListener('click', () => { openJob(el, !el.classList.contains('open')); syncAll(); }); openJob(el, edit || i === D.experience.findIndex(j => j.did && j.role && j.impact)); });
  all.addEventListener('click', () => { const v = !jobs.every(j => j.classList.contains('open')); jobs.forEach(j => openJob(j, v)); syncAll(); }); syncAll();

  $('#leadership').innerHTML = D.leadership.map(l => `<li><div><b>${esc(l.title)}</b>${esc(l.org)}</div><span>${slot(l.note, 'one line on what you did')}</span></li>`).join('');
  const E = D.education;
  $('#education').innerHTML = `<div><div><b>${esc(E.school)}</b>${esc(E.degree)}</div><span>${slot(E.extra, 'a program or award')}</span></div><div><b>Tools</b><span>${D.tools.map(esc).join(', ')}</span></div>`;

  /* Trophy cards: each one gets its own rally drawn behind the result. */
  const rallyArt = seed => {
    let r = seed * 9301 + 49297; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
    let x = 30 + rnd() * 60, dir = 1, d = `M${x} 250`;
    for (let i = 0; i < 7; i++) {
      const nx = dir > 0 ? 270 + rnd() * 90 : 40 + rnd() * 90, h = 60 + rnd() * 190, end = dir > 0 ? 385 : 15, ey = 200 - rnd() * 50;
      d += `Q${(x + nx) / 2} ${250 - h} ${nx} 250Q${(nx + end) / 2} ${ey - 40} ${end} ${ey}`; x = end; dir = -dir;
    }
    return `<svg viewBox="0 50 400 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-opacity=".32" stroke-width="1.6"/><path d="M14 251H386M200 251V222" stroke="currentColor" stroke-width="3" stroke-opacity=".75"/></svg>`;
  };
  $('#shelf').innerHTML = D.trophies.map((t, i) => `<li class="card ${esc(t.color)} cut-${['br', 'tl', 'tr'][i % 3]}">
    ${t.photo ? `<img src="${esc(t.photo)}" alt="" loading="lazy">` : rallyArt(i + 3)}
    <div><span>${esc(t.event)}</span><span>${slot(t.year, 'year')}</span></div>
    <div class="foot2" style="display:block"><h3 class="display">${esc(t.result)}</h3><p>${esc(t.where)}</p></div></li>`).join('');

  const mail = $('#mail'); mail.textContent = D.email; mail.href = 'mailto:' + D.email; $('#li').href = D.linkedin;
  if (D.resume) { $('#cv').href = D.resume; $('#cv').hidden = false; }
  $('#yr').textContent = new Date().getFullYear();
  $('#copy').addEventListener('click', async e => {
    const b = e.currentTarget; let ok = false;
    try { await navigator.clipboard.writeText(D.email); ok = true; } catch (_) {
      const t = document.createElement('textarea'); t.value = D.email; document.body.append(t); t.select(); try { ok = document.execCommand('copy'); } catch (_) { /* blocked */ } t.remove();
    }
    b.textContent = ok ? 'Email copied' : 'Select the address to copy it'; setTimeout(() => { b.textContent = 'Copy email'; }, 2200);
  });

  /* ---------- scrolling ---------- */
  let lenis = null;
  if (!still && window.VENDOR && VENDOR.Lenis) { lenis = new VENDOR.Lenis({ lerp: .11 }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  const go = el => {
    const y = el.id === 'top' ? 0 : el.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0);
    if (lenis) lenis.scrollTo(y, { duration: 1.3, force: true }); else window.scrollTo(0, y);
  };
  const menu = $('#menu');
  const closeMenu = () => { if (menu.open) menu.close(); };
  $('#menuBtn').addEventListener('click', () => { menu.showModal(); if (lenis) lenis.stop(); });
  menu.addEventListener('close', () => { if (lenis) lenis.start(); });
  $('#menuClose').addEventListener('click', closeMenu);
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return; const el = document.querySelector(a.getAttribute('href')); if (!el) return;
    e.preventDefault(); closeMenu(); go(el); history.replaceState(null, '', a.getAttribute('href'));
    el.setAttribute('tabindex', '-1'); el.style.outline = 'none'; el.focus({ preventScroll: true });
  });

  const words = [...document.querySelectorAll('.scrub span')], tro = $('#trophies'), shelf = $('#shelf'), heroEl = $('.hero');
  let hero = null, over = 0;
  const measure = () => { over = Math.max(0, shelf.scrollWidth - innerWidth); tro.style.height = narrow.matches || still ? '' : `${innerHeight + over}px`; onScroll(); };
  function onScroll() {
    const vh = innerHeight;
    if (hero) hero.scroll(Math.min(1, Math.max(0, scrollY / heroEl.offsetHeight)));
    if (!still) {
      const r = $('#statement').getBoundingClientRect(), p = (vh * .82 - r.top) / (r.height + vh * .3);
      words.forEach((w, i) => w.style.setProperty('--on', Math.min(1, Math.max(0, p * (words.length + 4) - i)).toFixed(2)));
      if (!narrow.matches) { const q = Math.min(1, Math.max(0, -tro.getBoundingClientRect().top / (over || 1))); shelf.style.transform = `translate3d(${-q * over}px,0,0)`; }
    }
  }
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', measure); narrow.addEventListener('change', measure);
  if (document.fonts) document.fonts.ready.then(measure); measure();
  /* Keyboard users can step along the shelf with the arrow keys. */
  shelf.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); if (narrow.matches || still) shelf.scrollBy({ left: d * 320 }); else window.scrollBy(0, d * 420); });

  /* ---------- 3D ---------- */
  const boot = () => {
    try { hero = TABLE.hero($('#heroCanvas'), still); window.__hero = hero; } catch (e) { heroEl.style.background = 'url(assets/share.jpg) center/cover'; $('#heroCanvas').hidden = true; }
    let g = null; const play = $('.play'), card = $('#playCard'), call = $('#call');
    const ui = {
      message: m => { call.textContent = m; },
      score: (a, b) => { $('#sYou').textContent = a; $('#sSite').textContent = b; },
      over: (won, s, best) => {
        call.textContent = ''; play.classList.remove('on'); card.hidden = false; $('#tools').hidden = true;
        $('#playTitle').innerHTML = won ? 'You <span class="line-text">win</span>' : 'Site <span class="line-text">wins</span>';
        $('#playText').textContent = `Final score ${s[0]}–${s[1]}. Longest rally: ${best} ${best === 1 ? 'shot' : 'shots'}. ` + (won ? 'Try a tougher opponent, or challenge Kylie in person.' : 'Meet the ball with the edge of your paddle to find the corners.');
        $('#start').textContent = 'Play again'; $('#start').focus({ preventScroll: true });
      }
    };
    try { g = TABLE.game($('#gameCanvas'), ui); window.__game = g; } catch (e) {
      $('#playText').textContent = 'The game needs WebGL, which this browser has turned off.'; $('#start').hidden = $('.levels').hidden = true; return;
    }
    $('#start').addEventListener('click', () => {
      card.hidden = true; $('#score').hidden = $('#tools').hidden = false; play.classList.add('on'); go(play);
      g.start(document.querySelector('[name=level]:checked').value); $('#gameCanvas').focus({ preventScroll: true });
    });
    $('#quit').addEventListener('click', () => {
      g.stop(); call.textContent = ''; $('#score').hidden = $('#tools').hidden = true; card.hidden = false; play.classList.remove('on'); $('#start').focus({ preventScroll: true });
    });
    $('#mute').addEventListener('click', e => { const m = e.currentTarget.getAttribute('aria-pressed') !== 'true'; e.currentTarget.setAttribute('aria-pressed', m); e.currentTarget.textContent = m ? 'Sound off' : 'Sound on'; g.mute(m); });
    onScroll();
  };
  /* The boards around the court use the display font, so wait for it briefly. */
  if (document.fonts) Promise.race([document.fonts.load('40px Anton'), new Promise(r => setTimeout(r, 1500))]).then(boot, boot); else boot();

  /* ---------- off the clock ---------- */
  const seen = (el, fn) => new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { o.disconnect(); fn(); } }, { threshold: .5 }).observe(el);
  function trace(path, dot, ms, place) {
    const len = path.getTotalLength(); cancelAnimationFrame(path._id); const t0 = performance.now();
    path.style.strokeDasharray = len;
    const f = now => { const k = still ? 1 : Math.min(1, (now - t0) / ms); path.style.strokeDashoffset = len * (1 - k); place(dot, path.getPointAtLength(len * k), path.getPointAtLength(Math.max(0, len * k - 6))); if (k < 1) path._id = requestAnimationFrame(f); };
    f(t0);
  }
  const ride = () => trace($('#carve'), $('#rider'), 3600, (d, p, q) => { const f = p.x < q.x ? -1 : 1; d.setAttribute('transform', `translate(${p.x} ${p.y - 12}) scale(${f} 1) rotate(${10})`); });
  ride(); seen($('#snow'), ride); $('#snow').addEventListener('pointerenter', ride);
  seen($('#pickle'), () => { $('#pickle').classList.add('go'); setTimeout(() => $('#pickle').classList.remove('go'), 3300); });

  const SPORTS = [
    { n: 'Golf', d: 'M40 192Q300-150 560 192Q590 168 616 192L640 194', p: 'M640 200V120L672 132 640 144', ms: 1700 },
    { n: 'Tennis', d: 'M40 120Q300 40 500 192Q580 110 670 130', p: 'M350 200V148M344 148H356', ms: 1100 },
    { n: 'Basketball', d: 'M150 130Q360-110 560 84L560 190', p: 'M536 84H584M584 200V40M541 84 548 118H572L579 84', ms: 1400 },
    { n: 'Track & Field (triple jump)', d: 'M30 192L170 192Q250 90 330 192Q395 120 455 192Q545 40 650 192', p: 'M170 192V206M650 200H690', ms: 2000 }
  ];
  $('#past').innerHTML = SPORTS.map((s, i) => `<button type="button" aria-pressed="false" data-i="${i}">${esc(s.n)}</button>`).join('');
  const pick = i => { const s = SPORTS[i]; $('#arc').setAttribute('d', s.d); $('#props').innerHTML = `<path d="${s.p}"/>`; document.querySelectorAll('#past button').forEach((b, k) => b.setAttribute('aria-pressed', k === i)); trace($('#arc'), $('#arcBall'), s.ms, (d, p) => { d.setAttribute('cx', p.x); d.setAttribute('cy', p.y); }); };
  $('#past').addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i); });
  pick(3); seen($('.past'), () => pick(3));

  const cycle = (btn, list, show) => { let i = 0; show(list[0]); btn.addEventListener('click', () => { i = (i + 1) % list.length; show(list[i]); }); };
  cycle($('#nextIt'), D.italian, p => { $('#it').textContent = p.it; $('#en').textContent = p.en; });
  cycle($('#nextPrompt'), D.prompts, p => { $('#prompt').textContent = p; });

  /* ---------- map ---------- */
  const W = window.WORLD, been = D.countries.filter(c => { if (W[c.country]) return true; console.warn(`Map: "${c.country}" is not a country name on the map. See the list in README.md.`); return false; });
  const nice = n => n === 'United States of America' ? 'United States' : n;
  const idx = new Map(been.map((c, i) => [c.country, i]));
  $('#world').innerHTML = Object.entries(W).map(([n, s]) => { const i = idx.get(n); return i == null ? `<path d="${s.d}"/>` : `<path class="been ${been[i].sample ? 'sample' : ''}" data-i="${i}" d="${s.d}"/>`; }).join('')
    + been.map((c, i) => { const [x, y] = W[c.country].c; return `<g class="pinp" data-i="${i}"><circle cx="${x}" cy="${y}" r="5"/><circle class="hitp" cx="${x}" cy="${y}" r="16"/></g>`; }).join('');
  $('#chips').innerHTML = been.map((c, i) => `<button type="button" aria-pressed="false" data-i="${i}">${esc(nice(c.country))}</button>`).join('');
  let cur = -1;
  const show = i => {
    if (i === cur) return; cur = i; const c = been[i];
    $('#place').innerHTML = `${c.photo ? `<img src="${esc(c.photo)}" alt="${esc(nice(c.country))}">` : ''}${c.sample ? '<small>Sample</small>' : ''}<h3>${esc(nice(c.country))}</h3><p>${esc(c.memory)}</p>${edit && !c.photo ? '<p><span class="todo" style="background:#fff;margin-top:10px">Add: a photo</span></p>' : ''}`;
    document.querySelectorAll('#travel [data-i]').forEach(e => { const on = +e.dataset.i === i; e.classList.toggle('sel', on); if (e.tagName === 'BUTTON') e.setAttribute('aria-pressed', on); });
  };
  const from = e => { const t = e.target.closest('[data-i]'); if (t) show(+t.dataset.i); };
  $('#world').addEventListener('pointerover', from); $('#world').addEventListener('click', from); $('#chips').addEventListener('click', from);
  const real = been.filter(c => !c.sample).length;
  $('#mapCount').textContent = been.some(c => c.sample) ? 'Pick a country to see a memory from it.' : `${real} ${real === 1 ? 'country' : 'countries'} so far. Pick one to see a memory from it.`;
  if (been.length) show(0); else $('#place').hidden = true;
})();
