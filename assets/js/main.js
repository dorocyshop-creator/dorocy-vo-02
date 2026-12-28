/* DOROCY — shared behaviour */
(function () {
  document.documentElement.classList.add('js');   // motion styles apply only when the script runs
  const D = window.DOROCY;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- Wishlist store ---------- */
  const KEY = 'dorocy.wishlist';
  const Wish = {
    get() {
      try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
    },
    set(list) {
      localStorage.setItem(KEY, JSON.stringify(list));
      document.dispatchEvent(new CustomEvent('wish:change'));
    },
    has(id) { return this.get().includes(id); },
    add(id, at) {
      const l = this.get().filter((x) => x !== id);
      if (typeof at === 'number') l.splice(at, 0, id); else l.push(id);
      this.set(l);
    },
    remove(id) {
      const l = this.get();
      const i = l.indexOf(id);
      if (i > -1) { l.splice(i, 1); this.set(l); }
      return i;
    },
    toggle(id) { this.has(id) ? this.remove(id) : this.add(id); }
  };
  window.DorocyWish = Wish;

  const HEART = '<svg viewBox="0 0 40 40" aria-hidden="true"><path transform="translate(3.33 5.14)" d="M8.33 0C3.73 0 0 3.69 0 8.25c0 3.68 1.46 12.41 15.81 21.23a1.6 1.6 0 0 0 1.71 0C31.88 20.66 33.33 11.93 33.33 8.25 33.33 3.69 29.6 0 25 0s-8.33 5-8.33 5S12.93 0 8.33 0Z"/></svg>';

  /* ---------- Card ---------- */
  function card(p, opts = {}) {
    const wished = Wish.has(p.id);
    const heart = opts.heart === false ? '' :
      `<button class="heart" type="button" data-heart="${p.id}" aria-pressed="${wished}" aria-label="${wished ? 'Remove from' : 'Add to'} wishlist: ${esc(p.name)}">${HEART}</button>`;
    const remove = opts.remove ? `<button class="remove" type="button" data-remove="${p.id}">Remove</button>` : '';
    return `<article class="card" data-id="${p.id}" data-cats="${p.cats.join(' ')}">
      <div class="card__img${heart ? ' has-heart' : ''}">${heart}<img src="${p.img}" alt="${esc(p.name)}" loading="lazy" decoding="async" width="925" height="1000"></div>
      <div class="card__body">
        <h3 class="card__name"><a class="card__link" href="product.html?id=${p.id}">${esc(p.name)}</a></h3>
        <p class="card__mat">${esc(p.material)}</p>
        ${remove}
      </div>
    </article>`;
  }

  function syncHearts() {
    $$('[data-heart]').forEach((b) => {
      const on = Wish.has(b.dataset.heart);
      b.setAttribute('aria-pressed', on);
      const name = D.byId[b.dataset.heart] ? D.byId[b.dataset.heart].name : '';
      b.setAttribute('aria-label', (on ? 'Remove from' : 'Add to') + ' wishlist: ' + name);
    });
    const n = Wish.get().length;
    $$('[data-wish-count]').forEach((el) => { el.textContent = n ? n : ''; });
  }
  document.addEventListener('wish:change', syncHearts);
  window.addEventListener('storage', (e) => { if (e.key === KEY) syncHearts(); });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-heart]');
    if (!b) return;
    e.preventDefault();
    Wish.toggle(b.dataset.heart);
  });

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg, action) {
    let t = $('.toast');
    if (!t) {
      t = document.createElement('div');
      t.className = 'toast';
      t.setAttribute('role', 'status');
      t.setAttribute('aria-live', 'polite');
      document.body.appendChild(t);
    }
    t.innerHTML = `<span>${esc(msg)}</span>` + (action ? `<button type="button">${esc(action.label)}</button>` : '');
    if (action) $('button', t).addEventListener('click', () => { action.run(); hide(); });
    t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hide, 6000);
    function hide() { t.classList.remove('is-on'); }
  }

  /* ---------- Floating nav ---------- */
  function initFnav() {
    const nav = $('.fnav');
    if (!nav) return;
    const btn = $('.fnav__toggle', nav);
    const set = (open) => {
      nav.dataset.open = open;
      btn.setAttribute('aria-expanded', open);
      btn.setAttribute('aria-label', open ? 'Close lines menu' : 'Open lines menu');
    };
    // Home: hidden while the hero film fills the screen; shows once the page scrolls
    const hero = document.body.dataset.page === 'home' && $('.hero');
    if (hero) {
      const away = () => {
        const off = window.scrollY < 8;
        nav.classList.toggle('is-away', off);
        if (off) nav.setAttribute('inert', ''); else nav.removeAttribute('inert');
        if (off && nav.dataset.open === 'true') set(false);
      };
      away();
      window.addEventListener('scroll', away, { passive: true });
    }
    btn.addEventListener('click', () => set(nav.dataset.open !== 'true'));
    // the square and the three lines share one black panel
    const bar = $('.fnav__bar', nav), menu = $('.fnav__menu', nav);
    const core = document.createElement('span');
    core.className = 'fnav__core';
    btn.replaceWith(core);
    core.append(btn, menu);
    $$('.fnav__item', menu).forEach((a) => a.classList.remove('glass'));
    const size = () => core.style.setProperty('--core-w', menu.offsetWidth + 'px');
    size();
    new ResizeObserver(size).observe(menu);
    // a mouse opens it by reaching the square (not Wish or Book, which move as it widens) and closes it by leaving the bar
    let away;
    core.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') set(true); });
    bar.addEventListener('pointerenter', () => clearTimeout(away));
    bar.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') away = setTimeout(() => set(false), 350); });
    initPress(nav, menu);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
    document.addEventListener('click', (e) => { if (!nav.contains(e.target)) set(false); });
    const current = document.body.dataset.line;
    if (current) {
      const a = $(`.fnav__item[data-line="${current}"]`, nav);
      if (a) a.setAttribute('aria-current', 'page');
    }
  }

  /* The pill gives under the pointer: a wide, soft hollow on top and a slight swell underneath, sliding name to name */
  function initPress(nav, menu) {
    const core = menu.parentElement;
    const items = $$('.fnav__item', menu);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let x = 0, h = 0, v = 0, half = 40, tx = 0, th = 0, thalf = 40, raf = 0;
    function draw() {
      if (nav.dataset.open !== 'true') { core.style.clipPath = ''; return; }
      const W = core.offsetWidth, H = 48, r = H / 2;
      const cx = x + menu.offsetLeft - menu.offsetWidth / 2;   // the menu is centred on the pill
      const reach = half + 34;
      const cap = (px) => { const d = px < r ? r - px : px > W - r ? px - (W - r) : 0; return r - Math.sqrt(Math.max(0, r * r - d * d)); };
      const bump = (px) => { const u = Math.abs(px - cx) / reach; return u < 1 ? (1 + Math.cos(Math.PI * u)) / 2 : 0; };
      const top = [], under = [];
      for (let i = 0, n = Math.ceil(W / 2); i <= n; i++) {
        // closer samples at the two ends, where the curve turns fastest
        const px = W * (1 - Math.cos(Math.PI * i / n)) / 2, c = cap(px), b = bump(px);
        top.push(`${px.toFixed(1)} ${(c + h * b).toFixed(2)}`);
        under.push(`${px.toFixed(1)} ${(H - c + h * .28 * b).toFixed(2)}`);
      }
      core.style.clipPath = `path('M${top.join('L')}L${under.reverse().join('L')}Z')`;
    }
    function step() {
      const k = still ? 1 : .18;
      x += (tx - x) * k;
      half += (thalf - half) * k;
      // a little spring, so the press reads as something elastic
      if (still) h = th; else { v = (v + (th - h) * .14) * .72; h += v; }
      draw();
      raf = Math.abs(tx - x) + Math.abs(th - h) + Math.abs(v) + Math.abs(thalf - half) > .2 ? requestAnimationFrame(step) : 0;
    }
    function point(a, jump) {
      const fresh = th === 0;
      items.forEach((i) => i.classList.toggle('is-near', i === a));
      th = a ? 9 : 0;
      if (a) { tx = a.offsetLeft + a.offsetWidth / 2; thalf = a.offsetWidth / 2; }
      if (a && (jump || fresh)) { x = tx; half = thalf; h = 0; v = 0; }
      if (!raf) raf = requestAnimationFrame(step);
    }
    new ResizeObserver(draw).observe(core);   // follows the panel while it widens
    const rest = () => point($('.fnav__item[aria-current="page"]', menu));
    items.forEach((a) => {
      a.addEventListener('pointerenter', () => point(a));
      a.addEventListener('focus', () => point(a));
      a.addEventListener('blur', rest);
      // touch has no hover: let the thread reach the name before leaving the page
      let touch = false;
      a.addEventListener('pointerdown', (e) => { touch = e.pointerType !== 'mouse'; });
      a.addEventListener('click', (e) => {
        if (!touch || still) return;
        e.preventDefault();
        point(a);
        setTimeout(() => { location.href = a.href; }, 260);
      });
    });
    menu.addEventListener('pointerleave', rest);
    new MutationObserver(() => {
      if (nav.dataset.open === 'true') point($('.fnav__item[aria-current="page"]', menu), true);
      else { point(null); h = 0; v = 0; draw(); }
    }).observe(nav, { attributes: true, attributeFilter: ['data-open'] });
  }

  /* ---------- Search ---------- */
  function initSearch() {
    const panel = $('.search');
    if (!panel) return;
    const input = $('.search__input', panel);
    const out = $('.search__results', panel);
    const meta = $('.search__meta', panel);
    const open = () => { panel.classList.add('is-on'); panel.setAttribute('aria-hidden', 'false'); setTimeout(() => input.focus(), 60); render(); };
    const close = () => { panel.classList.remove('is-on'); panel.setAttribute('aria-hidden', 'true'); };
    $$('[data-search-open]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); open(); }));
    $('.search__close', panel).addEventListener('click', close);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && panel.classList.contains('is-on')) close(); });
    input.addEventListener('input', render);
    function render() {
      const q = input.value.trim().toLowerCase();
      const hits = q ? D.all.filter((p) => (p.name + ' ' + p.desc + ' ' + p.material).toLowerCase().includes(q)) : D.all;
      meta.textContent = q ? `${hits.length} piece${hits.length === 1 ? '' : 's'} for “${input.value.trim()}”` : `All pieces · ${D.all.length}`;
      out.innerHTML = hits.map((p) => card(p)).join('') || '<p class="empty">No pieces match your search.</p>';
    }
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    const els = $$('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach((e) => io.observe(e));
  }

  /* ---------- Home intro: star glints, rule draws down, copy appears with one shimmer.
     Pinned only while it plays, the first time; afterwards the section scrolls like any other. ---------- */
  function initIntro() {
    const sec = $('[data-intro]');
    const wrap = sec && sec.parentElement;
    if (!sec || !wrap || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    sec.classList.add('is-armed');
    wrap.classList.add('is-pin');
    let top = 0, state = 'idle', timers = [];
    const layout = () => {};                                   // one screen tall, pinned at the top (CSS)
    const later = (ms, fn) => timers.push(setTimeout(fn, ms));
    const steps = ['is-star', 'is-line', 'is-text', 'is-shine'];
    // While star, rule and copy come in, the pin is simply made long enough that it can't be scrolled past;
    // nothing fights the scroll. Once the copy is in, the pin is trimmed to just past where the reader is.
    function extend() { if (!wrap.style.height) wrap.style.height = window.innerHeight * 4 + 'px'; }
    function lock(ms) { extend(); later(ms, unlock); }
    function unlock() {
      // the copy is in: drop the pin altogether, keeping the frame exactly where the reader sees it
      if (!wrap.classList.contains('is-pin')) return;
      const secTop = sec.getBoundingClientRect().top;
      wrap.classList.remove('is-pin');
      wrap.style.height = '';
      const dy = sec.getBoundingClientRect().top - secTop;
      if (Math.abs(dy) > 0.5) window.scrollBy({ top: dy, behavior: 'instant' });
    }
    function play() {
      state = 'playing';
      lock(1950);                                                  // until the copy is fully in (1s + .15s delay + .8s fade)
      [0, 300, 1000, 1000].forEach((ms, i) => later(ms, () => sec.classList.add(steps[i])));   // light starts as the copy appears
      later(1950, () => { state = 'done'; });                      // the light keeps going after the pin is gone
    }
    function finish() {
      timers.forEach(clearTimeout); timers = [];
      unlock();
      state = 'done';
      sec.classList.add('is-star', 'is-line', 'is-text', 'is-done');
      releaseWhenIdle();
    }
    // drop the hold once the section is behind the reader, keeping their place on the page
    function release() {
      if (!wrap.classList.contains('is-pin')) return;
      const r = wrap.getBoundingClientRect();
      if (r.bottom > 0) return;                                   // still in view: wait until it has passed
      // measure what follows: some browsers already anchor the scroll, others don't
      const next = wrap.nextElementSibling, y0 = next ? next.getBoundingClientRect().top : 0;
      wrap.classList.remove('is-pin');
      wrap.style.height = '';
      const dy = next ? next.getBoundingClientRect().top - y0 : 0;
      if (Math.abs(dy) > 0.5) window.scrollBy({ top: dy, behavior: 'instant' });
    }
    // only while the page is at rest: correcting the scroll mid-gesture kills its momentum (felt as a catch)
    let idle = 0;
    function releaseWhenIdle() { clearTimeout(idle); idle = setTimeout(release, 700); }
    function check() {
      if (state === 'done') { if (wrap.classList.contains('is-pin')) releaseWhenIdle(); return; }
      const r = wrap.getBoundingClientRect(), vh = window.innerHeight;
      if (r.bottom < vh * 0.5) { finish(); return; }              // left before it ended: show it finished
      if (state === 'idle' && r.top < vh) extend();             // lengthen the pin as it comes into view, before anyone can overshoot
      if (state === 'idle' && r.top <= vh * 0.08) play();
    }
    layout();
    window.addEventListener('resize', () => { layout(); check(); });
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('load', () => { layout(); check(); });
    check();
  }

  /* ---------- About: rules follow the scroll ---------- */
  function initAboutRules() {
    const copy = $('.about__copy'), intro = $('.about__intro');
    if (!copy || !intro || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const clamp = (v) => Math.min(1, Math.max(0, v));
    let ticking = false;
    function update() {
      ticking = false;
      const vh = window.innerHeight, c = copy.getBoundingClientRect(), i = intro.getBoundingClientRect();
      // horizontal: runs left to right while its own line crosses the lower part of the screen
      intro.style.setProperty('--hx', clamp((vh * 0.92 - i.bottom) / (vh * 0.35)).toFixed(4));
    }
    const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    update();
  }

  /* ---------- About photos: the necklace rises until its top lines up with "Founded" beside it;
     that distance is shared with the photos above, which come up from as far below ---------- */
  function initAboutRise() {
    const media = $('.about__media'), neck = $('.about__necklace'), dt = $$('.facts dd').pop();
    if (!media || !neck || !dt) return;
    const mq = window.matchMedia('(max-width: 768px)');
    function measure() {
      neck.style.marginTop = '';
      if (mq.matches) { media.style.removeProperty('--rise'); return; }
      // on-screen tops with each element's own lift taken out (the necklace moves, the facts block has its reveal shift)
      const ty = (el) => new DOMMatrixReadOnly(getComputedStyle(el).transform).m42 || 0;
      const facts = dt.closest('.facts');
      const d = Math.round((neck.getBoundingClientRect().bottom - ty(neck)) - (dt.getBoundingClientRect().bottom - ty(facts)));
      // where the photo column runs short, start the necklace lower so it still has room to rise and ends level
      const rise = Math.max(40, d);
      if (rise > d) neck.style.marginTop = (parseFloat(getComputedStyle(neck).marginTop) + rise - d) + 'px';
      media.style.setProperty('--rise', rise + 'px');
    }
    // scroll progress: each photo moves while it crosses the lower part of the screen; the copy's light crosses it as it passes
    const pics = $$('[data-pic]'), copy = $('.about__intro');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clamp = (v) => Math.min(1, Math.max(0, v));
    let queued = false;
    function update() {
      queued = false;
      const vh = window.innerHeight;
      pics.forEach((el) => {
        const lift = new DOMMatrixReadOnly(getComputedStyle(el).transform).m42 || 0;
        const r = el.getBoundingClientRect(), top = r.top - lift, bottom = r.bottom - lift;   // where it sits in the layout
        // only ever moves up: plays when it enters the band 20%–80% of the screen; once it is wholly below the screen
        // again it is reset there, out of sight and without motion, so coming back down replays it
        if (reduced || (top < vh * 0.8 && bottom > vh * 0.2)) el.classList.add('is-in');
        else if (Math.min(top, r.top) > vh && el.classList.contains('is-in')) {   // wholly below the screen where it sits and where it shows
          el.style.transition = 'none';
          el.classList.remove('is-in');
          void el.offsetWidth;                                      // commit the reset before transitions return
          el.style.transition = '';
        }
      });
      if (copy) {
        const r = copy.getBoundingClientRect();
        copy.style.setProperty('--sx', reduced ? '1' : clamp((vh * 0.9 - r.top) / (vh * 0.9)).toFixed(4));
      }
    }
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    measure(); update();
    window.addEventListener('resize', () => { measure(); queue(); });
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('load', () => { measure(); queue(); });
    if (document.fonts) document.fonts.ready.then(() => { measure(); queue(); });
  }

  /* ---------- Upright rules: every one falls the same way. It is drawn by the scroll from its top down,
     starting when its top reaches the middle of the screen, so its tip stays at mid-screen.
     The home rule under the intro waits until the intro copy is in. ---------- */
  function initFall() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const intro = $('[data-intro]');
    const clamp = (v) => Math.min(1, Math.max(0, v));
    // [element that carries the value, name of the value, where the rule sits inside it]
    const rules = [
      ...$$('.lines__drop, .lines__rule, .about__copy, .house__copy, .related__rule').map((el) => [el, '--fall', null]),
      ...$$('.about__intro').map((el) => [el, '--fall-m', 72]),     // phone: the short rule at the foot of the About copy
    ];
    if (!rules.length) return;
    let queued = false;
    function update() {
      queued = false;
      const vh = window.innerHeight, doc = document.documentElement;
      const atEnd = window.scrollY + vh >= doc.scrollHeight - 2;   // a rule near the foot of a page still finishes
      const ready = !intro || !intro.classList.contains('is-armed') || intro.classList.contains('is-text');
      rules.forEach(([el, name, foot]) => {
        const r = el.getBoundingClientRect();
        const top = foot ? r.bottom - foot : r.top, h = (foot || r.height) || 1;
        let p = atEnd ? 1 : clamp((vh * 0.5 - top) / h);
        if (el.matches('.lines__drop') && !ready) p = 0;
        el.style.setProperty(name, p.toFixed(4));
      });
    }
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    window.addEventListener('load', queue);
    if (intro) new MutationObserver(queue).observe(intro, { attributes: true, attributeFilter: ['class'] });
  }

  /* ---------- Feature photo: sweeps in from one photo-width right when the section's top passes 70% of the screen,
     and back out when it drops below that line again ---------- */
  function initFeatureSlide() {
    const sec = $('[data-enter]');
    if (!sec || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let queued = false;
    function update() {
      queued = false;
      const vh = window.innerHeight, r = sec.getBoundingClientRect();
      sec.classList.toggle('is-in', r.top < vh * 0.7 && r.bottom > vh * 0.3);
    }
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
  }

  /* ---------- Home feature (desktop): full-width photo pushed back to half as the page scrolls ---------- */
  function initFeaturePush() {
    const sec = $('[data-enter]');
    if (!sec) return;
    const hold = sec.parentElement;
    const mq = window.matchMedia('(min-width: 769px) and (prefers-reduced-motion: no-preference)');
    let queued = false;
    function update() {
      queued = false;
      if (!mq.matches) { sec.style.removeProperty('--p'); delete sec.dataset.full; return; }
      const travel = hold.offsetHeight - sec.offsetHeight;
      const t = Math.min(1, Math.max(0, -hold.getBoundingClientRect().top / (travel || 1)));
      sec.style.setProperty('--p', (1 - Math.pow(1 - t, 3)).toFixed(4));
      sec.dataset.full = t < 0.9 ? '1' : '';   // the set cuts are made for the half frame: hold the campaign shot until then
    }
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
  }

  /* ---------- Drag-to-scroll rail (desktop) ---------- */
  function initRails() {
    $$('.rail').forEach((rail) => {
      let down = false, x0 = 0, s0 = 0, moved = false;
      rail.addEventListener('pointerdown', (e) => {
        if (e.pointerType !== 'mouse') return;
        down = true; moved = false; x0 = e.clientX; s0 = rail.scrollLeft;
        rail.style.scrollSnapType = 'none';
      });
      window.addEventListener('pointermove', (e) => {
        if (!down) return;
        const dx = e.clientX - x0;
        if (Math.abs(dx) > 4) moved = true;
        rail.scrollLeft = s0 - dx;
      });
      window.addEventListener('pointerup', () => {
        if (!down) return;
        down = false;
        rail.style.scrollSnapType = '';
      });
      rail.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
      rail.addEventListener('dragstart', (e) => e.preventDefault());
    });
  }

  /* ---------- Contact links ---------- */
  function initContact() {
    const c = D.contact;
    $$('[data-mail]').forEach((a) => {
      const subject = a.dataset.mail;
      a.href = `mailto:${c.email}?subject=${encodeURIComponent(subject)}`;
    });
  }

  /* ---------- Line tiles ---------- */
  function lineTiles(lines, current) {
    return lines.map((k) => {
      const l = D.lines[k];
      return `<a class="line-tile" href="collection.html?line=${k}"${k === current ? ' aria-current="true"' : ''}>
        <div class="line-tile__img"><img src="${l.thumb}" alt="${l.name} line" loading="lazy" decoding="async"></div>
        <p class="line-tile__name">${l.name}</p>
      </a>`;
    }).join('');
  }

  /* ---------- Header: hide on scroll down, show on scroll up ---------- */
  function initHeader() {
    const h = $('.site-header');
    if (!h) return;
    let last = window.scrollY, ticking = false;
    function update() {
      const y = Math.max(0, window.scrollY);
      const d = y - last;
      if (y <= h.offsetHeight) h.classList.remove('is-hidden');
      else if (d > 4) h.classList.add('is-hidden');
      else if (d < -4) h.classList.remove('is-hidden');
      if (Math.abs(d) > 4 || y <= h.offsetHeight) last = y;
      tone();
      ticking = false;
    }
    // White logo while it sits over a dark photo (line page hero)
    const darks = $$('.c-hero__photo');
    const logo = $('.site-header__logo', h);
    function tone() {
      if (!logo || !darks.length) return;
      // measured at the header's resting place, so a slid-away header doesn't count
      const r = logo.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top - h.getBoundingClientRect().top + r.height / 2;
      const on = darks.some((el) => { const b = el.getBoundingClientRect(); return cx > b.left && cx < b.right && cy > b.top && cy < b.bottom; });
      h.classList.toggle('is-on-photo', on);
    }
    tone();
    window.addEventListener('resize', tone);
    window.addEventListener('load', tone);
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
  }

  /* ---------- Hero film (Vimeo, muted background) ---------- */
  function initFilm() {
    const box = $('.hero__film');
    if (!box) return;
    const mq = window.matchMedia('(max-width: 768px)');
    let current = '';
    function load() {
      const mobile = mq.matches;
      const id = mobile ? box.dataset.mobile : box.dataset.desktop;
      const ratio = parseFloat(mobile ? box.dataset.mobileRatio : box.dataset.desktopRatio) || 16 / 9;
      if (!id || id + ratio === current) return;
      current = id + ratio;
      const f = document.createElement('iframe');
      f.src = `https://player.vimeo.com/video/${id}?background=1&autoplay=1&loop=1&muted=1&autopause=0&playsinline=1&dnt=1&quality=1080p`;
      f.allow = 'autoplay; fullscreen; picture-in-picture';
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      f.title = 'DOROCY brand film';
      f.tabIndex = -1;
      f.style.setProperty('--r', ratio);
      f.addEventListener('load', () => setTimeout(() => f.classList.add('is-ready'), 600));
      box.replaceChildren(f);
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    load();
    mq.addEventListener('change', load);
  }

  /* ---------- Pages ---------- */
  function home() {
    const grid = $('[data-lines]');
    if (grid) grid.innerHTML = lineTiles(D.order, 'weave');
    const rail = $('[data-rail]');
    const fillRail = (key) => {
      if (rail) rail.innerHTML = D.pieces[key].filter((p) => !/placeholder/.test(p.img)).slice(0, 8).map((p) => card(p, { heart: false })).join('');
    };
    fillRail('weave');

    // Feature motion, per set cut:
    //   1. big photo = line key visual, small box = the set cut
    //   2. the set cut moves to the big photo and stays; the small box rolls the pieces in it
    // then the next set cut, and round again.
    const setsOf = (key) => D.lines[key].sets.map(([img, names]) => ({
      img: 'assets/img/' + img,
      pieces: names.map((n) => D.pieces[key].find((p) => p.name === n)).filter((p) => p && !/placeholder/.test(p.img))
    }));
    const photoBox = $('.feature__photo');
    const ringBox = $('[data-f-ring]');
    const seq = { steps: [], i: 0, timer: 0, visible: false };
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function buildFeature(key) {
      const L = D.lines[key], sets = setsOf(key);
      if (photoBox) photoBox.innerHTML = [L.hero, ...sets.map((s) => s.img)].map((src, n) =>
        `<img${n ? '' : ' class="is-on"'} src="${src}" alt="${L.name} — ${n ? 'set' : 'campaign'}" decoding="async">`).join('');
      if (ringBox) ringBox.innerHTML = sets.map((s, si) =>
        `<img data-k="s${si}"${si ? '' : ' class="is-on"'} src="${s.img}" alt="" decoding="async">` +
        s.pieces.map((p, pi) => `<img data-k="s${si}p${pi}" src="${p.img}" alt="${esc(p.name)}" decoding="async" width="925" height="1000">`).join('')).join('');
      seq.steps = [];
      sets.forEach((s, si) => {
        seq.steps.push({ big: 0, small: `s${si}`, hold: 4200 });
        s.pieces.forEach((p, pi) => seq.steps.push({ big: si + 1, small: `s${si}p${pi}`, hold: 2600, lag: pi ? 0 : 450 }));
      });
      seq.i = 0;
    }
    function applyStep(st) {
      if (photoBox) $$('img', photoBox).forEach((im, n) => im.classList.toggle('is-on', n === st.big));
      // the small box answers a beat after the big photo, so the two read as one move
      setTimeout(() => { if (ringBox) $$('img', ringBox).forEach((im) => im.classList.toggle('is-on', im.dataset.k === st.small)); }, st.lag || 0);
    }
    function tick() {
      seq.timer = setTimeout(() => {
        if (!(seq.i === 0 && $('[data-enter]')?.dataset.full)) {
          seq.i = (seq.i + 1) % seq.steps.length;
          applyStep(seq.steps[seq.i]);
        }
        tick();
      }, seq.steps[seq.i].hold);
    }
    const seqStop = () => { clearTimeout(seq.timer); seq.timer = 0; };
    const seqStart = () => { if (!seq.timer && seq.visible && !document.hidden && !reduceMotion && seq.steps.length > 1) tick(); };
    const seqReset = () => { seqStop(); seq.i = 0; if (seq.steps.length) applyStep(seq.steps[0]); seqStart(); };
    buildFeature('weave');
    if (photoBox) {
      new IntersectionObserver(([e]) => { seq.visible = e.isIntersecting; seq.visible ? seqStart() : seqStop(); }, { threshold: 0.2 }).observe(photoBox);
      document.addEventListener('visibilitychange', () => (document.hidden ? seqStop() : seqStart()));
    }

    // Line tiles switch the feature + pieces below instead of leaving the page
    const feat = $('[data-feature]');
    if (!grid || !feat) return;
    let currentKey = 'weave', busy = false;
    const swapOut = [$('.feature__text', feat), $('.feature__photo', feat), $('[data-f-ring]', feat), rail, $('[data-f-all]')].filter(Boolean);

    function show(key) {
      if (key === currentKey || busy) return;
      const L = D.lines[key];
      currentKey = key;
      busy = true;
      $$('.line-tile', grid).forEach((t) => {
        const on = t.getAttribute('href').endsWith('line=' + key);
        if (on) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
      });
      // preload so the fade-in never shows a blank frame
      const pre = setsOf(key).flatMap((s) => [s.img, ...s.pieces.map((p) => p.img)]).concat(L.hero).map((src) => new Promise((r) => { const im = new Image(); im.onload = im.onerror = r; im.src = src; }));
      swapOut.forEach((el) => el.classList.add('f-fade', 'is-swapping'));
      Promise.all([...pre, new Promise((r) => setTimeout(r, 380))]).then(() => {
        const link = $('[data-f-link]', feat);
        link.textContent = L.name;
        link.href = `collection.html?line=${key}`;
        $('[data-f-lead]', feat).textContent = L.lead;
        $('[data-f-sub]', feat).textContent = L.sub;
        buildFeature(key);
        seqReset();
        const all = $('[data-f-all]');
        if (all) all.href = `collection.html?line=${key}`;
        fillRail(key);
        if (rail) rail.scrollLeft = 0;
        syncHearts();
        void feat.offsetWidth; // commit the new content before fading back in
        setTimeout(() => swapOut.forEach((el) => el.classList.remove('is-swapping')), 30);
        setTimeout(() => { busy = false; swapOut.forEach((el) => el.classList.remove('f-fade')); }, 420);
      });
    }

    grid.addEventListener('click', (e) => {
      const t = e.target.closest('.line-tile');
      if (!t || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // modifier-click still opens the line page
      e.preventDefault();
      show(new URL(t.href).searchParams.get('line'));
    });
  }

  function collection() {
    const params = new URLSearchParams(location.search);
    const key = D.lines[params.get('line')] ? params.get('line') : 'weave';
    const L = D.lines[key];
    const list = D.pieces[key];
    document.body.dataset.line = key;
    document.title = `${L.name} — DOROCY`;
    $$('[data-book]').forEach((a) => { a.href = `book.html?line=${key}`; });
    $('[data-c-photo]').src = L.hero;
    $('[data-c-photo]').alt = `${L.name} — campaign`;
    $('[data-c-tagline]').innerHTML = L.tagline;
    $('[data-c-body]').textContent = L.body;
    $('[data-c-more]').textContent = L.more;
    const nm = $('[data-c-name]');
    nm.textContent = L.name;
    if (L.name.length > 7) nm.setAttribute('data-long', ''); else nm.removeAttribute('data-long');
    $('[data-c-count]').textContent = list.length;
    const grid = $('[data-grid]');
    grid.innerHTML = list.map((p) => card(p)).join('');
    const empty = $('[data-empty]');
    $$('.filters button').forEach((b) => b.addEventListener('click', () => {
      $$('.filters button').forEach((x) => x.setAttribute('aria-pressed', x === b));
      const f = b.dataset.filter;
      let shown = 0;
      $$('.card', grid).forEach((c) => {
        const ok = f === 'all' || c.dataset.cats.split(' ').includes(f);
        c.hidden = !ok;
        if (ok) shown++;
      });
      $('[data-c-count]').textContent = shown;
      empty.hidden = shown !== 0;
    }));
    $('[data-other-lines]').innerHTML = lineTiles(D.order.filter((k) => k !== key));
  }

  /* ---------- Rolling photos (crossfade), runs only while on screen ---------- */
  /* ---------- Collection hero: photo full-bleed, copy pushes in on scroll ---------- */
  function initHeroPush() {
    const hero = $('[data-c-hero]');
    if (!hero) return;
    const stage = $('.c-hero__stage', hero);
    const mq = window.matchMedia('(min-width: 769px) and (prefers-reduced-motion: no-preference)');
    let raf = 0;
    const ease = (t) => 1 - Math.pow(1 - t, 3);
    function update() {
      raf = 0;
      if (!mq.matches) return;
      const travel = hero.offsetHeight - stage.offsetHeight;
      const y = -hero.getBoundingClientRect().top;
      const t = Math.min(1, Math.max(0, y / travel));
      stage.style.setProperty('--p', ease(t).toFixed(4));
    }
    function setup() {
      hero.classList.toggle('is-pin', mq.matches);
      document.body.classList.toggle('has-pin', mq.matches);
      if (!mq.matches) stage.style.removeProperty('--p');
      update();
    }
    window.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
    window.addEventListener('resize', () => { if (!raf) raf = requestAnimationFrame(update); });
    mq.addEventListener('change', setup);
    setup();
  }

  function product() {
    const p = D.byId[new URLSearchParams(location.search).get('id')] || D.all[0];
    const L = D.lines[p.line];
    document.title = `${p.name} — DOROCY`;
    const img = $('[data-pd-img]');
    img.src = p.img; img.alt = p.name;
    const line = $('[data-pd-line]');
    line.textContent = L.name;
    // Back: return to where the visitor came from on this site, otherwise to the piece's line
    const back = $('[data-pd-back]');
    back.href = `collection.html?line=${p.line}`;
    back.addEventListener('click', (e) => {
      if (document.referrer && new URL(document.referrer).origin === location.origin && history.length > 1) {
        e.preventDefault();
        history.back();
      }
    });
    $('[data-pd-name]').textContent = p.name;
    // Copy from the product sheet: English name, short description, metal, stones
    $('[data-pd-desc]').textContent = p.desc;
    $('[data-pd-mat]').textContent = p.material; // e.g. 18K gold · Turquoise, natural diamond (lab-grown diamond)
    $$('[data-book]').forEach((a) => { a.href = `book.html?line=${p.line}`; });
    $$('.fnav__item').forEach((a) => {
      if (a.dataset.line === p.line) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });

    const wish = $('[data-pd-wish]');
    const sync = () => {
      const on = Wish.has(p.id);
      wish.setAttribute('aria-pressed', on);
      wish.textContent = on ? 'Saved to Wish' : 'Add to Wish';
    };
    wish.addEventListener('click', () => {
      const on = Wish.has(p.id);
      Wish.toggle(p.id);
      toast(on ? 'Removed from Wish' : 'Saved to Wish');
    });
    document.addEventListener('wish:change', sync);
    sync();

    const rl = $('[data-rel-link]');
    rl.textContent = L.name; rl.href = `collection.html?line=${p.line}`;
    $('[data-rel-cap]').textContent = L.lead;
    $('[data-rel-rail]').innerHTML = D.pieces[p.line]
      .filter((x) => x.id !== p.id && !/placeholder/.test(x.img))
      .map((x) => card(x, { heart: false })).join('');
  }

  function inquiry() {
    const ids = (new URLSearchParams(location.search).get('ids') || '').split(',').filter((id) => D.byId[id]);
    const list = (ids.length ? ids : Wish.get()).map((id) => D.byId[id]).filter(Boolean);
    const ul = $('[data-inq-list]');
    ul.innerHTML = list.map((p) => `<li class="inq__item">
        <a class="inq__thumb" href="product.html?id=${p.id}"><img src="${p.img}" alt="" decoding="async" width="925" height="1000"></a>
        <div><p class="inq__name">${esc(p.name)}</p><p class="inq__meta">${esc(D.lines[p.line].name)} · ${esc(p.material)}</p></div>
      </li>`).join('');
    $('[data-inq-none]').hidden = list.length > 0;

    $('[data-inq-back]').addEventListener('click', (e) => {
      if (document.referrer && new URL(document.referrer).origin === location.origin && history.length > 1) {
        e.preventDefault();
        history.back();
      }
    });

    const form = $('[data-inq-form]');
    form.addEventListener('input', (e) => { const f = e.target.closest('.field'); if (f) f.classList.remove('is-error'); });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const f = form.elements;
      const err = $('[data-error]');
      const bad = [f.name, f.email].filter((i) => !i.value.trim() || !i.checkValidity());
      $$('.field', form).forEach((fl) => fl.classList.remove('is-error'));
      bad.forEach((i) => i.closest('.field').classList.add('is-error'));
      if (bad.length || !list.length) {
        err.textContent = !list.length ? 'Choose at least one piece from your wishlist first.' : 'Please fill in your name and a valid reply email.';
        err.hidden = false;
        if (bad[0]) bad[0].focus();
        return;
      }
      err.hidden = true;
      const body = [
        'Hello DOROCY,',
        '',
        f.message.value.trim() || 'I would like to inquire about the following pieces.',
        '',
        ...list.map((p, i) => `${i + 1}. ${p.name} (${D.lines[p.line].name}) — ${p.material}`),
        '',
        `Name: ${f.name.value.trim()}`,
        `Reply email: ${f.email.value.trim()}`,
        '',
        'Thank you.'
      ].join('\n');
      location.href = `mailto:${D.contact.email}?subject=${encodeURIComponent('Wishlist inquiry')}&body=${encodeURIComponent(body)}`;
    });
  }

  function book() {
    const form = $('[data-book-form]');
    const params = new URLSearchParams(location.search);
    const line = D.lines[params.get('line')] ? D.lines[params.get('line')].name : '';
    const msg = form.elements.message;
    const preset = line ? `I’d like to book a meeting about the ${line} collection.` : '';
    if (preset) msg.placeholder = preset;                        // a suggestion that clears as soon as they type, not text to delete

    // Date / time: show the designed placeholder, switch to the native picker on focus
    $$('[data-type]', form).forEach((i) => {
      const native = () => { if (i.type !== i.dataset.type) { i.type = i.dataset.type; try { i.showPicker(); } catch (_) {} } };
      i.addEventListener('focus', native);
      i.addEventListener('pointerdown', native);
      i.addEventListener('blur', () => { if (!i.value) i.type = 'text'; });
    });

    // Earliest selectable date: tomorrow
    const t = new Date(); t.setDate(t.getDate() + 1);
    form.elements.date.min = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;

    // Close: go back when we came from this site, otherwise home
    const close = $('[data-close]');
    close.addEventListener('click', (e) => {
      if (document.referrer && new URL(document.referrer).origin === location.origin && history.length > 1) {
        e.preventDefault();
        history.back();
      }
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !e.target.closest('input, textarea')) close.click(); });

    const fmtDate = (v) => v ? new Date(v + 'T00:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : '';
    const fmtTime = (v) => {
      if (!v) return '';
      const [h, m] = v.split(':').map(Number);
      return `${(h % 12) || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'} KST`;
    };
    function draft() {
      const f = form.elements;
      const name = f.name.value.trim();
      const lines = [
        'Hello DOROCY BM team,',
        '',
        f.message.value.trim() || preset || 'I’d like to book a meeting.',
        '',
        `Name: ${name}`,
        `Reply email: ${f.email.value.trim()}`,
        `Preferred date: ${fmtDate(f.date.value)}`,
        `Preferred time: ${fmtTime(f.time.value)}`,
        '',
        'Thank you,',
        name
      ];
      return lines.join('\n');
    }
    const preview = $('[data-preview]');
    const body = $('[data-preview-body]');
    function render() {
      const f = form.elements;
      const any = [f.name, f.email, f.date, f.time].some((i) => i.value) || (f.message.value.trim() && f.message.value !== preset);
      preview.hidden = !any;
      body.textContent = draft();
    }
    form.addEventListener('input', (e) => {
      render();
      const fld = e.target.closest('.field');
      if (fld) fld.classList.remove('is-error');
    });
    render();

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const err = $('[data-error]');
      const bad = [form.elements.name, form.elements.email, form.elements.date, form.elements.time].filter((i) => !i.checkValidity() || !i.value.trim());
      $$('.field', form).forEach((fl) => fl.classList.remove('is-error'));
      bad.forEach((i) => i.closest('.field').classList.add('is-error'));
      if (bad.length) {
        err.textContent = 'Please fill in your name, a valid reply email, and a preferred date and time.';
        err.hidden = false;
        bad[0].focus();
        return;
      }
      err.hidden = true;
      location.href = `mailto:${D.contact.email}?subject=${encodeURIComponent('Meeting booking request')}&body=${encodeURIComponent(draft())}`;
    });
  }

  function wishlist() {
    const wrap = $('[data-wish-grid]');
    const empty = $('[data-wish-empty]');
    const bar = $('[data-wl-bar]');
    const check = $('[data-wl-select]');
    const cancel = $('[data-wl-cancel]');
    const count = $('[data-wl-count]');
    const hint = $('[data-wl-hint]');
    let selecting = false;
    const picked = new Set();

    // Close: back to the previous page on this site, otherwise home
    $('[data-wl-close]').addEventListener('click', (e) => {
      if (document.referrer && new URL(document.referrer).origin === location.origin && history.length > 1) {
        e.preventDefault();
        history.back();
      }
    });

    const items = () => Wish.get().map((id) => D.byId[id]).filter(Boolean);
    function syncBar() {
      const all = items();
      bar.classList.toggle('is-selecting', selecting);
      bar.hidden = all.length === 0;
      check.setAttribute('aria-pressed', selecting);
      cancel.hidden = !selecting;
      hint.hidden = !selecting;
      count.textContent = selecting ? picked.size : all.length;
      $$('.card', wrap).forEach((c) => {
        c.classList.toggle('is-selectable', selecting);
        c.classList.toggle('is-picked', picked.has(c.dataset.id));
        c.setAttribute('aria-selected', selecting ? picked.has(c.dataset.id) : 'false');
      });
    }
    function setSelecting(on) {
      selecting = on;
      if (!on) picked.clear();
      syncBar();
    }
    function inquire(e) {
      e.preventDefault();
      const list = selecting ? items().filter((p) => picked.has(p.id)) : items();
      if (!list.length) { toast('Choose at least one piece to include.'); return; }
      location.href = `inquiry.html?ids=${list.map((p) => p.id).join(',')}`;
    }
    check.addEventListener('click', () => setSelecting(!selecting));
    cancel.addEventListener('click', () => setSelecting(false));
    $('[data-wl-inquire]').addEventListener('click', inquire);
    $('[data-wl-go]').addEventListener('click', inquire);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && selecting) setSelecting(false); });

    function render() {
      const all = items();
      // Grouped by line (Weave → Impasto → Yooyoung), saved order kept within each line
      wrap.innerHTML = D.order.map((key) => {
        const list = all.filter((p) => p.line === key);
        if (!list.length) return '';
        return `<section class="wl-group" aria-labelledby="wl-${key}">
          <h2 class="wl-group__title" id="wl-${key}">${D.lines[key].name}</h2>
          <div class="grid">${list.map((p) => card(p, { heart: false, remove: true })).join('')}</div>
        </section>`;
      }).join('');
      empty.hidden = all.length > 0;
      [...picked].forEach((id) => { if (!Wish.has(id)) picked.delete(id); });
      if (!all.length) selecting = false;
      syncBar();
    }
    // In selection mode a tap on a card picks it instead of opening the piece
    wrap.addEventListener('click', (e) => {
      if (!selecting || e.target.closest('[data-remove]')) return;
      const c = e.target.closest('.card');
      if (!c) return;
      e.preventDefault();
      picked.has(c.dataset.id) ? picked.delete(c.dataset.id) : picked.add(c.dataset.id);
      syncBar();
    }, true);
    wrap.addEventListener('click', (e) => {
      const b = e.target.closest('[data-remove]');
      if (!b) return;
      const id = b.dataset.remove;
      const at = Wish.remove(id);
      toast('Removed from your wishlist', { label: 'Undo', run: () => Wish.add(id, at) });
    });
    document.addEventListener('wish:change', render);
    window.addEventListener('storage', render);
    render();
  }

  document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.dataset.page;
    if (page === 'home') { home(); initFilm(); initIntro(); initAboutRules(); initAboutRise(); initFeatureSlide();
    initFeaturePush(); }
    if (page === 'collection') collection();
    if (page === 'wishlist') wishlist();
    if (page === 'book') book();
    if (page === 'product') product();
    if (page === 'inquiry') inquiry();
    if (page === 'collection') initHeroPush();
    initHeader();
    initFnav();
    initSearch();
    initContact();
    initRails();
    initFall();
    syncHearts();
    initReveal();
  });
})();
