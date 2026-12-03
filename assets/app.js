/* ==========================================================================
   채그림 포트폴리오 · 동작
   내용은 content.js에서 고칩니다. 이 파일은 고치지 않아도 됩니다.
   ========================================================================== */
(function () {
  'use strict';

  var S = window.SITE;
  if (!S) return;

  var LANGS = ['ko', 'en', 'ja', 'zh'];
  var HTML_LANG = { ko: 'ko', en: 'en', ja: 'ja', zh: 'zh-Hans' };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var lang = pickLang();
  var textBindings = [];

  /* ---------- 작은 도우미 ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(tag, cls, attrs) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (attrs) Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    return n;
  }
  function tx(o) {
    if (o == null) return '';
    if (typeof o === 'string') return o;
    return o[lang] != null ? o[lang] : (o.ko != null ? o.ko : '');
  }
  function ko(o) { return o == null ? '' : (typeof o === 'string' ? o : (o.ko || o.en || '')); }
  function en(o) { return o == null ? '' : (typeof o === 'string' ? o : (o.en || o.ko || '')); }
  function get(path) { return path.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, S); }
  function bind(node, fn, attr) {
    var b = { node: node, fn: fn, attr: attr };
    textBindings.push(b);
    apply(b);
  }
  function apply(b) {
    var v = b.fn();
    if (b.attr) b.node.setAttribute(b.attr, v); else b.node.textContent = v;
  }
  function store(key, val) {
    try { if (val === undefined) return window.localStorage.getItem(key); window.localStorage.setItem(key, val); } catch (e) { return null; }
  }
  function hist(method, state, url) {
    try { window.history[method](state, '', url); } catch (e) { /* 미리보기 환경 등에서 막히면 무시 */ }
  }
  function smooth() { return reduce.matches ? 'auto' : 'smooth'; }

  function pickLang() {
    var q = new URLSearchParams(window.location.search).get('lang');
    if (q && LANGS.indexOf(q) > -1) return q;
    var saved = store('cg-lang');
    if (saved && LANGS.indexOf(saved) > -1) return saved;
    var prefs = navigator.languages || [navigator.language || 'ko'];
    for (var i = 0; i < prefs.length; i++) {
      var p = String(prefs[i]).toLowerCase().slice(0, 2);
      if (LANGS.indexOf(p) > -1) return p;
    }
    return 'ko';
  }

  /* ---------- 작품 ---------- */
  var ALL = (S.works || []).slice();
  var BY_ID = {};
  ALL.forEach(function (w) { BY_ID[w.id] = w; });
  // 시리즈 페이지: content.js의 series 순서대로
  var SERIES = (S.series || []).map(function (g) {
    return { title: g.title, works: (g.works || []).map(function (id) { return BY_ID[id]; }).filter(Boolean) };
  }).filter(function (g) { return g.works.length; });
  var SERIES_LIST = [];
  SERIES.forEach(function (g) { SERIES_LIST = SERIES_LIST.concat(g.works); });
  var LIST = ALL;   // 자세히 보기에서 앞뒤로 넘기는 순서 (시리즈 페이지에서 열면 시리즈 순서)

  function scaleOf(w) {
    if (w.scale) return w.scale;
    var nums = String(w.size || '').match(/[\d.]+/g) || [];
    var longest = Math.max.apply(null, nums.map(Number).concat([0]));
    if (longest >= 120) return 'L';
    if (longest >= 55) return 'M';
    return 'S';
  }
  function imgSet(w) {
    var r = w.ratio || 1;
    var tw = Math.round(r >= 1 ? 1200 : 1200 * r);
    var fw = Math.round(r >= 1 ? 2400 : 2400 * r);
    return 'images/thumbs/' + w.image + ' ' + tw + 'w, images/works/' + w.image + ' ' + fw + 'w';
  }
  // 캡션: 제목은 고른 언어로, 아래 줄은 영어로 (90.9x145.4cm · Mixed Media · 2026)
  function metaLine(w) { return [w.size, en(w.medium), w.year].filter(Boolean).join(' · '); }
  function altText(w) { return tx(S.name) + ', ' + tx(w.title) + ', ' + [w.size, tx(w.medium), w.year].filter(Boolean).join(', '); }

  var SIZES = {
    XL: '(max-width: 760px) 92vw, 92vw',
    L: '(max-width: 760px) 92vw, 86vw',
    M: '(max-width: 760px) 92vw, 60vw',
    S: '(max-width: 760px) 72vw, 40vw'
  };

  function makeImage(w, sizes, eager) {
    var img = el('img', 'piece__img', { alt: '', decoding: 'async', sizes: sizes });
    if (eager) img.setAttribute('fetchpriority', 'high');
    var done = function () { img.classList.add('is-loaded'); };
    img.addEventListener('load', done);
    img.addEventListener('error', function onErr() {
      img.removeEventListener('error', onErr);
      img.removeAttribute('srcset');
      img.src = 'images/works/' + w.image;   // 작은 사진이 없으면 큰 사진을 씁니다.
    });
    img.srcset = imgSet(w);
    img.src = 'images/thumbs/' + w.image;
    if (img.complete && img.naturalWidth) done();
    if (!w.ratio) {
      img.addEventListener('load', function () {
        var fig = img.closest('.piece, .thumb');
        if (fig && img.naturalWidth) fig.style.setProperty('--ar', (img.naturalWidth / img.naturalHeight).toFixed(4));
      });
    }
    bind(img, function () { return altText(w); }, 'alt');
    return img;
  }

  function makePiece(w, eager) {
    var fig = el('figure', 'piece', { 'data-scale': scaleOf(w), 'data-tone': w.theme || 'base', id: 'w-' + w.id });
    fig.style.setProperty('--ar', w.ratio || 1);
    var btn = el('button', 'piece__btn', { type: 'button', 'data-work': w.id });
    bind(btn, function () { return tx(S.ui.viewWork) + ': ' + tx(w.title); }, 'aria-label');
    btn.appendChild(makeImage(w, SIZES[scaleOf(w)], eager));
    btn.appendChild(makeCaption(w));
    fig.appendChild(btn);
    return fig;
  }
  function makeCaption(w) {
    var cap = el('span', 'caption', { 'aria-hidden': 'true' });
    var t = el('span', 'caption__title'); bind(t, function () { return tx(w.title); });
    var m = el('span', 'caption__meta');
    // 좁은 캡션에서도 '27.3x16cm ·' 같은 덩어리가 중간에 끊기지 않게
    var parts = [w.size, en(w.medium), w.year].filter(Boolean);
    parts.forEach(function (p, i) {
      var seg = el('span', 'seg'); seg.textContent = p + (i < parts.length - 1 ? ' ·' : '');
      m.appendChild(seg);
      if (i < parts.length - 1) m.appendChild(document.createTextNode(' '));
    });
    cap.appendChild(t); cap.appendChild(m);
    return cap;
  }
  /* 시리즈 페이지의 작품: 캡션의 실제 크기(세로 cm)에 맞춰 큰 작품은 크게, 작은 작품은 작게.
     SOFT가 1이면 실제 크기 비례 그대로, 작을수록 크기 차이가 줄어듭니다. */
  var SOFT = 0.8;
  function heightCm(w) {
    var n = String(w.size || '').match(/[\d.]+/);
    return n ? Number(n[0]) : 60;
  }
  function makeThumb(w) {
    var fig = el('figure', 'thumb');
    fig.style.setProperty('--ar', w.ratio || 1);
    fig.style.setProperty('--c', Math.pow(heightCm(w), SOFT).toFixed(2));
    var btn = el('button', 'piece__btn', { type: 'button', 'data-work': w.id });
    bind(btn, function () { return tx(S.ui.viewWork) + ': ' + tx(w.title); }, 'aria-label');
    var img = makeImage(w, '(max-width: 760px) 92vw, 44vw', false);
    img.setAttribute('loading', 'lazy');   // 시리즈를 열 때만 불러옵니다
    btn.appendChild(img);
    btn.appendChild(makeCaption(w));
    fig.appendChild(btn);
    return fig;
  }
  function yearsOf(list) {
    var ys = list.map(function (w) { return Number(w.year); }).filter(Boolean);
    if (!ys.length) return '';
    var a = Math.min.apply(null, ys), b = Math.max.apply(null, ys);
    return a === b ? String(a) : a + '–' + b;
  }

  /* 짧은 글은 문장이 끝날 때마다 줄을 바꿉니다. 타이틀은 : 다음에서 줄을 바꿉니다. */
  function sentences(t) { return String(t).replace(/([.!?。！？])\s*/g, '$1\n').trim().split('\n'); }
  function afterColon(t) { return String(t).replace(/([:：])\s*/, '$1\n').split('\n'); }
  function bindLines(node, fn) {
    textBindings.push({ node: node, attr: 'data-lines', fn: function () {
      node.textContent = '';
      fn().forEach(function (line) { var sp = el('span', 'line'); sp.textContent = line; node.appendChild(sp); });
      return '';
    } });
    apply(textBindings[textBindings.length - 1]);
  }

  /* ---------- 화면 그리기 ---------- */
  function render() {
    $$('[data-t]').forEach(function (n) {
      var path = n.getAttribute('data-t');
      bind(n, function () { return tx(get(path)); });
    });
    $$('[data-t-attr]').forEach(function (n) {
      var parts = n.getAttribute('data-t-attr').split(':');
      bind(n, function () { return tx(get(parts[1])); }, parts[0]);
    });


    bindLines($('#intro-title'), function () { return afterColon(tx(S.title)); });
    bindLines($('#intro-text'), function () { return sentences(tx(S.intro.text)); });

    var list = $('#works-list');
    ALL.forEach(function (w) { list.appendChild(makePiece(w, false)); });

    var sl = $('#series-list');
    if (sl) SERIES.forEach(function (g) {
      var row = el('div', 'row set');
      var head = el('div', 'set__head');
      var h = el('h3', 'set__title'); bind(h, function () { return tx(g.title); });
      var m = el('p', 'set__meta');
      bind(m, function () { return [tx(S.ui.count).replace('{n}', g.works.length), yearsOf(g.works)].filter(Boolean).join(' · '); });
      head.appendChild(h); head.appendChild(m);
      var box = el('div', 'set__works');
      g.works.forEach(function (w) { box.appendChild(makeThumb(w)); });
      row.appendChild(head); row.appendChild(box);
      sl.appendChild(row);
    });

    paragraphs($('#bio'), S.bio);
    paragraphs($('#statement'), S.statement);

    var cv = $('#cv-list');
    S.cv.forEach(function (g) {
      var box = el('div', 'row');
      var gh = el('h3', 'label'); bind(gh, function () { return tx(g.heading); });
      var ul = el('ul', 'body cv__list');
      g.items.forEach(function (it) {
        var li = el('li', 'cv__item');
        var y = el('span', 'cv__year'); y.textContent = it.year;
        var body = el('span');
        var t = el('span', 'cv__title'); bind(t, function () { return tx(it.title); });
        body.appendChild(t);
        if (it.place) {
          var pl = el('span', 'cv__place'); bind(pl, function () { return ', ' + tx(it.place); });
          body.appendChild(pl);
        }
        li.appendChild(y); li.appendChild(body); ul.appendChild(li);
      });
      box.appendChild(gh); box.appendChild(ul); cv.appendChild(box);
    });

    var pressList = $('#press-list');
    (S.press || []).forEach(function (a) {
      var li = el('li', 'press__item');
      var d = el('span', 'press__date'); d.textContent = a.date;
      var body = el('div');
      var link = el('a', 'press__title', { href: a.url, target: '_blank', rel: 'noopener' });
      link.textContent = a.title;
      var o = el('span', 'press__outlet'); bind(o, function () { return tx(a.outlet); });
      body.appendChild(link); body.appendChild(o);
      li.appendChild(d); li.appendChild(body); pressList.appendChild(li);
    });

    $$('.js-mail').forEach(function (a) { a.href = 'mailto:' + S.email; a.textContent = S.email; });
    $$('.js-insta').forEach(function (a) {
      a.href = 'https://www.instagram.com/' + S.instagram + '/';
      a.textContent = '@' + S.instagram;
    });
    bind($('.js-copy'), function () { return '© ' + S.copyrightYear + ' ' + S.nameLatin + '.'; });
  }

  function paragraphs(box, obj) {
    var made = [];
    function draw() {
      var list = obj[lang] || obj.ko || [];
      while (made.length < list.length) { var p = el('p'); box.appendChild(p); made.push(p); }
      made.forEach(function (p, i) { p.textContent = list[i] || ''; p.hidden = !list[i]; });
      return '';
    }
    textBindings.push({ node: box, fn: draw, attr: 'data-p' });
    draw();
  }

  /* ---------- 언어 ---------- */
  function setLang(next, save) {
    if (LANGS.indexOf(next) < 0) return;
    lang = next;
    document.documentElement.lang = HTML_LANG[lang];
    textBindings.forEach(apply);
    $$('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    document.title = lang === 'ko' ? '채그림 Chae Geurimm' : S.nameLatin;
    if (viewer && viewer.open) fillViewer();
    if (save) {
      store('cg-lang', lang);
      var url = new URL(window.location.href);
      if (lang === 'ko') url.searchParams.delete('lang'); else url.searchParams.set('lang', lang);
      hist('replaceState', window.history.state, url.pathname + url.search + url.hash);
    }
  }

  /* ---------- 스크롤에 따라 바뀌는 색 ---------- */
  var themeColor = {};
  var lastTone = 'base';
  var atCover = true;
  var seriesOn = false;
  var updateCover = function () {};
  function readThemeColors() {
    var probe = el('div', null, { 'aria-hidden': 'true' });
    probe.style.display = 'none';
    document.body.appendChild(probe);
    ['base', 'crimson', 'dusk'].forEach(function (t) {
      probe.setAttribute('data-theme', t);
      themeColor[t] = getComputedStyle(probe).getPropertyValue('--bg').trim();
    });
    probe.remove();
  }
  function paintBar() {
    var bar = $('#bar');
    var tone = atCover ? 'crimson' : lastTone;
    if (!document.body.classList.contains('menu-open')) bar.setAttribute('data-theme', tone);
    bar.setAttribute('data-last', tone);
    var meta = $('meta[name="theme-color"]');
    if (meta && themeColor[tone]) meta.setAttribute('content', themeColor[tone]);
    document.body.classList.toggle('at-cover', atCover);
  }
  function watchThemes() {
    var navLinks = $$('.bar__nav a');
    var bar = $('#bar');
    function onScroll() {
      var now = !seriesOn && window.scrollY < window.innerHeight * 0.55;
      if (now !== atCover) { atCover = now; paintBar(); }
      bar.classList.toggle('is-scrolled', !atCover && window.scrollY > 8);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    updateCover = onScroll;
    onScroll();
    paintBar();

    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var sec = e.target;
        lastTone = sec.getAttribute('data-tone');
        document.body.setAttribute('data-theme', lastTone === 'dusk' ? 'dusk' : 'base');
        paintBar();
        var id = sec.id && sec.id.indexOf('w-') === 0 ? 'works' : sec.id;
        navLinks.forEach(function (a) { a.classList.toggle('is-current', a.getAttribute('href') === '#' + id); });
      });
    }, { rootMargin: '-50% 0px -50% 0px', threshold: 0 });
    $$('[data-tone]').forEach(function (s) { io.observe(s); });
  }

  /* ---------- 표지: 누르면 본문으로 ---------- */
  function coverClick() {
    var cover = $('#cover');
    if (!cover) return;
    cover.addEventListener('click', function (e) {
      if (e.target.closest('a, button')) return;
      $('#intro').scrollIntoView({ behavior: smooth() });
    });
  }

  /* ---------- 첫 화면: 점들이 가볍게 떠다님 ----------
     마우스를 따라다니는 청록 점과 같은 색·크기입니다.
     저마다 천천히 방향을 바꾸며 돌아다니고, 화면 끝을 넘으면 반대편에서 다시 나옵니다.
     마우스(휴대폰은 손가락)가 다가가면 살짝 비켜 갑니다.
     숫자를 바꾸고 싶으면: COUNT(많을수록 점이 많아짐), SPEED(클수록 빨라짐) */
  function candyDrift() {
    var cover = $('#cover');
    var cv = cover && $('.cover__drift', cover);
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d');
    var dotEl = $('#dot');
    var COLOR = (dotEl && getComputedStyle(dotEl).backgroundColor) || '#1F93B0';
    var R = 7;                 // 점 반지름 (지름 14px, 따라다니는 점과 같음)
    var COUNT = 1;             // 1 = 기본, 0.5 = 절반, 2 = 두 배
    var SPEED = 1;             // 1 = 기본
    var AWAY = 110;            // 마우스가 이 거리(px) 안에 오면 비켜 감
    var W = 0, H = 0, dpr = 1, dots = [], running = false, visible = true, last = 0, born = 0;
    var px = -9999, py = -9999;
    function rand(a, b) { return a + Math.random() * (b - a); }

    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cover.clientWidth; H = cover.clientHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function make() {
      var small = W < 760;
      var n = Math.round(COUNT * Math.min(small ? 34 : 70, Math.max(small ? 16 : 28, W * H / (small ? 13000 : 24000))));
      dots = [];
      for (var i = 0; i < n; i++) {
        var a = rand(0, 6.2832), sp = rand(0.16, 0.42) * SPEED;
        dots.push({ x: rand(0, W), y: rand(0, H), a: a, turn: rand(-0.006, 0.006), sp: sp,
          vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, delay: rand(0, 900) });
      }
      born = performance.now();
    }
    function draw(now) {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = COLOR;
      for (var i = 0; i < dots.length; i++) {
        var d = dots[i];
        var k = Math.min(1, Math.max(0, (now - born - d.delay) / 700));   // 처음에 하나씩 떠오름
        if (k <= 0) continue;
        k = 1 - Math.pow(1 - k, 3);
        ctx.globalAlpha = k;
        ctx.beginPath(); ctx.arc(d.x, d.y, R * (0.55 + 0.45 * k), 0, 6.2832); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    function step(dt) {
      var i, j, d, e;
      for (i = 0; i < dots.length; i++) {
        d = dots[i];
        // 천천히 방향을 바꿈
        d.turn += rand(-0.0015, 0.0015) * dt;
        if (d.turn > 0.01) d.turn = 0.01; else if (d.turn < -0.01) d.turn = -0.01;
        d.a += d.turn * dt;
        var tx = Math.cos(d.a) * d.sp, ty = Math.sin(d.a) * d.sp;
        d.vx += (tx - d.vx) * 0.03 * dt;
        d.vy += (ty - d.vy) * 0.03 * dt;
        // 마우스에서 살짝 비켜 감
        var mx = d.x - px, my = d.y - py, md = mx * mx + my * my;
        if (md < AWAY * AWAY && md > 0.01) {
          var dist = Math.sqrt(md), f = (1 - dist / AWAY) * 0.22 * dt;
          d.vx += mx / dist * f; d.vy += my / dist * f;
        }
      }
      // 서로 너무 겹치지 않게 살짝 밀어냄
      var gap = R * 2 + 3;
      for (i = 0; i < dots.length; i++) {
        d = dots[i];
        for (j = i + 1; j < dots.length; j++) {
          e = dots[j];
          var dx = d.x - e.x, dy = d.y - e.y, dd = dx * dx + dy * dy;
          if (dd < gap * gap && dd > 0.01) {
            var l = Math.sqrt(dd), push = (gap - l) / gap * 0.05 * dt;
            dx /= l; dy /= l;
            d.vx += dx * push; d.vy += dy * push; e.vx -= dx * push; e.vy -= dy * push;
          }
        }
      }
      for (i = 0; i < dots.length; i++) {
        d = dots[i];
        var v = Math.sqrt(d.vx * d.vx + d.vy * d.vy), cap = 4 * SPEED;
        if (v > cap) { d.vx *= cap / v; d.vy *= cap / v; }
        d.x += d.vx * dt; d.y += d.vy * dt;
        // 화면 끝을 넘으면 반대편에서
        if (d.x < -R) d.x = W + R; else if (d.x > W + R) d.x = -R;
        if (d.y < -R) d.y = H + R; else if (d.y > H + R) d.y = -R;
      }
    }
    function tick(now) {
      var dt = last ? Math.min((now - last) / 16.667, 3) : 1;
      last = now;
      step(dt); draw(now);
      if (visible && !document.hidden) window.requestAnimationFrame(tick);
      else { running = false; last = 0; }
    }
    function sync() {                 // 화면 크기가 바뀌었으면 점 자리를 비율대로 옮김
      var oW = W, oH = H;
      if (!cover.clientWidth || (cover.clientWidth === W && cover.clientHeight === H)) return;
      size();
      if (oW && oH) dots.forEach(function (d) { d.x *= W / oW; d.y *= H / oH; });
      if (reduce.matches) draw(performance.now());
    }
    function start() {
      sync();
      if (running || reduce.matches) return;
      running = true; last = 0;
      window.requestAnimationFrame(tick);
    }

    size(); make();
    if (reduce.matches) { born = -99999; draw(performance.now()); }   // 움직임 줄이기 설정이면 멈춘 점만
    else start();

    function point(e) {
      var rc = cover.getBoundingClientRect();
      px = e.clientX - rc.left; py = e.clientY - rc.top;
    }
    cover.addEventListener('pointermove', point);
    cover.addEventListener('pointerdown', point);
    cover.addEventListener('pointerleave', function () { px = py = -9999; });
    document.addEventListener('visibilitychange', function () { if (!document.hidden && visible) start(); });

    var timer = 0;
    window.addEventListener('resize', function () {
      window.clearTimeout(timer);
      timer = window.setTimeout(sync, 150);
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; if (visible) start(); }).observe(cover);
    }
  }

  /* ---------- 마우스를 따라다니는 청록 점 (페이지 전체) ---------- */
  function dots() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || reduce.matches) return;
    var dot = $('#dot');
    var tx_ = 0, ty_ = 0, x = 0, y = 0, running = false, shown = false;
    function tick() {
      x += (tx_ - x) * 0.16; y += (ty_ - y) * 0.16;
      dot.style.setProperty('--cx', x.toFixed(1) + 'px');
      dot.style.setProperty('--cy', y.toFixed(1) + 'px');
      if (Math.abs(tx_ - x) > 0.3 || Math.abs(ty_ - y) > 0.3) window.requestAnimationFrame(tick); else running = false;
    }
    document.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      // 글을 쓰는 칸 위에서는 점을 숨깁니다.
      var typing = e.target.closest && e.target.closest('input, textarea');
      tx_ = e.clientX; ty_ = e.clientY;
      if (!shown) { x = tx_; y = ty_; }
      shown = !typing;
      dot.classList.toggle('is-on', shown);
      if (!running) { running = true; window.requestAnimationFrame(tick); }
    }, { passive: true });
    document.documentElement.addEventListener('mouseleave', function () { shown = false; dot.classList.remove('is-on'); });
  }

  /* ---------- 문의 보내기 ----------
     FormSubmit(무료)으로 작가 메일함에 바로 보냅니다.
     처음 한 번은 작가가 메일로 온 확인 링크를 눌러야 그 뒤부터 도착합니다.
     보내지지 않으면 같은 내용으로 메일 앱을 여는 버튼을 보여 줍니다. */
  function contactForm() {
    var form = $('#contact-form');
    if (!form) return;
    var status = $('#form-status');
    var send = $('.form__send', form);
    var mailBtn = $('#form-mail');
    var f = S.ui.form;

    function mailto(d) {
      var subject = '[Portfolio] ' + (d.name || '');
      var body = d.message + '\n\n— ' + d.name + ' (' + d.email + ')';
      return 'mailto:' + S.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = {
        name: form.elements.name.value.trim(),
        email: form.elements.email.value.trim(),
        message: form.elements.message.value.trim()
      };
      mailBtn.hidden = true;
      if (form.elements._honey.value) return;
      if (!d.name || !d.email || !d.message) { status.textContent = tx(f.required); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) { status.textContent = tx(f.badEmail); return; }

      send.disabled = true;
      status.textContent = tx(f.sending);
      var fail = function () {
        send.disabled = false;
        status.textContent = tx(f.failed);
        mailBtn.href = mailto(d);
        mailBtn.hidden = false;
      };
      try {
        fetch('https://formsubmit.co/ajax/' + S.email, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            name: d.name,
            email: d.email,
            message: d.message,
            _subject: '[Portfolio] ' + d.name,
            _replyto: d.email,
            _template: 'table'
          })
        }).then(function (r) { return r.json(); }).then(function (res) {
          if (res && (res.success === true || res.success === 'true')) {
            send.disabled = false;
            status.textContent = tx(f.sent);
            form.reset();
          } else { fail(); }
        }).catch(fail);
      } catch (err) { fail(); }
    });
  }

  /* ---------- 작품 자세히 보기 ---------- */
  var viewer, vImg, current = -1, opener = null, pushed = false, loadToken = 0;

  function fillViewer() {
    var w = LIST[current];
    viewer.setAttribute('data-theme', w.theme || 'base');
    $('#viewer-count').textContent = (current + 1) + ' / ' + LIST.length;
    $('#viewer-title').textContent = tx(w.title);
    $('#viewer-local').textContent = lang === 'ko' ? '' : ko(w.title);   // 다른 언어일 때는 한국어 원제를 함께
    $('#viewer-medium').textContent = en(w.medium);
    $('#viewer-size').textContent = w.size || '';
    $('#viewer-year').textContent = w.year || '';
    $('#viewer-full').href = 'images/works/' + w.image;
    vImg.alt = altText(w);

    var token = ++loadToken;
    vImg.src = 'images/thumbs/' + w.image;
    var full = new Image();
    full.onload = function () { if (token === loadToken) vImg.src = full.src; };
    full.src = 'images/works/' + w.image;
    vImg.onerror = function () { vImg.onerror = null; vImg.src = 'images/works/' + w.image; };

    [current - 1, current + 1].forEach(function (i) {
      var n = LIST[(i + LIST.length) % LIST.length];
      (new Image()).src = 'images/thumbs/' + n.image;
    });
  }

  function openWork(id, mode) {
    var i = -1;
    LIST.forEach(function (w, k) { if (w.id === id) i = k; });
    if (i < 0) { LIST = ALL; ALL.forEach(function (w, k) { if (w.id === id) i = k; }); }
    if (i < 0) return;
    current = i;
    fillViewer();
    if (!viewer.open) {
      opener = document.activeElement;
      if (typeof viewer.showModal === 'function') viewer.showModal(); else viewer.setAttribute('open', '');
      document.documentElement.classList.add('is-locked');
      try { viewer.focus({ preventScroll: true }); } catch (e) { viewer.focus(); }
    }
    var hash = '#work-' + id;
    if (mode === 'push') { hist('pushState', { work: id }, hash); pushed = true; }
    else if (mode === 'replace') { hist('replaceState', { work: id }, hash); }
  }

  function closeWork(fromHistory) {
    if (!viewer.open) return;
    if (typeof viewer.close === 'function') viewer.close(); else viewer.removeAttribute('open');
    document.documentElement.classList.remove('is-locked');
    if (opener && opener.focus) opener.focus({ preventScroll: true });
    if (!fromHistory) {
      if (pushed) { pushed = false; window.history.back(); }
      else hist('replaceState', null, window.location.pathname + window.location.search);
    } else { pushed = false; }
  }

  function step(d) {
    current = (current + d + LIST.length) % LIST.length;
    fillViewer();
    hist('replaceState', { work: LIST[current].id }, '#work-' + LIST[current].id);
  }

  function setupViewer() {
    viewer = $('#viewer');
    vImg = $('#viewer-img');
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-work]');
      if (b) {
        e.preventDefault();
        LIST = b.closest('#series') ? SERIES_LIST : ALL;
        openWork(b.getAttribute('data-work'), 'push');
      }
    });
    $('#viewer-close').addEventListener('click', function () { closeWork(false); });
    $('#viewer-prev').addEventListener('click', function () { step(-1); });
    $('#viewer-next').addEventListener('click', function () { step(1); });
    viewer.addEventListener('cancel', function (e) { e.preventDefault(); closeWork(false); });
    viewer.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      else if (e.key === 'Escape') { e.preventDefault(); closeWork(false); }
    });

    var sx = 0, sy = 0, tracking = false;
    var stage = $('#viewer-stage');
    stage.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) { tracking = false; return; }
      tracking = true; sx = e.touches[0].clientX; sy = e.touches[0].clientY;
    }, { passive: true });
    stage.addEventListener('touchend', function (e) {
      if (!tracking) return;
      tracking = false;
      var t = e.changedTouches[0];
      var dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx < 0 ? 1 : -1);
    }, { passive: true });

    window.addEventListener('popstate', function () {
      var m = window.location.hash.match(/^#work-(.+)$/);
      if (m) openWork(decodeURIComponent(m[1]), 'none');
      else closeWork(true);
    });
    var start = window.location.hash.match(/^#work-(.+)$/);
    if (start) openWork(decodeURIComponent(start[1]), 'replace');
  }

  /* ---------- 시리즈 페이지 ----------
     평소에는 숨어 있다가 상단 메뉴의 '시리즈'(주소 끝 #series)를 누르면 이 페이지만 보입니다.
     다른 메뉴나 이름을 누르면 원래 페이지로 돌아갑니다. */
  function jump(y) {
    try { window.scrollTo({ top: y, behavior: 'instant' }); } catch (e) { window.scrollTo(0, y); }
  }
  function setupSeries() {
    var sec = $('#series');
    if (!sec) return;
    function show(on) {
      seriesOn = on;
      sec.hidden = !on;
      document.body.classList.toggle('view-series', on);
      updateCover();
    }
    function route() {
      var h = window.location.hash;
      if (/^#work-/.test(h)) return;                 // 작품 자세히 보기는 그대로 둠
      if (h === '#series') {
        if (!seriesOn) { show(true); jump(0); }
        return;
      }
      if (!seriesOn) return;
      show(false);
      var t = h.length > 1 && document.getElementById(decodeURIComponent(h.slice(1)));
      if (t && t.id !== 'top') jump(t.getBoundingClientRect().top + window.scrollY);
      else jump(0);
    }
    window.addEventListener('hashchange', route);
    route();
    // 시리즈를 보고 있을 때 '시리즈'를 또 누르면 맨 위로
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href="#series"]');
      if (a && seriesOn && window.location.hash === '#series') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: smooth() });
      }
    });
  }

  /* ---------- 휴대전화 메뉴 ---------- */
  function setupMenu() {
    var btn = $('.bar__menu');
    var menu = $('#menu');
    var bar = $('#bar');
    function toggle(open) {
      menu.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      document.documentElement.classList.toggle('is-locked', open);
      document.body.classList.toggle('menu-open', open);
      bar.setAttribute('data-theme', open ? 'crimson' : (bar.getAttribute('data-last') || 'crimson'));
      if (open) { var f = $('a', menu); if (f) f.focus(); }
    }
    btn.addEventListener('click', function () { toggle(menu.hidden); });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { toggle(false); }); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) { toggle(false); btn.focus(); }
    });
    window.matchMedia('(min-width: 761px)').addEventListener('change', function (m) { if (m.matches) toggle(false); });
  }

  /* ---------- 시작 ---------- */
  render();
  setupViewer();
  setLang(lang, false);
  $$('.lang button').forEach(function (b) {
    var full = $('.lang__full', b);
    if (full) b.setAttribute('aria-label', full.textContent);
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang'), true); });
  });
  readThemeColors();
  watchThemes();
  setupSeries();
  coverClick();
  candyDrift();
  dots();
  contactForm();
  setupMenu();
})();
