import { useEffect, useRef } from 'react';

/*
 * Parallax - lightweight scroll-parallax photo layer.
 *
 * One shared rAF-throttled scroll/resize engine drives every registered
 * layer. Each layer is overscanned (see .px-layer in index.css) and moved
 * with transform: translate3d only - no layout work, no per-frame reads
 * beyond a single getBoundingClientRect per visible layer.
 *
 * - range: max background travel in px on desktop (halved-ish on mobile).
 * - prefers-reduced-motion: the engine never starts; layers stay static.
 * - Layers outside the viewport are skipped.
 */

const REDUCED =
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const layers = new Set();
let started = false;
let ticking = false;

function updateLayers() {
  ticking = false;
  const vh = window.innerHeight;
  const mobile = window.innerWidth < 760;
  layers.forEach((entry) => {
    const rect = entry.frame.getBoundingClientRect();
    if (rect.bottom < -80 || rect.top > vh + 80) return;
    const range = mobile ? entry.range * 0.45 : entry.range;
    const rel = (rect.top + rect.height / 2 - vh / 2) / (vh / 2 + rect.height / 2);
    const clamped = Math.max(-1, Math.min(1, rel));
    entry.layer.style.transform = `translate3d(0, ${(-clamped * range).toFixed(1)}px, 0)`;
  });
}

function requestUpdate() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(updateLayers);
}

function ensureEngine() {
  if (started || REDUCED) return;
  started = true;
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  requestUpdate();
}

export default function Parallax({
  src,
  alt = '',
  range = 48,
  className = '',
  eager = false,
  children
}) {
  const frameRef = useRef(null);
  const layerRef = useRef(null);

  useEffect(() => {
    if (REDUCED) return undefined;
    const entry = { frame: frameRef.current, layer: layerRef.current, range };
    if (!entry.frame || !entry.layer) return undefined;
    layers.add(entry);
    ensureEngine();
    requestUpdate();
    return () => layers.delete(entry);
  }, [range]);

  return (
    <div className={`px-frame ${className}`} ref={frameRef}>
      <div className="px-layer" ref={layerRef}>
        <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      </div>
      {children}
    </div>
  );
}
