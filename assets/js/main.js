/* The Mumbul Villas & Retreat — interaksi ringan, tanpa dependensi */
(function () {
  'use strict';

  var WA_MAIN = '6282298566148';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.documentElement.classList.add('js');

  /* ---------- Header: solid setelah scroll ---------- */
  var header = document.querySelector('.site-header');
  var hero = document.querySelector('[data-hero]');
  function onScroll() {
    if (!header) return;
    var threshold = hero ? window.innerHeight * 0.6 : 10;
    header.classList.toggle('is-solid', window.scrollY > threshold);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Menu mobile ---------- */
  var toggle = document.querySelector('.menu-toggle');
  var mobile = document.getElementById('mobile-menu');
  var waFloat = document.querySelector('.wa-float');
  var mainEl = document.querySelector('main');
  var footerEl = document.querySelector('.site-footer');
  function setMenu(open) {
    if (!toggle || !mobile) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    mobile.classList.toggle('is-open', open);
    mobile.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (waFloat) waFloat.classList.toggle('is-menu', open);
    if (mainEl) mainEl.inert = open;
    if (footerEl) footerEl.inert = open;
  }
  if (toggle && mobile) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    mobile.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1240) setMenu(false);
    });
  }

  /* ---------- Hero carousel ---------- */
  var heroEl = document.querySelector('[data-hero]');
  if (heroEl) {
    var slides = heroEl.querySelectorAll('.hero__bg-slide');
    var bgs = [];
    var dots = heroEl.querySelectorAll('.hero__dot');
    var prev = heroEl.querySelector('[data-prev]');
    var next = heroEl.querySelector('[data-next]');
    var pauseBtn = heroEl.querySelector('[data-pause]');
    var idx = 0;
    var timer = null;
    var DURATION = 5000;
    var paused = false;
    var userPaused = false;
    var iconPause = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M9 5v14M15 5v14"/></svg>';
    var iconPlay = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';

    function show(i) {
      idx = (i + slides.length) % slides.length;
      slides.forEach(function (s, n) {
        s.classList.toggle('is-active', n === idx);
        s.setAttribute('aria-hidden', String(n !== idx));
      });
      bgs.forEach(function (b, n) { b.classList.toggle('is-active', n === idx); });
      dots.forEach(function (d, n) {
        d.classList.toggle('is-active', n === idx);
        d.setAttribute('aria-current', n === idx ? 'true' : 'false');
      });
    }
    function start(force) {
      if (reduceMotion || userPaused || (!force && paused)) return;
      stop();
      timer = window.setInterval(function () { show(idx + 1); }, DURATION);
    }
    function stop() { if (timer) { window.clearInterval(timer); timer = null; } }
    function setPaused(p) {
      userPaused = p;
      if (pauseBtn) {
        pauseBtn.setAttribute('aria-pressed', String(p));
        pauseBtn.setAttribute('aria-label', p ? 'Putar carousel' : 'Jeda carousel');
        pauseBtn.innerHTML = p ? iconPlay : iconPause;
      }
      if (p) stop(); else start(true);
    }

    dots.forEach(function (d, n) {
      d.addEventListener('click', function () { show(n); start(); });
    });
    if (prev) prev.addEventListener('click', function () { show(idx - 1); start(); });
    if (next) next.addEventListener('click', function () { show(idx + 1); start(); });
    if (pauseBtn) pauseBtn.addEventListener('click', function () { setPaused(!userPaused); });

    heroEl.addEventListener('mouseenter', function () { paused = true; stop(); });
    heroEl.addEventListener('mouseleave', function () { paused = false; start(); });
    heroEl.addEventListener('focusin', function () { paused = true; stop(); });
    heroEl.addEventListener('focusout', function () { paused = false; start(); });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else start();
    });

    var touchX = null;
    heroEl.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
    heroEl.addEventListener('touchend', function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 48) { show(idx + (dx < 0 ? 1 : -1)); start(); }
      touchX = null;
    }, { passive: true });

    show(0);
    start();
  }

  /* ---------- Sembunyikan tombol WhatsApp saat footer terlihat ---------- */
  var footer = document.querySelector('.site-footer');
  if (waFloat && footer && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        waFloat.classList.toggle('is-footer', en.isIntersecting);
      });
    }, { threshold: 0.04 }).observe(footer);
  }

  /* ---------- Reveal saat scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length && 'IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Lightbox ---------- */
  var lb = document.getElementById('lightbox');
  if (lb) {
    var lbImg = lb.querySelector('.lightbox__img');
    var lbCap = lb.querySelector('.lightbox__cap');
    var lbCount = lb.querySelector('.lightbox__count');
    var items = [];
    var cur = 0;
    var lastFocus = null;

    function collect(group) {
      var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
      return nodes.filter(function (n) {
        return !n.closest('[hidden]') && (!group || n.getAttribute('data-group') === group);
      });
    }
    function render() {
      var el = items[cur];
      if (!el) return;
      lbImg.src = el.getAttribute('data-full') || el.getAttribute('href');
      lbImg.alt = el.getAttribute('data-alt') || '';
      lbCap.textContent = el.getAttribute('data-caption') || '';
      lbCount.textContent = (cur + 1) + ' / ' + items.length;
    }
    function open(el) {
      items = collect(el.getAttribute('data-group'));
      cur = Math.max(0, items.indexOf(el));
      lastFocus = el;
      lb.classList.add('is-open');
      lb.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (waFloat) waFloat.classList.add('is-lightbox');
      [mainEl, footerEl, document.querySelector('.site-header'), waFloat, mobile].forEach(function (n) { if (n) n.inert = true; });
      render();
      lb.querySelector('.lightbox__close').focus();
    }
    function close() {
      lb.classList.remove('is-open');
      lb.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (waFloat) waFloat.classList.remove('is-lightbox');
      [mainEl, footerEl, document.querySelector('.site-header'), waFloat, mobile].forEach(function (n) { if (n) n.inert = false; });
      if (lastFocus) lastFocus.focus({ preventScroll: true });
    }
    function step(d) { cur = (cur + d + items.length) % items.length; render(); }

    document.addEventListener('click', function (e) {
      var a = e.target.closest('[data-lightbox]');
      if (!a) return;
      e.preventDefault();
      open(a);
    });
    lb.querySelector('.lightbox__close').addEventListener('click', close);
    lb.querySelector('.lightbox__prev').addEventListener('click', function () { step(-1); });
    lb.querySelector('.lightbox__next').addEventListener('click', function () { step(1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });

    /* swipe di lightbox (mobile) */
    var lx = null;
    lb.addEventListener('touchstart', function (e) { lx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (lx === null) return;
      var dx = e.changedTouches[0].clientX - lx;
      if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
      lx = null;
    }, { passive: true });
  }

  /* ---------- Filter galeri ---------- */
  var filterBtns = document.querySelectorAll('[data-filter]');
  if (filterBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.getAttribute('data-filter');
        filterBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
        document.querySelectorAll('[data-cat]').forEach(function (item) {
          var cats = item.getAttribute('data-cat').split(' ');
          item.hidden = !(f === 'all' || cats.indexOf(f) > -1);
        });
      });
    });
  }

  /* ---------- Tab menu restoran ---------- */
  var tabs = document.querySelectorAll('[role="tab"]');
  if (tabs.length) {
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) {
          var on = t === tab;
          t.setAttribute('aria-selected', String(on));
          t.setAttribute('tabindex', on ? '0' : '-1');
          var panel = document.getElementById(t.getAttribute('aria-controls'));
          if (panel) panel.hidden = !on;
        });
      });
      tab.addEventListener('keydown', function (e) {
        var list = Array.prototype.slice.call(tabs);
        var i = list.indexOf(tab);
        if (e.key === 'ArrowRight') { list[(i + 1) % list.length].focus(); list[(i + 1) % list.length].click(); }
        if (e.key === 'ArrowLeft') { list[(i - 1 + list.length) % list.length].focus(); list[(i - 1 + list.length) % list.length].click(); }
      });
    });
  }

  /* ---------- Video YouTube: facade, iframe dimuat saat diklik ---------- */
  document.querySelectorAll('[data-yt]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-yt');
      var frame = btn.closest('.video-frame');
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0&modestbranding=1';
      iframe.title = btn.getAttribute('data-title') || 'Video YouTube';
      iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('loading', 'lazy');
      frame.innerHTML = '';
      frame.appendChild(iframe);
    });
  });

  /* ---------- Form reservasi: validasi + pesan WhatsApp ---------- */
  var form = document.getElementById('reservasi-form');
  if (form) {
    var fmt = function (iso) {
      if (!iso) return '';
      var p = iso.split('-');
      return p[2] + '/' + p[1] + '/' + p[0];
    };
    var todayISO = function () {
      var d = new Date();
      var m = String(d.getMonth() + 1).padStart(2, '0');
      var day = String(d.getDate()).padStart(2, '0');
      return d.getFullYear() + '-' + m + '-' + day;
    };
    var ci = form.querySelector('#checkin');
    var co = form.querySelector('#checkout');
    var tamu = form.querySelector('#tamu');
    var villa = form.querySelector('#villa');
    var nama = form.querySelector('#nama');
    var catatan = form.querySelector('#catatan');
    var alertBox = form.querySelector('.form-alert');

    ci.min = todayISO();
    co.min = todayISO();

    form.addEventListener('focusin', function () { if (waFloat) waFloat.classList.add('is-form'); });
    form.addEventListener('focusout', function (e) {
      if (waFloat && !form.contains(e.relatedTarget)) waFloat.classList.remove('is-form');
    });

    ci.addEventListener('change', function () {
      if (ci.value) {
        var next = new Date(ci.value + 'T00:00:00');
        next.setDate(next.getDate() + 1);
        var y = next.getFullYear(), mo = String(next.getMonth() + 1).padStart(2, '0'), dd = String(next.getDate()).padStart(2, '0');
        co.min = y + '-' + mo + '-' + dd;
        if (co.value && co.value <= ci.value) co.value = '';
      }
    });

    function setErr(field, on) {
      var wrap = field.closest('.field');
      if (!wrap) return;
      wrap.classList.toggle('is-invalid', on);
      field.setAttribute('aria-invalid', on ? 'true' : 'false');
    }
    function validate() {
      var ok = true;
      var today = todayISO();
      var checks = [
        [villa, !!villa.value],
        [ci, !!ci.value && ci.value >= today],
        [co, !!co.value && !!ci.value && co.value > ci.value],
        [tamu, !!tamu.value && +tamu.value >= 1 && +tamu.value <= 50]
      ];
      checks.forEach(function (c) {
        setErr(c[0], !c[1]);
        if (!c[1]) ok = false;
      });
      return ok;
    }
    [villa, ci, co, tamu].forEach(function (el) {
      el.addEventListener('change', function () { validate(); });
      el.addEventListener('input', function () { if (el.closest('.field').classList.contains('is-invalid')) validate(); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (alertBox) alertBox.classList.remove('is-visible');
      if (!validate()) {
        if (alertBox) {
          alertBox.textContent = 'Mohon periksa kembali tanggal dan pilihan villa. Tanggal check-out harus setelah check-in.';
          alertBox.classList.add('is-visible');
        }
        var firstBad = form.querySelector('.field.is-invalid input, .field.is-invalid select');
        if (firstBad) firstBad.focus();
        return;
      }
      var villaLabel = villa.options[villa.selectedIndex].text;
      var lines = [
        'Halo The Mumbul Villas & Retreat, saya ingin cek ketersediaan.',
        '',
        'Villa: ' + villaLabel,
        'Check-in: ' + fmt(ci.value),
        'Check-out: ' + fmt(co.value),
        'Jumlah tamu: ' + tamu.value + ' orang'
      ];
      if (nama && nama.value.trim()) lines.push('Nama: ' + nama.value.trim());
      if (catatan && catatan.value.trim()) lines.push('Catatan: ' + catatan.value.trim());
      lines.push('', 'Mohon info ketersediaan dan harga terbaru. Terima kasih.');
      var url = 'https://wa.me/' + WA_MAIN + '?text=' + encodeURIComponent(lines.join('\n'));
      var win = window.open(url, '_blank', 'noopener');
      if (!win && alertBox) {
        alertBox.textContent = 'Popup diblokir oleh browser. ';
        var fallback = document.createElement('a');
        fallback.href = url;
        fallback.target = '_blank';
        fallback.rel = 'noopener';
        fallback.textContent = 'Buka WhatsApp di sini';
        alertBox.appendChild(fallback);
        alertBox.classList.add('is-visible');
      }
    });
  }

  /* ---------- Pesan WA dari tombol bertanda data-wa-text ---------- */
  document.querySelectorAll('[data-wa-text]').forEach(function (a) {
    var base = a.getAttribute('data-wa-text');
    var num = a.getAttribute('data-wa-num') || WA_MAIN;
    a.setAttribute('href', 'https://wa.me/' + num + '?text=' + encodeURIComponent(base));
  });
})();
