'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { geoOrthographic, geoPath, geoGraticule10, geoDistance } from 'd3-geo';
import { feature } from 'topojson-client';
import worldTopo from '@/data/countries-110m.json';

const EGYPT_ID = '818';
const HUB = { lon: 30.8, lat: 26.8 };

const DESTINATIONS = [
  { key: 'r1', lon: 10, lat: 51 },   // Europe
  { key: 'r2', lon: -2, lat: 54 },   // United Kingdom
  { key: 'r3', lon: 60, lat: 61 },   // Russia
  { key: 'r4', lon: 68, lat: 48 },   // CIS
  { key: 'r5', lon: 45, lat: 24 },   // Middle East
  { key: 'r6', lon: 105, lat: 35 },  // Asia
  { key: 'r7', lon: -98, lat: 39 },  // North America
  { key: 'r8', lon: -47, lat: -15 }, // Brazil
  { key: 'r9', lon: -76, lat: -10 }, // Peru
  { key: 'r10', lon: -64, lat: -34 }, // Argentina
  { key: 'r11', lon: -71, lat: -33 }, // Chile
  { key: 'r12', lon: -74, lat: 4 },   // Colombia
];

const SIZE = 480;
const ROTATE_SPEED = 0.045; // degrees per tick
const TICK_MS = 30;

export default function GlobeMap({ labels = {}, products = {} }) {
  const svgRef = useRef(null);
  const wrapRef = useRef(null);
  const rotationRef = useRef([-HUB.lon, -18]);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const lockedRef = useRef(null);
  const nodeElsRef = useRef({});
  const labelsRef = useRef(labels);
  const [tooltip, setTooltip] = useState(null); // { key, x, y }

  labelsRef.current = labels;

  const { countries, egypt, graticule } = useMemo(() => {
    const fc = feature(worldTopo, worldTopo.objects.countries);
    return {
      countries: fc,
      egypt: fc.features.find((f) => f.id === EGYPT_ID) || null,
      graticule: geoGraticule10(),
    };
  }, []);

  useEffect(() => {
    const svg = svgRef.current;
    const wrap = wrapRef.current;
    if (!svg || !wrap) return;

    const sphere = svg.querySelector('.globe__sphere');
    const land = svg.querySelector('.globe__land');
    const grat = svg.querySelector('.globe__grat');
    const egyptPath = svg.querySelector('.globe__egypt');
    const routesG = svg.querySelector('.globe__routes');
    const nodesG = svg.querySelector('.globe__nodes');

    // Clear any previously-built nodes first — otherwise React's dev-mode
    // double-invoked effect (or a parent re-render with a new `labels`
    // object) appends a second set on top of the first, showing duplicates.
    routesG.innerHTML = '';
    nodesG.innerHTML = '';

    const projection = geoOrthographic()
      .scale(SIZE / 2.18)
      .translate([SIZE / 2, SIZE / 2])
      .clipAngle(90);
    const pathGen = geoPath(projection);

    // Build persistent DOM nodes once, so CSS transitions can animate on
    // appearance instead of the elements being torn down every tick.
    const els = {};
    DESTINATIONS.forEach((d, i) => {
      const draw = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      draw.setAttribute('class', 'globe__route globe__route--draw');
      draw.setAttribute('pathLength', '1');
      draw.setAttribute('fill', 'none');

      const flow = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      flow.setAttribute('class', 'globe__route globe__route--flow');
      flow.setAttribute('fill', 'none');
      flow.style.animationDelay = `${i * 0.18}s`;

      routesG.appendChild(draw);
      routesG.appendChild(flow);

      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'globe__node');
      g.dataset.key = d.key;
      g.style.setProperty('--d', `${i * 0.3}s`);
      g.innerHTML = `
        <circle r="9" class="globe__pulse"></circle>
        <circle r="9" class="globe__hitarea"></circle>
        <circle r="3.4" class="globe__dot"></circle>`;
      nodesG.appendChild(g);

      const showFor = (key, node) => {
        const wrapRect = wrap.getBoundingClientRect();
        const svgRect = svg.getBoundingClientRect();
        const scale = svgRect.width / SIZE;
        const offsetX = svgRect.left - wrapRect.left;
        const offsetY = svgRect.top - wrapRect.top;
        const rawX = offsetX + (parseFloat(node.dataset.x) || 0) * scale;
        const rawY = offsetY + (parseFloat(node.dataset.y) || 0) * scale;
        const clampedX = Math.max(70, Math.min(wrapRect.width - 70, rawX));
        setTooltip({ key, gx: clampedX, gy: Math.max(56, rawY) });
      };

      const onEnter = () => {
        if (lockedRef.current) return;
        pausedRef.current = true;
        g.classList.add('is-hover');
        showFor(d.key, g);
      };
      const onLeave = () => {
        if (lockedRef.current) return;
        pausedRef.current = false;
        g.classList.remove('is-hover');
        setTooltip(null);
      };
      const onToggle = (e) => {
        e.stopPropagation();
        if (lockedRef.current === d.key) {
          lockedRef.current = null;
          pausedRef.current = false;
          g.classList.remove('is-hover');
          setTooltip(null);
          return;
        }
        Object.values(els).forEach((n) => n.g.classList.remove('is-hover'));
        lockedRef.current = d.key;
        pausedRef.current = true;
        g.classList.add('is-hover');
        showFor(d.key, g);
      };
      g.addEventListener('mouseenter', onEnter);
      g.addEventListener('mouseleave', onLeave);
      g.addEventListener('focus', onEnter);
      g.addEventListener('blur', onLeave);
      g.addEventListener('click', onToggle);
      g.setAttribute('tabindex', '0');
      g.setAttribute('role', 'button');
      g.setAttribute('aria-label', labelsRef.current[d.key] || '');

      els[d.key] = { draw, flow, g };
    });
    nodeElsRef.current = els;

    const onHubEnter = () => { if (!lockedRef.current) pausedRef.current = true; };
    const onHubLeave = () => { if (!lockedRef.current) pausedRef.current = false; };
    egyptPath.addEventListener('mouseenter', onHubEnter);
    egyptPath.addEventListener('mouseleave', onHubLeave);

    const closeTooltip = () => {
      if (!lockedRef.current) return;
      const prev = els[lockedRef.current];
      if (prev) prev.g.classList.remove('is-hover');
      lockedRef.current = null;
      pausedRef.current = false;
      setTooltip(null);
    };
    const onDocPointerDown = (e) => {
      if (!wrap.contains(e.target)) closeTooltip();
    };
    const onSvgBgClick = (e) => {
      if (e.target === svg || e.target === sphere || e.target === land || e.target === grat) closeTooltip();
    };
    document.addEventListener('pointerdown', onDocPointerDown);
    svg.addEventListener('click', onSvgBgClick);

    const isVisible = (lon, lat) => {
      const c = projection.rotate();
      const centerLon = -c[0];
      const centerLat = -c[1];
      return geoDistance([lon, lat], [centerLon, centerLat]) < Math.PI / 2 - 0.06;
    };

    const render = () => {
      projection.rotate(rotationRef.current);
      sphere.setAttribute('d', pathGen({ type: 'Sphere' }));
      land.setAttribute('d', pathGen(countries));
      grat.setAttribute('d', pathGen(graticule));
      if (egypt) egyptPath.setAttribute('d', pathGen(egypt));

      DESTINATIONS.forEach((d) => {
        const { draw, flow, g } = els[d.key];
        const visible = isVisible(d.lon, d.lat);
        const p = projection([d.lon, d.lat]);

        if (visible && p) {
          const arc = { type: 'LineString', coordinates: [[HUB.lon, HUB.lat], [d.lon, d.lat]] };
          const arcD = pathGen(arc);
          if (arcD) { draw.setAttribute('d', arcD); flow.setAttribute('d', arcD); }
          g.setAttribute('transform', `translate(${p[0]},${p[1]})`);
          g.dataset.x = p[0]; g.dataset.y = p[1];
          g.classList.add('is-visible');
          draw.classList.add('is-visible');
          flow.classList.add('is-visible');
        } else {
          g.classList.remove('is-visible');
          draw.classList.remove('is-visible');
          flow.classList.remove('is-visible');
        }
      });
    };

    render();

    // Drag-to-rotate: grab anywhere on the globe and spin it freely.
    let lastX = 0, lastY = 0, resumeTimer = null;
    const DRAG_SENS = 0.4;

    const onPointerDown = (e) => {
      draggingRef.current = true;
      pausedRef.current = true;
      if (resumeTimer) clearTimeout(resumeTimer);
      lastX = e.clientX; lastY = e.clientY;
      svg.setPointerCapture?.(e.pointerId);
      wrap.classList.add('is-dragging');
    };
    const onPointerMove = (e) => {
      if (!draggingRef.current) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      const [lambda, phi] = rotationRef.current;
      const nextPhi = Math.max(-80, Math.min(80, phi - dy * DRAG_SENS));
      rotationRef.current = [lambda + dx * DRAG_SENS, nextPhi];
      render();
    };
    const onPointerUp = (e) => {
      if (!draggingRef.current) return;
      draggingRef.current = false;
      wrap.classList.remove('is-dragging');
      svg.releasePointerCapture?.(e.pointerId);
      resumeTimer = setTimeout(() => { if (!lockedRef.current) pausedRef.current = false; }, 900);
    };
    svg.addEventListener('pointerdown', onPointerDown);
    svg.addEventListener('pointermove', onPointerMove);
    svg.addEventListener('pointerup', onPointerUp);
    svg.addEventListener('pointercancel', onPointerUp);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let id = null;
    if (!prefersReducedMotion) {
      id = setInterval(() => {
        if (!pausedRef.current) {
          rotationRef.current = [rotationRef.current[0] + ROTATE_SPEED, rotationRef.current[1]];
        }
        render();
      }, TICK_MS);
    }
    return () => {
      if (id) clearInterval(id);
      if (resumeTimer) clearTimeout(resumeTimer);
      egyptPath.removeEventListener('mouseenter', onHubEnter);
      egyptPath.removeEventListener('mouseleave', onHubLeave);
      svg.removeEventListener('pointerdown', onPointerDown);
      svg.removeEventListener('pointermove', onPointerMove);
      svg.removeEventListener('pointerup', onPointerUp);
      svg.removeEventListener('pointercancel', onPointerUp);
      document.removeEventListener('pointerdown', onDocPointerDown);
      svg.removeEventListener('click', onSvgBgClick);
    };
  }, [countries, egypt, graticule]);

  return (
    <div className="globe__wrap" ref={wrapRef}>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="globe__svg"
        role="img"
        aria-label={labels.ariaLabel || 'Rotating globe showing Dakahlia export destinations'}
      >
        <defs>
          <radialGradient id="globeShade" cx="38%" cy="32%" r="72%">
            <stop offset="0%" stopColor="rgba(255,255,255,.16)" />
            <stop offset="55%" stopColor="rgba(255,255,255,0)" />
            <stop offset="100%" stopColor="rgba(0,0,0,.35)" />
          </radialGradient>
        </defs>
        <path className="globe__sphere" />
        <path className="globe__grat" fill="none" />
        <path className="globe__land" />
        <path className="globe__egypt" tabIndex="0" role="button" aria-label={labels.hub || 'Egypt'} />
        <g className="globe__routes" />
        <g className="globe__nodes" />
        <circle cx={SIZE / 2} cy={SIZE / 2} r={SIZE / 2.18} fill="url(#globeShade)" className="globe__shade" />
      </svg>

      {tooltip && (
        <div className="globe__tip" style={{ left: `${tooltip.gx}px`, top: `${tooltip.gy}px` }}>
          <p className="globe__tip-t">{labels[tooltip.key]}</p>
          <p className="globe__tip-k">{labels.exportsLabel || 'Exports'}</p>
          <ul className="globe__tip-list">
            {(products[tooltip.key] || []).map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
}
