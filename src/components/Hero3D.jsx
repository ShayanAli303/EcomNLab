import { useEffect, useRef } from 'react';
import '../hero3d/hero3d.css';
import { initHero3D } from '../hero3d/engine.js';

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

export default function Hero3D({ onProgress, onReady }) {
  const rootRef = useRef(null);
  const cbRef = useRef({ onProgress, onReady });
  cbRef.current = { onProgress, onReady };

  useEffect(() => {
    let cleanup = null;
    let dead = false;
    const ready = () => { if (cbRef.current.onReady) cbRef.current.onReady(); };

    (async () => {
      try { await loadScript('/vendor/three.min.js'); } catch (e) { /* engine fallback handles it */ }
      if (dead) return;
      if (!rootRef.current || !window.THREE) { ready(); return; }
      const manager = new window.THREE.LoadingManager();
      manager.onProgress = (url, loaded, total) => {
        if (cbRef.current.onProgress) cbRef.current.onProgress(Math.round((loaded / total) * 100));
      };
      try {
        cleanup = initHero3D(rootRef.current, {
          manager,
          onFirstFrame: () => ready(),
          onError: () => ready()
        });
      } catch (e) {
        ready();
      }
    })();

    return () => { dead = true; if (cleanup) cleanup(); };
  }, []);

  return (
    <section className="h3d" ref={rootRef} aria-label="EcomNLab 3D intro">
      <div className="h3d-stage">
        <div className="h3d-gl"></div>
        <div className="h3d-scrim"></div>

        <div className="h3d-brand">Ecom<span className="n-blue">NLab</span></div>

        <section className="h3d-panel h3d-hero-panel" data-stage="0">
          <div className="h3d-glass">
            <div className="h3d-eyebrow">EcomNLab</div>
            <h1>We manage your accounts.<br /><span className="grad-text">We bring the sales.</span></h1>
            <p>Scroll and ride through everything we handle for you.</p>
          </div>
        </section>

        <section className="h3d-panel h3d-right" data-stage="1">
          <div className="h3d-glass">
            <div className="h3d-eyebrow">Stop 01 · E-commerce Management</div>
            <h2>Every account, <span className="grad-text">fully managed</span></h2>
            <p>Listings, prices, orders and ads, handled by our team.</p>
            <div className="h3d-chips"><span>Amazon</span><span>TikTok Shop</span><span>Walmart</span><span>Shopify</span><span>eBay</span><span>Etsy</span></div>
          </div>
        </section>

        <section className="h3d-panel" data-stage="2">
          <div className="h3d-glass">
            <div className="h3d-eyebrow">Stop 02 · Website Development</div>
            <h2>Websites built <span className="grad-text">to sell</span></h2>
            <p>Fast stores and websites that turn visitors into buyers.</p>
          </div>
        </section>

        <section className="h3d-panel h3d-right" data-stage="3">
          <div className="h3d-glass">
            <div className="h3d-eyebrow">Stop 03 · SEO &amp; Content</div>
            <h2>Found first, <span className="grad-text">bought first</span></h2>
            <p>Listings and content that rank higher, so buyers find you first.</p>
          </div>
        </section>

        <section className="h3d-panel" data-stage="4">
          <div className="h3d-glass">
            <div className="h3d-eyebrow">Stop 04 · AI Agents</div>
            <h2>A team that <span className="grad-text">never sleeps</span></h2>
            <p>Agents answering customers and taking orders for you, day and night.</p>
            <div className="h3d-chat"><div className="h3d-b h3d-q">Hi, is my order on the way?</div><div className="h3d-b h3d-a">Yes, it arrives Thursday. Anything else I can do?</div></div>
          </div>
        </section>

        <section className="h3d-panel h3d-right" data-stage="5">
          <div className="h3d-glass">
            <div className="h3d-eyebrow">Stop 05 · Automation</div>
            <h2>Growth on <span className="grad-text">autopilot</span></h2>
            <p>Orders, invoices and reports handled automatically, every day.</p>
          </div>
        </section>

        <section className="h3d-panel h3d-finale-panel" data-stage="6">
          <div className="h3d-glass">
            <div className="h3d-eyebrow">EcomNLab</div>
            <h2>We manage. <span className="grad-text">You grow.</span></h2>
            <p>Your accounts, your orders, your growth. Handled.</p>
          </div>
        </section>

        <div className="h3d-dots"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
        <div className="h3d-hint">Scroll to explore<span className="h3d-wheel"></span></div>
        <div className="h3d-progress"><span className="h3d-bar"></span></div>
        <div className="h3d-fallback"><div><h2>3D could not start</h2><p>Please open this page in a current browser with hardware acceleration on.</p></div></div>
      </div>
    </section>
  );
}
