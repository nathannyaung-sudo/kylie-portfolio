/* The 3D table: used for the live rally in the hero and for the playable game.
   Units are metres and the table is regulation size (2.74 x 1.525 x 0.76). */
(function () {
  'use strict';
  const V = window.VENDOR;
  const TOP = 0.76, HALF_L = 1.37, HALF_W = 0.7625, NET = 0.1525, R = 0.026, HIT = 1.55, G = 6.2;
  const C = { blue: '#1d57b8', red: '#d3202f', floor: '#a82a2c', ink: '#111210', wood: '#dcb47c', line: '#f7f8fb' };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const rand = (a, b) => a + Math.random() * (b - a);

  /* ---------- scene pieces ---------- */
  function topTexture() {
    const c = document.createElement('canvas'); c.width = 768; c.height = 1380;
    const g = c.getContext('2d');
    g.fillStyle = C.blue; g.fillRect(0, 0, 768, 1380);
    for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${Math.random() < .5 ? '255,255,255' : '0,0,0'},.022)`; g.fillRect(Math.random() * 768, Math.random() * 1380, 3, 3); }
    g.strokeStyle = C.line; g.lineWidth = 22; g.strokeRect(4, 4, 760, 1372);
    g.fillStyle = C.line; g.fillRect(382, 0, 4, 1380);
    const t = new V.CanvasTexture(c); t.colorSpace = V.SRGBColorSpace; t.anisotropy = 8; return t;
  }
  function netTexture() {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 96;
    const g = c.getContext('2d');
    g.strokeStyle = 'rgba(20,24,30,.8)'; g.lineWidth = 1.6;
    for (let x = 0; x <= 1024; x += 9) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 96); g.stroke(); }
    for (let y = 0; y <= 96; y += 9) { g.beginPath(); g.moveTo(0, y); g.lineTo(1024, y); g.stroke(); }
    g.fillStyle = '#fff'; g.fillRect(0, 0, 1024, 10);
    const t = new V.CanvasTexture(c); t.colorSpace = V.SRGBColorSpace; t.anisotropy = 8; return t;
  }
  function boardTexture(text) {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = C.ink; g.fillRect(0, 0, 1024, 256);
    g.fillStyle = '#f4f4f0'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '168px Anton, Impact, sans-serif'; g.fillText(text, 512, 140);
    const t = new V.CanvasTexture(c); t.colorSpace = V.SRGBColorSpace; t.anisotropy = 8; return t;
  }
  function paddle(faceColor) {
    const g = new V.Group();
    const head = (r, depth, color, z, rough) => {
      const s = new V.Shape();
      for (let i = 0; i <= 48; i++) {
        const a = -Math.PI / 2 + .42 + (i / 48) * (Math.PI * 2 - .84);
        const x = Math.cos(a) * r, y = Math.sin(a) * r * 1.05;
        i ? s.lineTo(x, y) : s.moveTo(x, y);
      }
      s.closePath();
      const m = new V.Mesh(new V.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 8 }),
        new V.MeshStandardMaterial({ color, roughness: rough }));
      m.position.z = z; m.castShadow = true; return m;
    };
    const other = faceColor === C.red ? '#17181a' : C.red;
    g.add(head(.1, .008, C.wood, -.004, .7), head(.097, .005, faceColor, .004, .55), head(.097, .005, other, -.009, .55));
    const h = new V.Mesh(new V.BoxGeometry(.03, .125, .026), new V.MeshStandardMaterial({ color: C.wood, roughness: .6 }));
    h.position.y = -.145; h.castShadow = true; g.add(h);
    const strip = new V.Mesh(new V.BoxGeometry(.008, .1, .0275), new V.MeshStandardMaterial({ color: C.blue, roughness: .6 }));
    strip.position.y = -.15; g.add(strip);
    g.scale.setScalar(1.45);
    return g;
  }

  function build(canvas, opts) {
    const renderer = new V.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: !!opts.preserve });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, opts.dpr || 1.75));
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = V.PCFShadowMap;
    renderer.toneMapping = V.ACESFilmicToneMapping; renderer.toneMappingExposure = opts.exposure || 1.05;
    const scene = new V.Scene(); scene.background = new V.Color('#1b0d0e'); scene.fog = new V.Fog('#1b0d0e', 6, 15);
    const camera = new V.PerspectiveCamera(36, 1, .05, 60);

    const floor = new V.Mesh(new V.PlaneGeometry(40, 40), new V.MeshStandardMaterial({ color: C.floor, roughness: .92 }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
    const lineM = new V.MeshStandardMaterial({ color: '#efe7e2', roughness: .9 });
    for (const [w, l, x, z] of [[.05, 11, -3.1, 0], [.05, 11, 3.1, 0], [6.25, .05, 0, -5.5], [6.25, .05, 0, 5.5]]) {
      const m = new V.Mesh(new V.PlaneGeometry(w, l), lineM); m.rotation.x = -Math.PI / 2; m.position.set(x, .004, z); m.receiveShadow = true; scene.add(m);
    }

    const table = new V.Group(); scene.add(table);
    const side = new V.MeshStandardMaterial({ color: '#123a7d', roughness: .6 });
    const topM = new V.MeshStandardMaterial({ map: topTexture(), roughness: .92 });
    const top = new V.Mesh(new V.BoxGeometry(HALF_W * 2, .035, HALF_L * 2), [side, side, topM, side, side, side]);
    top.position.y = TOP - .0175; top.castShadow = top.receiveShadow = true; table.add(top);
    const steel = new V.MeshStandardMaterial({ color: '#16181c', roughness: .45, metalness: .3 });
    for (const x of [-.58, .58]) for (const z of [-1, 1]) {
      const l = new V.Mesh(new V.BoxGeometry(.05, .72, .05), steel); l.position.set(x, .36, z * .95); l.castShadow = true; table.add(l);
    }
    for (const z of [-.95, .95]) { const b = new V.Mesh(new V.BoxGeometry(1.2, .04, .04), steel); b.position.set(0, .16, z); b.castShadow = true; table.add(b); }
    const net = new V.Mesh(new V.PlaneGeometry(1.83, NET), new V.MeshStandardMaterial({ map: netTexture(), transparent: true, side: V.DoubleSide, roughness: 1 }));
    net.position.set(0, TOP + NET / 2, 0); table.add(net);
    for (const x of [-.915, .915]) { const p = new V.Mesh(new V.BoxGeometry(.022, NET + .06, .022), steel); p.position.set(x, TOP + NET / 2 - .02, 0); p.castShadow = true; table.add(p); }

    const boards = new V.Group(); scene.add(boards);
    const bt = [boardTexture('KYLIE LAM'), boardTexture('TEAM USA'), boardTexture('YOUR SERVE')];
    const addBoard = (x, z, ry, i) => {
      const m = new V.Mesh(new V.BoxGeometry(2.3, .575, .04), [side, side, steel, steel, new V.MeshStandardMaterial({ map: bt[i % 3], roughness: .8 }), steel]);
      m.position.set(x, .2875, z); m.rotation.y = ry; m.castShadow = m.receiveShadow = true; boards.add(m);
    };
    [-4.8, -2.4, 0, 2.4, 4.8].forEach((x, i) => addBoard(x, -4.4, 0, i + 1));
    [-3, -.6, 1.8, 4.2].forEach((z, i) => { addBoard(-4.2, z, Math.PI / 2, i); addBoard(4.2, z, -Math.PI / 2, i + 1); });

    scene.add(new V.HemisphereLight('#ffe9d6', '#3a1512', opts.fill || 1.0));
    const sun = new V.DirectionalLight('#fff0dc', opts.key || 3.2);
    sun.position.set(...(opts.sun || [-4.5, 4.6, -3])); sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .01; sun.shadow.radius = 3;
    Object.assign(sun.shadow.camera, { left: -4.5, right: 4.5, top: 4.5, bottom: -4.5, near: .5, far: 16 }); scene.add(sun);

    const ball = new V.Mesh(new V.SphereGeometry(R, 24, 16), new V.MeshStandardMaterial({ color: '#ffffff', emissive: '#fff4e0', emissiveIntensity: .35, roughness: .4 }));
    ball.castShadow = true; scene.add(ball);
    const N = 16, trail = new V.InstancedMesh(new V.SphereGeometry(R * .8, 10, 8), new V.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .2, depthWrite: false }), N);
    trail.frustumCulled = false; scene.add(trail);
    const hist = [], dummy = new V.Object3D();

    const near = paddle(C.red), far = paddle('#17181a');
    near.position.set(.2, 1, HIT); far.position.set(-.2, 1, -HIT); scene.add(near, far);

    const st = { renderer, scene, camera, ball, trail, near, far, boards, sun, table };
    st.size = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
      renderer.setSize(w, h, false); camera.aspect = w / h; if (opts.frame) opts.frame(camera, w / h); camera.updateProjectionMatrix();
    };
    st.setTrail = () => {
      hist.unshift(ball.position.clone()); if (hist.length > N) hist.pop();
      for (let i = 0; i < N; i++) {
        const p = hist[Math.min(i, hist.length - 1)]; dummy.position.copy(p); dummy.scale.setScalar(ball.visible ? Math.max(.001, 1 - i / N) : .001); dummy.updateMatrix(); trail.setMatrixAt(i, dummy.matrix);
      }
      trail.instanceMatrix.needsUpdate = true;
    };
    st.clearTrail = () => { hist.length = 0; };
    st.dispose = () => renderer.dispose();
    new ResizeObserver(() => { st.size(); if (st.still) renderer.render(scene, camera); }).observe(canvas); st.size();
    return st;
  }

  /* ---------- ball flight: a list of ballistic segments ---------- */
  const at = (s, t) => ({ x: s.p.x + s.v.x * t, y: s.p.y + s.v.y * t - .5 * G * t * t, z: s.p.z + s.v.z * t });
  function toBounce(p, b, speed) {
    const y = TOP + R, d = Math.hypot(b.x - p.x, b.z - p.z);
    let T = Math.max(.2, d / speed), v;
    for (let i = 0; i < 60; i++, T *= 1.03) {
      v = { x: (b.x - p.x) / T, y: (y - p.y + .5 * G * T * T) / T, z: (b.z - p.z) / T };
      if (p.z * b.z > 0) break;                                   // stays on one side, no net to clear
      const tn = -p.z / v.z; if (p.y + v.y * tn - .5 * G * tn * tn > TOP + NET + R + .035) break;
    }
    return { p, v, T };
  }
  function afterBounce(s, b, hitZ) {
    const vz = s.v.z * .9, vx = s.v.x * .94, T = (hitZ - b.z) / vz;
    const down = Math.abs(s.v.y - G * s.T), need = (.17 + .5 * G * T * T) / T;
    return { p: { x: b.x, y: TOP + R, z: b.z }, v: { x: vx, y: Math.max(down * .82, need), z: vz }, T, bounced: true };
  }
  function shot(from, target, speed) {
    const a = toBounce(from, target, speed), b = afterBounce(a, target, Math.sign(target.z) * HIT);
    return [a, b];
  }
  /* A legal serve bounces on the server's own side first. */
  function serve(from, own, target, speed) {
    const a = toBounce(from, own, speed * .8), p = { x: own.x, y: TOP + R, z: own.z };
    const b = toBounce(p, target, speed); b.bounced = true;
    return [a, b, afterBounce(b, target, Math.sign(target.z) * HIT)];
  }
  const endOf = path => at(path[path.length - 1], path[path.length - 1].T);
  const duration = path => path.reduce((s, x) => s + x.T, 0);

  function posePaddle(m, side, x, y, swing) {
    m.position.set(x, y, side * (HIT + .06 - swing * .2));
    m.rotation.set(-.22 * side - swing * .25 * side, side > 0 ? 0 : Math.PI, clamp(x * .9, -.8, .8) * side);
  }

  /* ---------- hero: an endless rally ---------- */
  function hero(canvas, reduced) {
    const s = build(canvas, {
      sun: [-4.2, 3.6, -3.4], key: 3.6, fill: .85, dpr: 1.75,
      frame(cam, a) { cam.fov = a < .8 ? 48 : a < 1.3 ? 40 : 33; }
    });
    let from = { x: .25, y: 1.02, z: HIT }, side = -1, path, i, t, swN = 0, swF = 0;
    const pN = { x: .25, y: 1 }, pF = { x: -.2, y: 1 };
    const next = () => { path = shot(from, { x: rand(-.6, .6), z: side * rand(.7, 1.15) }, rand(3, 3.9)); i = 0; t = 0; };
    next();
    let mx = 0, my = 0, cx = 0, cy = 0, scroll = 0, clock = 0;
    window.addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
    function step(dt) {
      clock += dt; t += dt;
      while (t > path[i].T) {
        t -= path[i].T; i++;
        if (i >= path.length) { from = endOf(path); if (side > 0) swN = 1; else swF = 1; side = -side; next(); }
      }
      const b = at(path[i], t); s.ball.position.set(b.x, b.y, b.z);
      const e = endOf(path), mine = side > 0 ? pN : pF, rest = side > 0 ? pF : pN, k = 1 - Math.exp(-dt * 7);
      mine.x = lerp(mine.x, e.x, k); mine.y = lerp(mine.y, e.y, k); rest.x = lerp(rest.x, 0, k * .3); rest.y = lerp(rest.y, 1, k * .3);
      swN = Math.max(0, swN - dt * 3.5); swF = Math.max(0, swF - dt * 3.5);
      posePaddle(s.near, 1, pN.x, pN.y, Math.sin(swN * Math.PI)); posePaddle(s.far, -1, pF.x, pF.y, Math.sin(swF * Math.PI));
      s.setTrail();
      cx = lerp(cx, mx, dt * 2); cy = lerp(cy, my, dt * 2);
    }
    function cam() {
      const portrait = s.camera.aspect < 1;
      const a = -.62 + Math.sin(clock * .09) * .06 + cx * .16 + scroll * .5, d = (portrait ? 6.4 : 5.5) - scroll * 1.3, h = 3.5 - cy * .35 - scroll * 1.7;
      s.camera.position.set(Math.sin(-a) * d, h, Math.cos(a) * d);
      s.camera.lookAt(portrait ? 0 : -.45, portrait ? .1 : .3, portrait ? .5 : .25);
    }
    for (let k = 0; k < 50; k++) step(1 / 60);
    const api = loop(canvas, dt => { step(dt); cam(); s.renderer.render(s.scene, s.camera); }, reduced);
    if (reduced) { s.still = true; cam(); s.renderer.render(s.scene, s.camera); }
    api.scroll = v => { scroll = v; }; api.stage = s;
    return api;
  }

  /* Runs only while the canvas is on screen and the tab is visible. */
  function loop(canvas, fn, off) {
    let on = false, last = 0, id = 0;
    const tick = now => { id = requestAnimationFrame(tick); const dt = Math.min(.034, (now - last) / 1000 || 0); last = now; fn(dt); };
    const set = v => { if (off || v === on) return; on = v; cancelAnimationFrame(id); if (on) { last = performance.now(); id = requestAnimationFrame(tick); } };
    let seen = false; const sync = () => set(seen && !document.hidden);
    new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; sync(); }).observe(canvas);
    document.addEventListener('visibilitychange', sync);
    return { running: () => on };
  }

  /* ---------- the game ---------- */
  const LEVELS = {
    easy:   { ai: .62, speed: 2.8, ramp: .07, reach: .28, err: .24, spread: .44 },
    medium: { ai: .88, speed: 3.3, ramp: .11, reach: .25, err: .16, spread: .55 },
    hard:   { ai: 1.25, speed: 3.9, ramp: .13, reach: .22, err: .08, spread: .64 }
  };
  const TO = 5;

  function game(canvas, ui) {
    const s = build(canvas, {
      sun: [-2.2, 5.5, 1.2], key: 3.1, fill: 1.25, exposure: 1.1, dpr: 1.75,
      frame(cam, a) {
        const h = 2 * Math.atan(.5), v = 2 * Math.atan(Math.tan(h / 2) / Math.min(a, 1.45)); cam.fov = clamp(v * 180 / Math.PI, 38, 78);
        cam.position.set(0, a < .9 ? 2.35 : 1.95, 3.55); cam.lookAt(0, a < .9 ? .62 : .7, -.35);
      }
    });
    let L = LEVELS.medium, state = 'idle', score = [0, 0], path = null, i = 0, t = 0, side = 1, wait = 0, server = 1, rally = 0, best = 0, free = null;
    let px = 0, tx = 0, pv = 0, py = 1, ax = 0, ay = 1, aim = 0, swN = 0, swF = 0, keys = {}, paused = false;
    let ac = null, muted = false;
    const tock = (f, v) => {
      if (muted || !ac) return; const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime;
      o.type = 'triangle'; o.frequency.setValueAtTime(f, n); o.frequency.exponentialRampToValueAtTime(f * .55, n + .05);
      g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.0001, n + .07); o.connect(g).connect(ac.destination); o.start(n); o.stop(n + .08);
    };
    const speed = () => Math.min(L.speed + rally * L.ramp, L.speed + 1.6);
    const launch = (p, to) => { path = p; i = 0; t = 0; side = to; aim = endOf(p).x + rand(-.05, .05);
      if (to < 0 && Math.random() < L.err + rally * .008) aim += (Math.random() < .5 ? -1 : 1) * rand(.2, .4);   // the opponent misreads the spin
    };
    function toServe() {
      const n = score[0] + score[1]; server = Math.floor(n / 2) % 2 === 0 ? 1 : -1;
      state = 'serve'; wait = .95; rally = 0; free = null; path = null; s.clearTrail(); ui.message(server > 0 ? 'Your serve' : 'Site serves');
    }
    function point(who) {
      score[who]++; state = 'point'; wait = 1; ui.score(score[0], score[1]); best = Math.max(best, rally);
      ui.message(who === 0 ? (rally > 7 ? 'What a rally!' : 'Your point') : 'Point to the site');
      if (score[who] >= TO) { state = 'over'; ui.over(who === 0, score.slice(), best); }
    }
    function arrive() {
      const e = endOf(path), last = path[path.length - 1];
      if (side > 0) {                                             // at the player
        const off = e.x - px;
        if (Math.abs(off) < L.reach) {
          swN = 1; rally++; tock(520, .22); ui.message('');
          const x = clamp(-px * .25 + off * 2.4 + pv * .2, -.68, .68);
          launch(shot({ x: e.x, y: e.y, z: HIT }, { x, z: -rand(.7, 1.15) }, speed()), -1); return;
        }
      } else if (Math.abs(e.x - ax) < .15) {                      // at the opponent
        swF = 1; rally++; tock(440, .16);
        launch(shot({ x: e.x, y: e.y, z: -HIT }, { x: rand(-L.spread, L.spread), z: rand(.65, 1.15) }, speed()), 1); return;
      }
      free = { p: e, v: { x: last.v.x, y: last.v.y - G * last.T, z: last.v.z }, t: 0 }; path = null; point(side > 0 ? 1 : 0);
    }
    function step(dt) {
      const k = (keys.r ? 1 : 0) - (keys.l ? 1 : 0); if (k) tx = clamp(tx + k * dt * 2.7, -1.15, 1.15);
      const ox = px; px = lerp(px, tx, 1 - Math.exp(-dt * 24)); pv = lerp(pv, (px - ox) / Math.max(dt, .001), .35);
      if (state === 'serve') {
        wait -= dt; const x = server > 0 ? px : ax, z = server * (HIT - .1), u = clamp(1 - wait / .95, 0, 1);
        s.ball.visible = true; s.ball.position.set(x, 1 + Math.sin(u * Math.PI) * .32, z);
        if (wait <= 0) {
          const f = { x, y: 1, z: server * HIT }; if (server > 0) swN = 1; else swF = 1; tock(480, .2); state = 'play'; ui.message('');
          launch(serve(f, { x: x * .7, z: server * 1.0 }, { x: rand(-.45, .45), z: -server * .85 }, L.speed), -server);
        }
      } else if (path) {
        t += dt;
        while (path && t > path[i].T) { t -= path[i].T; i++; if (i >= path.length) { t = 0; arrive(); break; } else if (path[i].bounced) tock(780, .1); }
        if (path) { const b = at(path[i], t); s.ball.position.set(b.x, b.y, b.z); }
      }
      if (free) { free.t += dt; const b = at(free, free.t); s.ball.position.set(b.x, Math.max(R, b.y), b.z); }
      if (state === 'point') { wait -= dt; if (wait <= 0) toServe(); }
      const goal = path && side < 0 ? aim : 0, m = L.ai * dt * (path && side < 0 ? 1 : .7);
      ax += clamp(goal - ax, -m, m);
      const f = 1 - Math.exp(-dt * 9);
      py = lerp(py, path && side > 0 ? endOf(path).y : 1, f); ay = lerp(ay, path && side < 0 ? endOf(path).y : 1, f);
      swN = Math.max(0, swN - dt * 4.5); swF = Math.max(0, swF - dt * 4.5);
      posePaddle(s.near, 1, px, py, Math.sin(swN * Math.PI)); posePaddle(s.far, -1, ax, ay, Math.sin(swF * Math.PI));
      s.setTrail();
    }
    const draw = () => s.renderer.render(s.scene, s.camera);
    const active = () => state === 'serve' || state === 'play' || state === 'point';
    const run = loop(canvas, dt => { if (active() && !paused) step(dt); draw(); });
    const move = e => { if (!active()) return; const r = canvas.getBoundingClientRect(); tx = clamp(((e.clientX - r.left) / r.width * 2 - 1) * 1.25, -1.15, 1.15); };
    canvas.addEventListener('pointermove', move); canvas.addEventListener('pointerdown', move);
    const key = (e, v) => {
      if (!active() || !run.running()) return;
      const d = { ArrowLeft: 'l', a: 'l', A: 'l', ArrowRight: 'r', d: 'r', D: 'r' }[e.key];
      if (d) { keys[d] = v; e.preventDefault(); }
    };
    window.addEventListener('keydown', e => key(e, true)); window.addEventListener('keyup', e => key(e, false));
    window.addEventListener('blur', () => { keys = {}; });
    s.ball.position.set(.12, TOP + R, .75); posePaddle(s.near, 1, .3, 1, 0); posePaddle(s.far, -1, -.2, 1, 0);
    return {
      start(level) {
        L = LEVELS[level] || LEVELS.medium; score = [0, 0]; best = 0; px = tx = ax = 0; paused = false; ui.score(0, 0);
        if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { /* no sound */ } } else if (ac.resume) ac.resume();
        toServe();
      },
      stop() { state = 'idle'; path = free = null; keys = {}; s.ball.position.set(.12, TOP + R, .75); },
      pause(v) { paused = v; }, mute(v) { muted = v; },
      _t: { step, draw, get s() { return { state, score, px, ax, rally, best, side, end: path ? endOf(path).x : null, dur: path ? duration(path) : 0 }; }, set x(v) { tx = v; }, stage: s }
    };
  }

  window.TABLE = { hero, game, build, posePaddle, TOP, R, HIT };
})();
