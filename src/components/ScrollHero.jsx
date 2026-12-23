import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import SplitText from './SplitText/SplitText.jsx';
import BlurText from './BlurText/BlurText.jsx';
import GradientText from './GradientText.jsx';
import ShinyText from './ShinyText.jsx';
import RotatingText from './RotatingText.jsx';
import Magnet from './Magnet/Magnet.jsx';

/*
 * ScrollHero - Apple-style scroll-scrubbed frame-sequence hero.
 *
 * A 300vh section pins a 100vh sticky viewport. A <canvas> draws one of
 * 179 WebP frames (public/frames/, extracted from the fixed hero master
 * video: plane drops cargo at a warehouse, the top box glows into an
 * e-commerce control room, then marketplace logos, service cards and the
 * EcomNLab brand close) mapped to scroll progress. The hero copy stays
 * overlaid and readable throughout; three short caption beats crossfade
 * with the animation stages.
 *
 * - All frames preload; frame 0 is the poster until they arrive.
 * - Scroll updates are rAF-throttled and the drawn progress eases toward
 *   the target, so scrubbing feels smooth in both directions.
 * - Canvas is sized with devicePixelRatio (capped) and draws cover-fit
 *   with a focal point on the subject, so mobile crops keep the box in view.
 * - prefers-reduced-motion: no scrub - the final composed frame is shown.
 */

const FRAME_COUNT = 179;
const framePath = (i) => `/frames/frame_${String(i).padStart(3, '0')}.webp`;
const FOCAL = { x: 0.5, y: 0.5 }; // subject centre in the source frames

const BEATS = [
  'Shipped from anywhere. Sold everywhere.',
  'Every marketplace, one control room',
  'Growth on autopilot',
];

export default function ScrollHero() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const beatRefs = useRef([]);
  const barRef = useRef(null);
  const hintRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const images = new Array(FRAME_COUNT).fill(null);
    let destroyed = false;
    let currentIdx = -1;
    let target = 0;
    let current = 0;
    let rafId = 0;
    let inView = true;
    let activeBeat = -1;

    const draw = (idx) => {
      const img = images[idx];
      if (!img || destroyed) return;
      const cw = canvas.width;
      const ch = canvas.height;
      if (!cw || !ch) return;
      // cover-fit with focal point: crop the source so the subject stays framed
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const sw = cw / scale;
      const sh = ch / scale;
      const sx = Math.min(Math.max(FOCAL.x * img.naturalWidth - sw / 2, 0), img.naturalWidth - sw);
      const sy = Math.min(Math.max(FOCAL.y * img.naturalHeight - sh / 2, 0), img.naturalHeight - sh);
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);
      currentIdx = idx;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = Math.round(canvas.clientWidth * dpr);
      const h = Math.round(canvas.clientHeight * dpr);
      if (w && h && (w !== canvas.width || h !== canvas.height)) {
        canvas.width = w;
        canvas.height = h;
        const idx = currentIdx < 0 ? 0 : currentIdx;
        currentIdx = -1;
        draw(idx);
      }
    };

    const setBeat = (b) => {
      if (b === activeBeat) return;
      activeBeat = b;
      beatRefs.current.forEach((el, i) => {
        if (!el) return;
        const on = i === b;
        el.style.opacity = on ? '1' : '0';
        el.style.transform = on ? 'translateY(0)' : 'translateY(10px)';
      });
    };

    const applyProgress = (p) => {
      const idx = Math.round(p * (FRAME_COUNT - 1));
      if (idx !== currentIdx) draw(idx);
      setBeat(p < 0.38 ? 0 : p < 0.72 ? 1 : 2);
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      if (hintRef.current) hintRef.current.style.opacity = String(Math.max(0, 1 - p * 7));
    };

    // Preload every frame; frame 0 paints as soon as it lands (poster).
    for (let i = 0; i < FRAME_COUNT; i += 1) {
      const im = new Image();
      im.src = framePath(i);
      im.onload = () => {
        images[i] = im;
        if (destroyed) return;
        if (reduced) {
          if (i === FRAME_COUNT - 1) draw(FRAME_COUNT - 1);
        } else if (i === 0 && currentIdx < 0) {
          draw(0);
        } else if (i === Math.round(current * (FRAME_COUNT - 1))) {
          currentIdx = -1;
          applyProgress(current);
        }
      };
    }

    resize();
    window.addEventListener('resize', resize);

    if (reduced) {
      // Static final frame, final caption beat, full progress bar.
      setBeat(2);
      if (barRef.current) barRef.current.style.transform = 'scaleX(1)';
      if (hintRef.current) hintRef.current.style.opacity = '0';
      return () => {
        destroyed = true;
        window.removeEventListener('resize', resize);
      };
    }

    const measure = () => {
      const rect = section.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      target = total > 0 ? Math.min(Math.max(-rect.top / total, 0), 1) : 0;
    };

    const loop = () => {
      current += (target - current) * 0.16;
      if (Math.abs(target - current) < 0.0004) current = target;
      applyProgress(current);
      if (inView) rafId = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        cancelAnimationFrame(rafId);
        if (inView) {
          measure();
          rafId = requestAnimationFrame(loop);
        }
      },
      { threshold: 0 }
    );
    io.observe(section);

    const onScroll = () => measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    measure();
    applyProgress(0);

    return () => {
      destroyed = true;
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section className="shero" id="top" ref={sectionRef}>
      <div className="shero-sticky">
        <canvas className="shero-canvas" ref={canvasRef} aria-hidden="true" />
        <div className="shero-scrim" />
        <div className="wrap shero-grid">
          <div>
            <div className="hero-eyebrow">
              <ShinyText text="✦ E-COMMERCE GROWTH PARTNER" speed={3} color="#9db4d4" shineColor="#ffffff" />
            </div>
            <h1>
              <SplitText text="We Grow Brands on" tag="span" splitType="words" delay={70} duration={0.9} ease="power3.out" from={{ opacity: 0, y: 44 }} to={{ opacity: 1, y: 0 }} threshold={0.1} />
              <br />
              <GradientText colors={['#15cffe', '#019dff', '#1d6dce', '#15cffe']} animationSpeed={7}>
                Amazon, TikTok Shop &amp; Beyond
              </GradientText>
            </h1>
            <div className="hero-sub">
              <BlurText text="From listings and store design to ads and scroll-stopping video - EcomNLab runs your entire online storefront, so you can focus on selling." animateBy="words" delay={85} />
            </div>
            <div className="hero-rotator">
              <span>Specialists in</span>
              <RotatingText texts={['Amazon', 'TikTok Shop', 'eBay', 'Etsy', 'Shopify']} mainClassName="rotator-pill" rotationInterval={2200} splitBy="characters" staggerDuration={0.02} />
            </div>
            <div className="hero-cta">
              <Magnet padding={70} magnetStrength={3}>
                <a className="btn btn-primary" href="#audit-form">Get a Free Store Audit <ArrowRight size={18} /></a>
              </Magnet>
              <a className="btn btn-ghost" href="#services">Explore Services</a>
            </div>
            <div className="hero-stats">
              <span><b>5</b> Marketplaces</span><i>•</i>
              <span><b>360°</b> Store Management</span><i>•</i>
              <span><b>Design + Marketing</b> Under One Roof</span>
            </div>
            <div className="shero-beats" aria-hidden="true">
              {BEATS.map((b, i) => (
                <span
                  key={b}
                  className="shero-beat"
                  ref={(el) => { beatRefs.current[i] = el; }}
                  style={i === 0 ? { opacity: 1 } : undefined}
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
          <div className="hero-visual shero-visual">
            <div className="hero-brand">
              <div className="hero-logo-card">
                <img src="/logo.jpeg" alt="EcomNLab - E-commerce and IT Solutions" />
              </div>
              <p className="hero-logo-caption">E-commerce × IT Solutions</p>
            </div>
          </div>
        </div>
        <div className="shero-hint" ref={hintRef}>Scroll to see it grow</div>
        <div className="shero-progress"><span ref={barRef} /></div>
      </div>
    </section>
  );
}
