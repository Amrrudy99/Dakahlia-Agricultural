'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { makeT, localeHref } from '@/lib/i18n';
import '@/styles/potato-experience.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Six scenes, in story order:
// sacks in storage → one full sack → potatoes spilling out → loose fresh
// potatoes → sliced → chips (the finished product).
const IMG = {
  s1: '/assets/img/potato-experience/s1-sacks-three.png',
  s2: '/assets/img/potato-experience/s2-sack-full.png',
  s3: '/assets/img/potato-experience/s3-sack-spill.png',
  s4: '/assets/img/potato-experience/s4-pile.png',
  s5: '/assets/img/potato-experience/s5-slices.png',
  s6: '/assets/img/potato-experience/s6-chips.png',
};

const ALT = {
  s1: 'Sacks of Dakahlia potatoes in storage',
  s2: 'A full burlap sack of potatoes',
  s3: 'Potatoes spilling out of a burlap sack',
  s4: 'Freshly harvested loose Dakahlia potatoes',
  s5: 'A potato sliced into floating rounds',
  s6: 'Golden potato chips — the finished product',
};

// One continuous, scroll-scrubbed cinematic sequence across 6 scenes.
// Built as a single pinned ScrollTrigger timeline (not discrete sections),
// driven by Lenis for smooth inertia. Falls back to a simple static stack
// under `prefers-reduced-motion`. The opening scene is visible by CSS
// default (not JS-dependent) so a script failure never blanks the page.
export default function PotatoExperience({ locale }) {
  const t = makeT(locale);
  const h = (p) => localeHref(locale, p);

  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const bgRef = useRef(null);
  const sceneRefs = {
    s1: useRef(null), s2: useRef(null), s3: useRef(null),
    s4: useRef(null), s5: useRef(null), s6: useRef(null),
  };
  const heroEyebrowRef = useRef(null);
  const heroHeadRef = useRef(null);
  const heroSubRef = useRef(null);
  const scrollHintRef = useRef(null);
  const finalHeadRef = useRef(null);
  const finalSubRef = useRef(null);
  const finalCtaRef = useRef(null);
  const progressFillRef = useRef(null);

  useEffect(() => {
    let lenis;
    let rafId;
    let onResize;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const s = sceneRefs;

    const ctx = gsap.context(() => {
      // ── Opening entrance (not scroll-tied): hero settles in on load ──
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .fromTo(s.s1.current, { opacity: 0, scale: .88, y: 30 }, { opacity: 1, scale: 1, y: 0, duration: 1.3 }, 0)
        .fromTo(heroEyebrowRef.current, { opacity: 0 }, { opacity: 1, duration: .8 }, .25)
        .fromTo(heroHeadRef.current, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .9 }, .35)
        .fromTo(heroSubRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .8 }, .5)
        .fromTo(scrollHintRef.current, { opacity: 0 }, { opacity: 1, duration: .6 }, .8);

      // gentle ambient float on the opening scene while idle
      gsap.to(s.s1.current, {
        y: '+=10', duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.4,
      });

      if (prefersReducedMotion) return;

      const isNarrow = window.innerWidth < 720;
      const scrollLength = isNarrow ? window.innerHeight * 3.2 : window.innerHeight * 4.2;

      // ── Master pinned scroll timeline ──────────────────────────────
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: `+=${scrollLength}`,
          scrub: 1,
          pin: stageRef.current,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (progressFillRef.current) progressFillRef.current.style.height = `${self.progress * 100}%`;
          },
        },
        defaults: { ease: 'none' },
      });

      // background evolves: cream → warm beige → earth → golden → clean cream
      tl.to(bgRef.current, { backgroundPosition: '0 100%', duration: 10 }, 0);
      // fade the intro copy away as the journey begins
      tl.to([heroEyebrowRef.current, heroHeadRef.current, heroSubRef.current, scrollHintRef.current],
        { opacity: 0, y: -20, duration: .6 }, 0);

      // ── One continuous transformation, not six sections ──────────────
      // Simple, centred scale + blur crossfade — no positional left/right
      // offsets (which made each scene feel like its own object entering
      // from a side), and the outgoing/incoming tweens genuinely overlap
      // in time so the two blur together mid-swap instead of one finishing
      // before the next begins.
      const order = ['s1', 's2', 's3', 's4', 's5', 's6'];
      let pos = .2;
      const HOLD = .55;
      const XFORM = 1.1;
      const OVERLAP = .5; // how much the next arrival overlaps this departure

      order.forEach((key, i) => {
        const outEl = s[key].current;
        const inEl = s[order[i + 1]]?.current;

        if (i > 0) {
          tl.fromTo(outEl,
            { opacity: 0, scale: 1.12, filter: 'blur(22px)' },
            { opacity: 1, scale: 1, filter: 'blur(0px)', duration: XFORM, ease: 'power2.out' }, pos);
          pos += XFORM - OVERLAP;
        }

        // hold: a living object, not a frozen photo
        tl.to(outEl, { y: -10, scale: 1.015, duration: HOLD, ease: 'sine.inOut' }, pos);
        pos += HOLD;

        if (inEl) {
          tl.to(outEl,
            { opacity: 0, scale: .88, filter: 'blur(22px)', duration: XFORM, ease: 'power2.in' }, pos);
          pos += XFORM - OVERLAP;
        }
      });

      // Final copy + CTA, once the chips (last) scene has settled
      tl.fromTo(finalHeadRef.current, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .9, ease: 'power3.out' }, pos - 0.3)
        .fromTo(finalSubRef.current, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .8, ease: 'power3.out' }, '<0.15')
        .fromTo(finalCtaRef.current, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .7, ease: 'power3.out' }, '<0.15');

      // ── Lenis smooth scroll, synced to ScrollTrigger ──────────────────
      lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      const raf = (time) => { lenis.raf(time * 1000); rafId = requestAnimationFrame(raf); };
      rafId = requestAnimationFrame(raf);
      gsap.ticker.lagSmoothing(0);

      onResize = () => ScrollTrigger.refresh();
      window.addEventListener('resize', onResize);
    }, rootRef);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (lenis) lenis.destroy();
      if (onResize) window.removeEventListener('resize', onResize);
      ctx.revert();
    };
  }, []);

  return (
    <div className="potx" ref={rootRef}>
      <div className="potx__progress" aria-hidden="true">
        <div className="potx__progress-track"><div className="potx__progress-fill" ref={progressFillRef} /></div>
      </div>

      <div className="potx__stage" ref={stageRef}>
        <div className="potx__bg" ref={bgRef} aria-hidden="true" />
        <div className="potx__soil potx__soil--a" aria-hidden="true" />
        <div className="potx__soil potx__soil--b" aria-hidden="true" />

        {Object.keys(IMG).map((key) => (
          <div className={`potx__layer potx__layer--${key}`} ref={sceneRefs[key]} key={key}>
            <img src={IMG[key]} alt={ALT[key]} />
          </div>
        ))}

        <div className="potx__copy potx__copy--hero">
          <p className="potx__eyebrow" ref={heroEyebrowRef}>{t('products.potatoes.experience.eyebrow')}</p>
          <h1 className="potx__headline" ref={heroHeadRef}>{t('products.potatoes.experience.headline')}</h1>
          <p className="potx__sub" ref={heroSubRef}>{t('products.potatoes.experience.sub')}</p>
        </div>

        <div className="potx__copy potx__copy--final">
          <h2 className="potx__headline" ref={finalHeadRef}>{t('products.potatoes.experience.finalHeadline')}</h2>
          <p className="potx__sub" ref={finalSubRef}>{t('products.potatoes.experience.finalSub')}</p>
          <a className="potx__cta" ref={finalCtaRef} href={h('/#products')}>
            {t('products.potatoes.experience.cta')} →
          </a>
        </div>

        <div className="potx__scroll" ref={scrollHintRef} aria-hidden="true">
          <span>{t('products.potatoes.experience.scroll')}</span>
          <i />
        </div>
      </div>
    </div>
  );
}
