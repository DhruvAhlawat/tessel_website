// The hero search wall and three live recreations of the app (People, words in
// photos, cleanup). Each phone scene is a pure function of its own clock t
// (seconds): it loops, pauses when scrolled away or when Pause is pressed, and
// shows its end state when the visitor prefers reduced motion.
// Wording copies the app (people_screen, same_person_review, cleanup_screen).
(function () {
  const REDUCE = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
  const ph = (t, a, b) => ease(clamp((t - a) / (b - a)));
  const typed = (s, t, a, b) => s.slice(0, Math.round(s.length * clamp((t - a) / (b - a))));
  const between = (t, a, b) => t >= a && t < b;

  // Material icon paths (Apache 2.0).
  const P = {
    search: 'M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
    back: 'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z',
    more: 'M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z',
    check: 'M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
  };
  const ic = (name) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[name]}"/></svg>`;
  const status = `<div class="status"><span>9:41</span><span>5G<i></i></span></div>`;
  // The hand-drawn loop around the current word.
  const LOOP = `<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path d="M8 22 C6 8 40 3 62 5 C88 7 98 14 95 24 C92 35 60 38 38 36 C16 34 4 28 9 17 C12 11 22 8 30 7" fill="none" stroke="#C9252F" stroke-width="2.4" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`;
  const words = (on) => `<div class="words">${['Photos', 'Search', 'People', 'Albums', 'Settings']
    .map((w) => `<span class="${w === on ? 'on' : ''}">${w}${w === on ? LOOP : ''}</span>`).join('')}</div>`;

  // ------------------------------------------------------------ Hero search wall
  function wall() {
    const root = document.querySelector('[data-wall]');
    if (!root) return;
    const ORDER = ['dogBeach', 'mountain', 'cake', 'cityDusk', 'receipt', 'lake', 'flowers', 'cat', 'snow', 'bike', 'pizza', 'note'];
    const grid = root.querySelector('.wall-grid');
    const input = root.querySelector('input');
    const statusEl = root.querySelector('.wall-status');
    const chips = [...root.querySelectorAll('.wall-chips button')];
    grid.innerHTML = ORDER.map((n) => `<div class="tile" data-name="${n}">${sceneSvg(n)}</div>`).join('');
    const tiles = [...grid.children];
    const tags = Object.fromEntries(ORDER.map((n) => [n, SCENE_TAGS[n].split(' ')]));
    const STOP = new Set(['a', 'an', 'the', 'on', 'at', 'of', 'in', 'my', 'with', 'and', 'from', 'to', 'for', 'photo', 'photos', 'picture', 'pictures', 'pic', 'pics']);

    function search(q) {
      const ws = q.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 1 && !STOP.has(w));
      if (!ws.length) {
        root.classList.remove('searching');
        tiles.forEach((t) => t.classList.remove('hit'));
        statusEl.textContent = '';
        return;
      }
      let hits = 0;
      tiles.forEach((t) => {
        const tg = tags[t.dataset.name];
        const hit = ws.some((w) => tg.some((g) => g.startsWith(w) || (w.length > 3 && w.startsWith(g))));
        t.classList.toggle('hit', hit);
        if (hit) hits++;
      });
      root.classList.add('searching');
      statusEl.textContent = hits
        ? `${hits} ${hits === 1 ? 'photo matches' : 'photos match'}`
        : 'Nothing in these drawings. On your phone it searches your own photos.';
    }

    // Auto-typing until the visitor takes over.
    const QUERIES = ['dog on a beach', 'birthday cake', 'sunset', 'wifi password', 'pets', 'snow'];
    let auto = !REDUCE, qi = 0, pos = 0, phase = 'type', wait = 0, visible = true, timer = null;
    function tick() {
      if (!auto) return;
      if (visible) {
        const q = QUERIES[qi];
        if (phase === 'type') {
          pos++;
          input.value = q.slice(0, pos);
          search(input.value);
          if (pos >= q.length) { phase = 'hold'; wait = 34; }
        } else if (phase === 'hold') {
          if (--wait <= 0) phase = 'erase';
        } else {
          pos = Math.max(0, pos - 2);
          input.value = q.slice(0, pos);
          search(input.value);
          if (pos === 0) { phase = 'type'; qi = (qi + 1) % QUERIES.length; wait = 0; }
        }
      }
      timer = setTimeout(tick, phase === 'type' ? 75 : phase === 'hold' ? 70 : 30);
    }
    function takeOver() { auto = false; clearTimeout(timer); }
    input.addEventListener('focus', () => { if (auto) { takeOver(); input.value = ''; search(''); } });
    input.addEventListener('input', () => { takeOver(); search(input.value); chips.forEach((c) => c.setAttribute('aria-pressed', 'false')); });
    chips.forEach((c) => c.addEventListener('click', () => {
      takeOver();
      input.value = c.textContent;
      search(input.value);
      chips.forEach((o) => o.setAttribute('aria-pressed', String(o === c)));
    }));
    new IntersectionObserver((es) => { visible = es[0].isIntersecting; }).observe(root);
    if (REDUCE) { input.value = QUERIES[0]; search(QUERIES[0]); } else tick();
  }

  // ------------------------------------------------------------ 1. People
  function people(el) {
    const F = FACES;
    const dupe = { ...F[0], bg: '#CFE0E6' };
    const counts = [128, 96, 74, 51, 0, 38];
    const disc = (f, i, tilt = 0) => `
      <div class="face js-f${i}"><div class="disc">${faceSvg(f, tilt)}</div>
        ${i === 4 ? '<b class="ask">Add a name</b>' : `<b>${f.name}</b>`}
        <small class="js-c${i}">${i === 4 ? '212 photos' : counts[i] + ' photos'}</small></div>`;
    el.innerHTML = `
      ${status}
      <div class="head"><h4 class="grow">People</h4>${ic('search')}${ic('more')}</div>
      <div class="banner js-banner"><span class="dot"></span><span><b>Same person?</b><small>2 pairs to check. It takes a tap each.</small></span></div>
      <div class="faces">
        ${F.map((f, i) => disc(f, i)).join('')}
        <div class="face js-dupe"><div class="disc">${faceSvg(dupe, -9)}</div><b class="ask">Add a name</b><small>33 photos</small></div>
      </div>
      <div class="sheet js-sheet"><i class="grab"></i>
        <h5>Same person?</h5><small>2 left</small>
        <div class="pair"><div>${faceSvg(F[0])}</div><div>${faceSvg(dupe, -9)}</div></div>
        <div class="btns"><span class="b fill js-yes">Same person</span><span class="b">Different people</span><span class="b">Not sure</span></div>
      </div>
      <div class="toast js-toast">Saved. Asha now has 161 photos.</div>
      ${words('People')}`;
    const q = (s) => el.querySelector(s);
    const sheet = q('.js-sheet'), yes = q('.js-yes'), dupeEl = q('.js-dupe'), toast = q('.js-toast'), banner = q('.js-banner'), c0 = q('.js-c0');
    return {
      duration: 8,
      render(t) {
        const up = ph(t, 1.3, 1.8) - ph(t, 3.6, 4.1);
        sheet.style.transform = `translateY(${(105 - 105 * up).toFixed(1)}%)`;
        banner.style.background = between(t, 1.0, 1.4) ? '#CBD3D4' : '';
        yes.classList.toggle('press', between(t, 3.1, 3.45));
        const gone = ph(t, 4.0, 4.6);
        dupeEl.style.opacity = 1 - gone;
        dupeEl.style.transform = `scale(${1 - 0.4 * gone}) translate(${(-120 * gone).toFixed(0)}px, ${(-60 * gone).toFixed(0)}px)`;
        c0.textContent = (t > 4.5 ? 161 : 128) + ' photos';
        toast.style.opacity = ph(t, 4.5, 4.8) - ph(t, 6.8, 7.2);
        const bannerDone = t > 4.5;
        banner.querySelector('small').textContent = bannerDone ? '1 pair to check. It takes a tap each.' : '2 pairs to check. It takes a tap each.';
      },
    };
  }

  // ------------------------------------------------------------ 2. Words in photos
  function wordsDemo(el) {
    const Q = 'wifi password';
    el.innerHTML = `
      ${status}
      <div class="head"><h4 class="grow">Search</h4></div>
      <div class="field">${ic('search')}<span><span class="js-q"></span><span class="caret"></span></span></div>
      <div class="js-res" style="opacity:0">
        <div class="sec">Best matches</div>
        <div class="best">${sceneSvg('note')}<i class="hl js-hl"></i><span class="label">Words in photo</span></div>
        <div class="sec">Might also match</div>
        <div class="grid3"><div>${sceneSvg('receipt')}</div><div>${sceneSvg('cityDusk')}</div><div>${sceneSvg('flowers')}</div></div>
      </div>
      ${words('Search')}`;
    const q = el.querySelector('.js-q'), res = el.querySelector('.js-res'), hl = el.querySelector('.js-hl');
    return {
      duration: 7,
      render(t) {
        q.textContent = typed(Q, t, 0.5, 2.0);
        const show = ph(t, 2.3, 2.8);
        res.style.opacity = show;
        res.style.transform = `translateY(${(16 - 16 * show).toFixed(1)}px)`;
        const draw = ph(t, 3.0, 3.5);
        Object.assign(hl.style, { left: '21%', top: '27%', width: '58%', height: '17%', opacity: draw, transform: `rotate(-4deg) scale(${0.85 + 0.15 * draw})` });
      },
    };
  }

  // ------------------------------------------------------------ 3. Cleanup
  function cleanup(el) {
    const looks = [
      'filter:blur(1.6px)',
      '',
      'transform:scale(1.18) rotate(4deg)',
      'filter:brightness(.72) saturate(.8)',
    ];
    const cell = (scene, style, i, badge) => `<div class="cell js-s${i}"><div style="width:100%;height:100%;${style}">${sceneSvg(scene)}</div>${badge ? `<span class="badge">${badge}</span>` : ''}<span class="tick js-t${i}">${ic('check')}</span></div>`;
    el.innerHTML = `
      ${status}
      <div class="head">${ic('back')}<h4 class="grow">Free up space</h4></div>
      <div class="freed js-mb">42.1 MB</div><small style="padding:0 20px">could be freed</small>
      <div class="group">
        <div class="group-h"><b>Similar shots (4)</b><span class="js-sel">Select extras</span></div>
        <p>Taken moments apart. The best one is marked.</p>
        <div class="shots">${looks.map((s, i) => cell('lake', s, i, i === 1 ? 'Best' : '')).join('')}</div>
      </div>
      <div class="group">
        <div class="group-h"><b>Identical copies (2)</b><span>Select extras</span></div>
        <p>Exactly the same file, saved twice.</p>
        <div class="shots">${cell('cake', '', 8, 'Keep')}${cell('cake', '', 9, '')}</div>
      </div>
      <div class="group">
        <div class="group-h"><b>Blurry shots (3)</b><span>Select all</span></div>
        <p>Shaky or out of focus.</p>
        <div class="shots">${cell('bike', 'filter:blur(2.4px)', 10, '')}${cell('cat', 'filter:blur(2px)', 11, '')}${cell('cityDusk', 'filter:blur(2.6px)', 12, '')}</div>
      </div>
      <div class="delbar js-bar"><b class="js-n">3 selected</b><span class="b fill js-del">Delete</span></div>
      `;
    const q = (s) => el.querySelector(s);
    const ticks = [0, 2, 3].map((i) => q('.js-t' + i));
    const shots = [0, 2, 3].map((i) => q('.js-s' + i));
    const bar = q('.js-bar'), del = q('.js-del'), mb = q('.js-mb'), sel = q('.js-sel');
    return {
      duration: 7,
      render(t) {
        sel.style.textDecoration = between(t, 1.0, 1.4) ? 'underline' : '';
        ticks.forEach((tk, k) => tk.classList.toggle('on', t > 1.4 + k * 0.22 && t < 3.9));
        const barIn = ph(t, 1.6, 2.0) - ph(t, 3.5, 3.9);
        bar.style.transform = `translateY(${(140 - 140 * barIn).toFixed(1)}%)`;
        del.classList.toggle('press', between(t, 3.0, 3.35));
        const gone = ph(t, 3.5, 4.2);
        shots.forEach((s) => { s.style.opacity = 1 - gone; s.style.transform = `scale(${1 - 0.3 * gone})`; });
        mb.textContent = (42.1 - 11.7 * ph(t, 3.6, 4.4)).toFixed(1) + ' MB';
      },
    };
  }

  // ------------------------------------------------------------ Runner
  const DEMOS = { people, words: wordsDemo, cleanup };
  function mount(box) {
    const app = document.createElement('div');
    app.className = 'app';
    box.appendChild(app);
    const scene = DEMOS[box.dataset.demo](app);
    const fit = () => app.style.setProperty('--s', box.clientWidth / 412);
    new ResizeObserver(fit).observe(box);
    fit();
    const btn = box.closest('.demo-wrap')?.querySelector('.demo-toggle');
    if (REDUCE) {
      scene.render(scene.duration - 2.2);
      if (btn) btn.hidden = true;
      return;
    }
    let t = 0, last = null, visible = false, paused = false;
    new IntersectionObserver((es) => { visible = es[0].isIntersecting; }, { threshold: 0.25 }).observe(box);
    btn?.addEventListener('click', () => {
      paused = !paused;
      btn.textContent = paused ? 'Play' : 'Pause';
      btn.setAttribute('aria-pressed', String(paused));
    });
    scene.render(0);
    function frame(now) {
      if (last !== null && visible && !paused) {
        t = (t + Math.min(0.1, (now - last) / 1000)) % scene.duration;
        scene.render(t);
      }
      last = now;
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  wall();
  document.querySelectorAll('[data-demo]').forEach(mount);
  document.querySelectorAll('[data-scene]').forEach((el) => { el.innerHTML = sceneSvg(el.dataset.scene); });
  document.querySelectorAll('[data-face]').forEach((el) => { el.innerHTML = faceSvg(FACES[+el.dataset.face]); });
})();
