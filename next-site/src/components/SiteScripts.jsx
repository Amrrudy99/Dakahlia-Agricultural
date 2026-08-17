'use client';
import { useEffect } from 'react';

// Progressive-enhancement behaviours, ported from the original vanilla site.js.
// Operates directly on the server-rendered DOM (same classes/ids/data-attrs),
// so it stays framework-agnostic and adds no markup.
export default function SiteScripts() {
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* Safety net: every page opens on a dark hero, so the body carries
       `has-hero` (set server-side). The global 404's <body> is provided by
       Next without our class, so ensure it here for a consistent header. */
    if (!document.body.classList.contains('has-hero') && document.querySelector('.hero, .p-hero, .nf-hero')) {
      document.body.classList.add('has-hero');
    }

    /* mobile-menu nav active state (desktop header handles its own) */
    const here = location.pathname.replace(/\/index\.html$/, '/').replace(/\/$/, '') || '/';
    document.querySelectorAll('.mobmenu a[href]').forEach((a) => {
      const target = a.getAttribute('href').split('#')[0].replace(/\/index\.html$/, '/').replace(/\/$/, '') || '/';
      if (target && target === here) a.setAttribute('aria-current', 'page');
    });

    /* mobile menu */
    const burger = document.getElementById('burger');
    const onBurger = () => {
      const open = document.body.classList.toggle('menu-open');
      burger.setAttribute('aria-expanded', open);
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.style.overflow = open ? 'hidden' : '';
    };
    const closeMenu = () => {
      document.body.classList.remove('menu-open');
      document.body.style.overflow = '';
      burger && burger.setAttribute('aria-expanded', 'false');
    };
    const onKey = (e) => {
      if (e.key === 'Escape' && document.body.classList.contains('menu-open')) onBurger();
    };
    const menuLinks = [];
    if (burger) {
      burger.addEventListener('click', onBurger);
      document.querySelectorAll('#mobmenu a').forEach((a) => {
        a.addEventListener('click', closeMenu);
        menuLinks.push(a);
      });
      addEventListener('keydown', onKey);
    }

    /* hero parallax */
    const heroImg = document.getElementById('heroImg');
    let ticking = false;
    let onParallax;
    if (heroImg && !reduce) {
      onParallax = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const y = Math.min(window.scrollY, innerHeight);
          heroImg.style.transform = 'translate3d(0,' + y * 0.22 + 'px,0)';
          ticking = false;
        });
      };
      addEventListener('scroll', onParallax, { passive: true });
    }

    /* scroll reveal + counters */
    function runCount(el) {
      if (el.dataset.done) return;
      el.dataset.done = '1';
      const to = +el.dataset.to;
      const pre = el.dataset.prefix || '';
      const dur = reduce ? 0 : 1600;
      let t0 = null;
      const fmt = (n) => pre + n.toLocaleString('en-US');
      if (!dur) { el.textContent = fmt(to); return; }
      const step = (ts) => {
        if (!t0) t0 = ts;
        const p = Math.min((ts - t0) / dur, 1);
        const e = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(Math.round(to * e));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en2) => {
        if (!en2.isIntersecting) return;
        en2.target.classList.add('is-in');
        en2.target.querySelectorAll('.count').forEach(runCount);
        io.unobserve(en2.target);
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.rv').forEach((el) => io.observe(el));

    /* portfolio tabs */
    const tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
    const tabHandlers = [];
    if (tabs.length) {
      const selectTab = (tab, focus) => {
        tabs.forEach((t) => {
          const on = t === tab;
          t.setAttribute('aria-selected', on);
          document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
        });
        if (focus) tab.focus();
      };
      tabs.forEach((tab, i) => {
        const onClick = () => selectTab(tab);
        const onTabKey = (e) => {
          const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
          if (!d) return;
          e.preventDefault();
          selectTab(tabs[(i + d + tabs.length) % tabs.length], true);
        };
        tab.addEventListener('click', onClick);
        tab.addEventListener('keydown', onTabKey);
        tabHandlers.push([tab, onClick, onTabKey]);
      });
    }

    /* contact form */
    const form = document.getElementById('contactForm');
    const note = document.getElementById('formNote');
    const onSubmit = (e) => {
      e.preventDefault();
      const d = new FormData(form);
      if (!d.get('name') || !d.get('email')) {
        note.textContent = form.dataset.msgValidate || 'Please add your name and email so we can reply.';
        return;
      }
      const body = ['Name: ' + d.get('name'), 'Company: ' + d.get('company'),
        'Country: ' + d.get('country'), 'Product interest: ' + d.get('product'),
        '', d.get('message')].join('\n');
      location.href = 'mailto:export.sales@dakahlia.com'
        + '?subject=' + encodeURIComponent('Export enquiry — ' + (d.get('company') || d.get('name')))
        + '&body=' + encodeURIComponent(body);
      note.textContent = form.dataset.msgSending || 'Opening your email client… If nothing happens, write to export.sales@dakahlia.com.';
    };
    if (form) form.addEventListener('submit', onSubmit);

    /* footer year */
    const yr = document.getElementById('yr');
    if (yr) yr.textContent = new Date().getFullYear();

    return () => {
      onParallax && removeEventListener('scroll', onParallax);
      if (burger) { burger.removeEventListener('click', onBurger); removeEventListener('keydown', onKey); }
      menuLinks.forEach((a) => a.removeEventListener('click', closeMenu));
      tabHandlers.forEach(([t, c, k]) => { t.removeEventListener('click', c); t.removeEventListener('keydown', k); });
      form && form.removeEventListener('submit', onSubmit);
      io.disconnect();
    };
  }, []);

  return null;
}
