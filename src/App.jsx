import { useState, useEffect } from 'react';
import {
  ArrowRight, Check, Menu, X, ShoppingBag, Palette, MonitorSmartphone, SearchCheck,
  Megaphone, Clapperboard, Package, Music2, Gavel, Store, Plus,
  Phone, MapPin, Clock, Send
} from 'lucide-react';

const FacebookIcon = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
);
const InstagramIcon = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
);
const TikTokIcon = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path d={BRAND_PATHS.tiktok} fill="currentColor" /></svg>
);

import Hero3D from './components/Hero3D.jsx';
import Magnet from './components/Magnet/Magnet.jsx';
import Parallax from './components/Parallax.jsx';
import CircularCarousel from './components/CircularCarousel';
import LogoLoop from './components/LogoLoop.jsx';
import ScrollVelocity from './components/ScrollVelocity.jsx';
import SpotlightCard from './components/SpotlightCard.jsx';
import MagicBento from './components/MagicBento.jsx';
import CountUp from './components/CountUp/CountUp.jsx';
import CardSwap, { Card } from './components/CardSwap.jsx';
import FolderFloat from './components/FolderFloat.jsx';
import FlyingButton from './components/FlyingButton.jsx';
import GlassIcons from './components/GlassIcons.jsx';
import FadeContent from './components/FadeContent/FadeContent.jsx';
import StarBorder from './components/StarBorder.jsx';
import ScrollStack, { ScrollStackItem } from './components/ScrollStack.jsx';
import PixelCard from './components/PixelCard.jsx';
import { BRAND_PATHS } from './brandLogos.js';

function useWindowWidth() {
  const [w, setW] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1280));
  useEffect(() => {
    const on = () => setW(window.innerWidth);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return w;
}

const FB_URL = 'https://www.facebook.com/ecomnlab';
const IG_URL = 'https://www.instagram.com/ecomnlab';
const TIKTOK_URL = 'https://www.tiktok.com/@ecom.n.lab';
const FORM_EMAIL = 'info@ecomnlab.com';

/* Placeholder contact details (US 555 fictional-use phone range, sample US address) -
   shown in the footer and the audit-form section. Replace with real details when available. */
const PHONE_DISPLAY = '+1 (555) 013-4472';
const PHONE_TEL = 'tel:+15550134472';
const ADDRESS_LINES = ['1200 Market Street, Suite 400', 'Wilmington, DE 19801, USA'];

function scrollToForm() {
  const el = document.getElementById('audit-form');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

const SERVICES = [
  { icon: ShoppingBag, title: 'E-commerce Management', text: 'Listings, store presentation and catalog optimization across Amazon, TikTok Shop, eBay, Etsy and Shopify - handled end to end.' },
  { icon: Palette, title: 'Graphic Design & Branding', text: 'Logos, brand identities and store graphics that make your products impossible to ignore.' },
  { icon: MonitorSmartphone, title: 'Website Development', text: 'Fast, responsive websites and Shopify stores built to convert visitors into buyers.' },
  { icon: SearchCheck, title: 'SEO & Content Optimization', text: 'Keyword-rich listings and content that rank higher in search - and sell more.' },
  { icon: Megaphone, title: 'Digital Marketing & Ads', text: 'Campaigns and scroll-stopping ad creatives for TikTok, Meta and Amazon Ads.' },
  { icon: Clapperboard, title: 'Video Editing & Production', text: 'Product videos and social media content edited to grab attention in the first 3 seconds.' }
];

const PLATFORMS = [
  {
    name: 'Amazon', icon: Package,
    points: ['Listing optimization with keyword-rich titles and A+ style content', 'Storefront presentation that looks like a real brand', 'Catalog cleanup and variation management'],
    benefit: 'Better listings, better ranking, more sales.'
  },
  {
    name: 'TikTok Shop', icon: Music2,
    points: ['Shop setup and product pinning done for you', 'Short-form product videos that are built to sell', 'Affiliate and LIVE selling support'],
    benefit: 'Turn scrollers into buyers, where attention already lives.'
  },
  {
    name: 'eBay', icon: Gavel,
    points: ['Catalog organization across your whole inventory', 'Listing templates that keep the store consistent', 'Pricing and presentation improvements'],
    benefit: 'A store that looks professional sells at better prices.'
  },
  {
    name: 'Etsy', icon: Store,
    points: ['SEO-focused titles, tags and descriptions', 'Shop branding, banners and listing photo presentation', 'Review and conversion optimization'],
    benefit: 'Stand out in search and look like a brand, not a hobby.'
  },
  {
    name: 'Shopify', icon: ShoppingBag,
    points: ['Store design and theme customization', 'Product page optimization that converts', 'Apps, payments and checkout setup'],
    benefit: 'Your own storefront, designed to convert.'
  }
];

const STEPS = [
  { n: '01', title: 'Free Audit', text: 'We review your store, listings, branding and ads - and show you exactly what is costing you sales.' },
  { n: '02', title: 'Strategy', text: 'A clear plan for your platforms, content and campaigns, matched to your budget and goals.' },
  { n: '03', title: 'Execution', text: 'Our team optimizes, designs and launches - you approve, we do the work.' },
  { n: '04', title: 'Growth', text: 'Monthly reporting and continuous improvement, so the store keeps getting better.' }
];

const QUOTES = [
  { text: '"Our Amazon listings finally rank - and sales followed. EcomNLab just handles everything."', name: 'Amazon Seller', role: 'Home & Kitchen Brand, US' },
  { text: '"The new branding changed everything. Our TikTok Shop looks like a real brand now, and it sells like one."', name: 'TikTok Shop Owner', role: 'Beauty Brand, UK' },
  { text: '"Ads stopped wasting money within the first month. Clear reports, fast replies, real results."', name: 'Shopify Store Owner', role: 'Fashion Store, UAE' }
];

const FAQS = [
  { q: 'Which marketplaces do you manage?', a: 'Amazon, TikTok Shop, eBay, Etsy and Shopify - listings, store presentation and catalog optimization, plus the design, content and marketing around them.' },
  { q: 'Do you work with new sellers?', a: 'Yes. Whether you are launching your first store or scaling an existing one, the free audit shows you exactly where you stand and what to do first.' },
  { q: 'Can you redesign my existing store?', a: 'Absolutely. Store redesign and rebranding is one of our core services - new look, better product pages, and a catalog that is easy to shop.' },
  { q: 'How do we communicate and get reports?', a: 'You get a dedicated point of contact, regular updates on your channels, and a clear monthly report covering sales, work done and what is next.' },
  { q: 'How do we start?', a: 'With a free store audit. We review your store, send you the findings and a growth plan - then you decide. No commitment needed.' }
];

const PLANS = [
  { name: 'Starter', amount: 'Custom', per: 'Quoted after your free audit', features: ['1 marketplace managed', 'Listing optimization (up to 25 products)', 'Monthly performance report', 'Email support'], pop: false },
  { name: 'Growth', amount: 'Custom', per: 'Quoted after your free audit', features: ['Up to 3 marketplaces managed', 'Listing + catalog optimization', 'Design & ad creatives included', 'Product video edits monthly', 'Priority support'], pop: true },
  { name: 'Scale', amount: 'Custom', per: 'Quoted after your free audit', features: ['All 5 marketplaces managed', 'Full store management team', 'Branding & website included', 'Weekly strategy calls', 'Dedicated account manager'], pop: false }
];

const BENTO_ITEMS = [
  { title: 'Sales Reporting', description: 'Track store performance', visual: 'analytics' },
  { title: 'One Dashboard', description: 'All 5 marketplaces, one view', visual: 'dashboard' },
  { title: 'A Full Team Behind Your Store', description: 'Designers, marketers, SEO specialists and video editors working on your brand - without hiring anyone.', visual: 'collaboration', colSpan: 2, rowSpan: 2 },
  { title: 'Listing Optimization System', description: 'Keywords, images and content tuned as one system', visual: 'automation', colSpan: 2, rowSpan: 2 },
  { title: '5 Platforms Connected', description: 'Amazon to Shopify, synced', visual: 'integration' },
  { title: 'Account Health Care', description: 'Policy and account health watched', visual: 'security' }
];

function Nav({ visible }) {
  const [open, setOpen] = useState(false);
  const links = [['Services', '#services'], ['Platforms', '#platforms'], ['Process', '#process'], ['Results', '#results'], ['Pricing', '#pricing'], ['FAQ', '#faq']];
  return (
    <header className={`nav ${visible ? '' : 'nav-hidden'}`}>
      <div className="wrap nav-in">
        <a href="#top" className="nav-logo"><img src="/logo.jpeg" alt="EcomNLab logo" /><span>Ecom<span className="n-blue">n</span>Lab</span></a>
        <nav className="nav-links">{links.map(([t, h]) => <a key={h} href={h}>{t}</a>)}</nav>
        <Magnet padding={60} magnetStrength={3}>
          <a className="btn btn-primary" href="#audit-form">Get a Free Audit</a>
        </Magnet>
        <button className="nav-burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X size={26} /> : <Menu size={26} />}</button>
      </div>
      <div className={`mobile-menu ${open ? 'open' : ''}`}>
        {links.map(([t, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}
        <a href="#audit-form" onClick={() => setOpen(false)}>Get a Free Audit</a>
      </div>
    </header>
  );
}

function BrandGlyph({ name, size = 24 }) {
  if (name === 'tiktok') {
    return (
      <span className="glyph-stack" style={{ width: size, height: size }}>
        <svg viewBox="0 0 24 24" width={size} height={size} className="glyph-off g-cyan" aria-hidden="true"><path d={BRAND_PATHS.tiktok} fill="#25F4EE" /></svg>
        <svg viewBox="0 0 24 24" width={size} height={size} className="glyph-off g-red" aria-hidden="true"><path d={BRAND_PATHS.tiktok} fill="#FE2C55" /></svg>
        <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true"><path d={BRAND_PATHS.tiktok} fill="#FFFFFF" /></svg>
      </span>
    );
  }
  if (name === 'ebay') {
    return (<svg viewBox="0 0 24 24" width={size * 2.1} height={size} style={{ transform: 'scale(1.45)' }} aria-hidden="true"><path d={BRAND_PATHS.ebay} fill="#FFFFFF" /></svg>);
  }
  if (name === 'etsy') {
    return (<svg viewBox="0 0 24 24" width={size * 1.9} height={size} aria-hidden="true"><path d={BRAND_PATHS.etsy} fill="#F1641E" /></svg>);
  }
  const fills = { amazon: '#FF9900', shopify: '#95BF47', walmart: '#FFC220' };
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true"><path d={BRAND_PATHS[name]} fill={fills[name]} /></svg>
  );
}

function Strip() {
  const brands = [
    { key: 'amazon', label: 'amazon', word: true },
    { key: 'tiktok', label: 'TikTok Shop', word: true },
    { key: 'ebay', label: 'eBay', word: false },
    { key: 'etsy', label: 'Etsy', word: false },
    { key: 'shopify', label: 'shopify', word: true }
  ];
  const logos = brands.map(b => ({
    node: (
      <span className="brand-lockup">
        <BrandGlyph name={b.key} />
        {b.word && <span className="brand-word">{b.label}</span>}
      </span>
    ),
    title: b.label
  }));
  return (
    <>
      <div className="strip" id="brands">
        <LogoLoop logos={logos} speed={85} logoHeight={26} gap={64} fadeOut fadeOutColor="#01081a" pauseOnHover ariaLabel="Marketplaces we manage" />
      </div>
      <div className="velocity-band">
        <ScrollVelocity texts={['MANAGEMENT ✦ BRANDING ✦ SEO ✦ ADVERTISING ✦ VIDEO ✦ DESIGN ✦ ']} velocity={4} numCopies={4} className="velocity-text" />
      </div>
    </>
  );
}

/* Full-width parallax photo break between sections - one art-directed
   treatment (navy scrim + desaturated photo) across all three images. */
function PhotoStrip({ img, alt, label, line }) {
  return (
    <section className="px-strip-sec">
      <Parallax src={img} alt={alt} range={56} className="px-strip-frame">
        <div className="px-strip-scrim" />
        <div className="wrap px-strip-in">
          <p className="px-cap">
            <span className="px-cap-label">{label}</span>
            <span className="px-cap-line">{line}</span>
          </p>
        </div>
      </Parallax>
    </section>
  );
}

function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <FadeContent blur duration={0.9}>
          <div className="sec-head">
            <span className="eyebrow">01 / What we do</span>
            <h2>Everything your store needs to <span className="grad-text">grow</span></h2>
            <p>One team for your storefront, your brand and your marketing - so nothing falls through the cracks.</p>
          </div>
        </FadeContent>
        <div className="svc-grid">
          {SERVICES.map((s, i) => (
            <FadeContent key={s.title} blur duration={0.8} delay={i * 0.06} className="svc-cell">
              <SpotlightCard spotlightColor="rgba(1, 157, 255, 0.18)" className="svc-card">
                <div className="svc-icon"><s.icon size={25} /></div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <a className="svc-link" href="#audit-form">Get this service <ArrowRight size={15} /></a>
              </SpotlightCard>
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  );
}

function Platforms() {
  const [active, setActive] = useState(0);
  const p = PLATFORMS[active];
  return (
    <section id="platforms" style={{ paddingTop: 20 }}>
      <div className="wrap">
        <FadeContent blur duration={0.9}>
          <div className="sec-head">
            <span className="eyebrow">02 / Platforms</span>
            <h2>One team. <span className="grad-text">Every marketplace.</span></h2>
            <p>Pick a platform - here is exactly what we take off your plate.</p>
          </div>
        </FadeContent>
        <div className="tab-row">
          {PLATFORMS.map((pl, i) => (
            <button key={pl.name} className={`tab-btn ${i === active ? 'active' : ''}`} aria-pressed={i === active} onClick={() => setActive(i)}>
              <pl.icon size={17} /> {pl.name}
            </button>
          ))}
        </div>
        <div className="tab-panel" key={p.name}>
          <div>
            <h3>{p.name} Management</h3>
            <ul>{p.points.map(pt => <li key={pt}><Check size={19} /> {pt}</li>)}</ul>
          </div>
          <PixelCard variant="blue" glowColor="#019dff" radius={18} className="benefit-pixel" style={{ width: '100%', height: '100%', minHeight: 230, '--pixel-card-surface': 'linear-gradient(160deg, #07204a, #030f27)' }}>
            <div className="benefit-in">
              <div className="big">“{p.benefit}”</div>
              <div className="small">The EcomNLab effect</div>
            </div>
          </PixelCard>
        </div>
        <div className="bento-wrap">
          <div className="mini-head">
            <span className="eyebrow">Under the hood</span>
            <h3>One team, every tool your store needs</h3>
          </div>
          <MagicBento items={BENTO_ITEMS} glowColor="1, 157, 255" theme="dark" enableStars enableSpotlight enableBorderGlow clickEffect />
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" style={{ paddingTop: 20 }}>
      <div className="wrap">
        <FadeContent blur duration={0.9}>
          <div className="sec-head">
            <span className="eyebrow">03 / How it works</span>
            <h2>From audit to growth, in <span className="grad-text">4 steps</span></h2>
          </div>
        </FadeContent>
        <ScrollStack useWindowScroll itemDistance={110} itemStackDistance={26} stackPosition="16%" baseScale={0.9} itemScale={0.035} className="process-stack">
          {STEPS.map(s => (
            <ScrollStackItem key={s.n} itemClassName="stack-step">
              <div className="step-num">{s.n}</div>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="big-word" aria-hidden="true">GROWTH</div>
        <FadeContent blur duration={1}>
          <div className="stats-band">
            <div><div className="stat-num"><CountUp to={5} duration={1.6} /></div><div className="stat-label">Marketplaces Managed</div></div>
            <div><div className="stat-num"><CountUp to={6} duration={1.6} /></div><div className="stat-label">Services Under One Roof</div></div>
            <div><div className="stat-num"><CountUp to={100} duration={1.8} suffix="%" /></div><div className="stat-label">Done-For-You Management</div></div>
            <div><div className="stat-num"><CountUp to={24} duration={1.6} suffix="h" /></div><div className="stat-label">Response Time</div></div>
          </div>
        </FadeContent>
      </div>
    </section>
  );
}

function Results() {
  const vw = useWindowWidth();
  const cardW = vw < 560 ? Math.min(320, vw - 56) : 470;
  const cardH = vw < 560 ? 300 : 290;
  const spread = vw < 720 ? 130 : 200;
  return (
    <section id="results" style={{ paddingTop: 20 }}>
      <div className="wrap">
        <FadeContent blur duration={0.9}>
          <div className="sec-head center">
            <span className="eyebrow">04 / Results</span>
            <h2>Brands that <span className="grad-text">trust EcomNLab</span></h2>
            <p>Sample feedback from the kinds of sellers we work with every day.</p>
          </div>
        </FadeContent>
        <div className="results-grid">
          <div className="swap-zone">
            <CardSwap width={cardW} height={cardH} cardDistance={52} verticalDistance={62} delay={4200} pauseOnHover skewAmount={5}>
              {QUOTES.map(q => (
                <Card key={q.name} className="quote-card">
                  <div className="stars">★★★★★</div>
                  <p>{q.text}</p>
                  <div className="who"><b>{q.name}</b>{q.role}</div>
                </Card>
              ))}
            </CardSwap>
          </div>
          <div className="folder-zone">
            <h3>Straight from our clients</h3>
            <div className="hint">Hover the folder - the notes float, and you can drag them around</div>
            <div className="folder-space">
              <FolderFloat
                items={['Sales doubled in 90 days', 'Our listings finally rank', 'TikTok Shop is actually selling', 'The new branding changed everything', 'Ads stopped wasting money', 'Best decision for our store']}
                label="Client Feedback"
                sublabel="Real results"
                trigger="hover"
                physics
                drift={0.5}
                folderColor="#0b3b8c"
                frontColor="#019dff"
                paperColor="#eaf6ff"
                itemColor="#ffffff"
                itemTextColor="#06264d"
                labelColor="#ffffff"
                width={240}
                height={170}
                spread={spread}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustpilotBadge() {
  const star = 'M12 1.8l3.1 6.9 7.5.7-5.6 5 1.6 7.4L12 18.2l-6.6 3.6 1.6-7.4-5.6-5 7.5-.7z';
  return (
    <div className="tp-badge" role="img" aria-label="Rated Excellent on Trustpilot">
      <span className="tp-stars">
        {[0, 1, 2, 3, 4].map(i => (
          <span key={i} className="tp-star"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d={star} fill="#fff" /></svg></span>
        ))}
      </span>
      <span className="tp-text">Excellent on <b>Trustpilot</b></span>
    </div>
  );
}

const CLIENTS = [
  {
    name: 'Tanau', img: '/clients/tanau.webp', imgFallback: '/clients/tanau.png', platform: 'TikTok Shop', model: 'Dropshipping', duration: '5 months with EcomNLab',
    review: 'I have been working with EcomNLab for the past 5 months, and they are generating outstanding sales results on my TikTok Shop. I just pick the products - they handle everything else.'
  },
  {
    name: 'Obinna', img: '/clients/obinna.webp', imgFallback: '/clients/obinna.png', platform: 'Amazon', model: 'Inventory-based', duration: '8 months with EcomNLab',
    review: 'They run my Amazon account end to end - listings, ads and stock planning. My inventory turns over faster, and sales have grown month after month.'
  },
  {
    name: 'Thomas', img: '/clients/thomas.webp', imgFallback: '/clients/thomas.png', platform: 'Shopify', model: 'Dropshipping', duration: '4 months with EcomNLab',
    review: 'I drive a truck most of the week, so my Shopify store just sat there. EcomNLab took over completely - now the orders come in while I am on the road.'
  },
  {
    name: 'Arif', img: '/clients/arif.webp', imgFallback: '/clients/arif.png', platform: 'Walmart', model: 'Inventory-based', duration: '6 months with EcomNLab',
    review: 'I needed a team I could trust with my Walmart store. EcomNLab manages it like it is their own business - clear communication, and the results speak for themselves.'
  }
];

function TrustedBy() {
  const [idx, setIdx] = useState(0);
  const c = CLIENTS[idx];
  const items = CLIENTS.map(cl => ({
    src: cl.img,
    fallback: cl.imgFallback,
    alt: `${cl.name}, EcomNLab client`,
    title: cl.name,
    subtitle: `${cl.platform} · ${cl.duration.replace(' with EcomNLab', '')}`
  }));
  return (
    <section id="trusted" style={{ paddingTop: 20 }}>
      <div className="wrap">
        <FadeContent blur duration={0.9}>
          <div className="sec-head center">
            <span className="eyebrow">05 / Trusted</span>
            <h2>Trusted by our <span className="grad-text">long term clients</span></h2>
            <p>Real store owners who hand us their accounts - and stay.</p>
            <TrustpilotBadge />
          </div>
        </FadeContent>
        <div className="clients-carousel">
          <CircularCarousel
            items={items}
            preset="orbit"
            intro="rise"
            autoplay="step"
            interval={2}
            cardWidth={250}
            aspectRatio={0.72}
            gap={30}
            captions
            fadeColor="#01081a"
            depthFade={0.35}
            cornerRadius={20}
            onChange={setIdx}
          />
        </div>
        <div className="t3d-card t3d-card--below" key={c.name}>
          <div className="t3d-stars">★★★★★</div>
          <p>{c.review}</p>
          <div className="t3d-who"><b>{c.name}</b><span>{c.duration}</span></div>
          <div className="t3d-tags"><span>{c.platform}</span><span>{c.model}</span></div>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" style={{ paddingTop: 20 }}>
      <div className="wrap">
        <FadeContent blur duration={0.9}>
          <div className="sec-head center">
            <span className="eyebrow">06 / Pricing</span>
            <h2>Simple plans for <span className="grad-text">every stage</span></h2>
            <p>Every store is different - plans are quoted after your free audit, so you only pay for what you need.</p>
          </div>
        </FadeContent>
        <div className="price-grid">
          {PLANS.map(plan => {
            const card = (
              <div className="price-card">
                {plan.pop && <span className="pop-tag">Most Popular</span>}
                <h3>{plan.name}</h3>
                <div className="amount">{plan.amount}</div>
                <div className="per">{plan.per}</div>
                <ul>{plan.features.map(f => <li key={f}><Check size={17} /> {f}</li>)}</ul>
                <a className={`btn ${plan.pop ? 'btn-primary' : 'btn-ghost'}`} href="#audit-form">Start With a Free Audit</a>
              </div>
            );
            return plan.pop
              ? <StarBorder key={plan.name} as="div" color="#15cffe" duration={5} thickness={2} radius={26} backgroundColor="#04122e" className="pop-star">{card}</StarBorder>
              : <div key={plan.name} className="glare-fill">{card}</div>;
          })}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" style={{ paddingTop: 20 }}>
      <div className="wrap">
        <FadeContent blur duration={0.9}>
          <div className="sec-head center">
            <span className="eyebrow">07 / FAQ</span>
            <h2>Questions, <span className="grad-text">answered</span></h2>
          </div>
        </FadeContent>
        <div className="faq-list">
          {FAQS.map((f, i) => (
            <div key={f.q} className={`faq-item ${open === i ? 'open' : ''}`}>
              <button className="faq-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>{f.q} <Plus size={20} /></button>
              {open === i && <div className="faq-a">{f.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="cta-sec" id="cta">
      <div className="wrap">
        <FadeContent blur duration={0.9}>
          <span className="eyebrow">Free store audit</span>
          <h2>Ready to grow your <span className="grad-text">online store?</span></h2>
          <p className="sub">Get a free audit of your store and a clear growth plan - no commitment. Hover the button, it loves attention - then click it to jump straight to the form.</p>
        </FadeContent>
        <div className="fly-zone">
          <FlyingButton
            theme="dark"
            size="large"
            altitude={170}
            hoverTime={2.4}
            jets={2}
            thrusters
            trigger="hover"
            carryCursor
            smoke={1}
            turbulence={1}
            wobble={1}
            ramp={false}
            thrustColor="#15cffe"
            smokeColor="#eef1f6"
            buttonColor="#019dff"
            textColor="#ffffff"
            onClick={scrollToForm}
          >
            Get My Free Audit
          </FlyingButton>
        </div>
        <p className="cta-alt">Prefer to talk first? Find us on <a href={FB_URL} target="_blank" rel="noreferrer">Facebook</a>, <a href={IG_URL} target="_blank" rel="noreferrer">Instagram</a> or <a href={TIKTOK_URL} target="_blank" rel="noreferrer">TikTok</a> - we reply within 24 hours.</p>
      </div>
    </section>
  );
}

function AuditForm() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      const data = new FormData(e.target);
      const payload = {};
      data.forEach((v, k) => { payload[k] = v; });
      payload._subject = `New Free Audit Request - ${payload.name || 'EcomNLab website'}`;
      payload._template = 'table';
      payload._captcha = 'false';
      if (payload.email) payload._replyto = payload.email;
      const res = await fetch(`https://formsubmit.co/ajax/${FORM_EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('submit failed');
      setStatus('sent');
      e.target.reset();
    } catch {
      setStatus('error');
    }
  };
  return (
    <section id="audit-form" className="audit-sec">
      <div className="wrap">
        <div className="audit-grid">
          <div className="audit-info">
            <FadeContent blur duration={0.9}>
              <span className="eyebrow">Get your free audit</span>
              <h2>Tell us about your <span className="grad-text">store</span></h2>
              <p className="audit-lead">Fill in the form and we will review your store, listings, branding and ads - then send you the findings and a clear growth plan. Free, no commitment.</p>
            </FadeContent>
            <ul className="contact-list">
              <li>
                <span className="contact-ic"><Phone size={19} /></span>
                <span><b>Call us</b><a href={PHONE_TEL}>{PHONE_DISPLAY}</a></span>
              </li>
              <li>
                <span className="contact-ic"><MapPin size={19} /></span>
                <span><b>Visit us</b><span className="contact-lines">{ADDRESS_LINES.map(l => <span key={l}>{l}</span>)}</span></span>
              </li>
              <li>
                <span className="contact-ic"><Clock size={19} /></span>
                <span><b>Response time</b><span className="contact-lines"><span>We reply within 24 hours</span></span></span>
              </li>
            </ul>
          </div>
          <FadeContent blur duration={0.9} delay={0.1}>
            <form
              className="audit-form-card"
              name="ecomnlab-audit"
              method="POST"
              onSubmit={handleSubmit}
            >
              <p className="hp-field" aria-hidden="true">
                <label>Do not fill this in if you are human: <input name="_honey" tabIndex={-1} autoComplete="off" /></label>
              </p>
              <div className="field">
                <label htmlFor="af-name">Your name</label>
                <input id="af-name" name="name" type="text" required autoComplete="name" placeholder="e.g. Alex Morgan" />
              </div>
              <div className="field">
                <label htmlFor="af-email">Email address</label>
                <input id="af-email" name="email" type="email" required autoComplete="email" placeholder="you@yourstore.com" />
              </div>
              <div className="field">
                <label htmlFor="af-website">Website or store link</label>
                <input id="af-website" name="website" type="url" inputMode="url" placeholder="https://yourstore.com" />
              </div>
              <div className="field">
                <label htmlFor="af-service">What do you need help with?</label>
                <select id="af-service" name="service" defaultValue="E-commerce Management">
                  {SERVICES.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}
                  <option value="Full Store Management">Full Store Management</option>
                  <option value="Not sure yet">Not sure yet</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="af-message">Anything we should know?</label>
                <textarea id="af-message" name="message" rows={4} placeholder="Tell us about your store, your goals, or what is not working right now." />
              </div>
              <button type="submit" className="btn btn-primary audit-submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : <>Request My Free Audit <Send size={17} /></>}
              </button>
              {status === 'sent' && <p className="form-note ok" role="status">Thanks - your audit request is in. We will get back to you within 24 hours.</p>}
              {status === 'error' && <p className="form-note err" role="alert">Something went wrong while sending. Please try again, or reach us on <a href={FB_URL} target="_blank" rel="noreferrer">Facebook</a> / <a href={IG_URL} target="_blank" rel="noreferrer">Instagram</a>.</p>}
            </form>
          </FadeContent>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const socials = [
    { icon: <FacebookIcon size={26} />, color: 'blue', label: 'Facebook', href: FB_URL, target: '_blank' },
    { icon: <InstagramIcon size={26} />, color: 'purple', label: 'Instagram', href: IG_URL, target: '_blank' },
    { icon: <TikTokIcon size={26} />, color: 'graphite', label: 'TikTok', href: TIKTOK_URL, target: '_blank' }
  ];
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <a href="#top" className="foot-logo"><img src="/logo.jpeg" alt="EcomNLab logo" /></a>
            <p className="foot-tag">Your e-commerce growth partner - stores, branding and marketing under one roof.</p>
            <ul className="contact-list foot-contact">
              <li>
                <span className="contact-ic"><Phone size={17} /></span>
                <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
              </li>
              <li>
                <span className="contact-ic"><MapPin size={17} /></span>
                <span className="contact-lines">{ADDRESS_LINES.map(l => <span key={l}>{l}</span>)}</span>
              </li>
            </ul>
          </div>
          <div>
            <h4>Services</h4>
            <ul className="foot-links">
              <li><a href="#services">E-commerce Management</a></li>
              <li><a href="#services">Design & Branding</a></li>
              <li><a href="#services">Websites & SEO</a></li>
              <li><a href="#services">Marketing & Video</a></li>
            </ul>
          </div>
          <div>
            <h4>Platforms</h4>
            <ul className="foot-links">
              <li><a href="#platforms">Amazon</a></li>
              <li><a href="#platforms">TikTok Shop</a></li>
              <li><a href="#platforms">eBay</a></li>
              <li><a href="#platforms">Etsy</a></li>
              <li><a href="#platforms">Shopify</a></li>
            </ul>
          </div>
          <div className="foot-social">
            <h4>Follow EcomNLab</h4>
            <p>Daily tips on growing your store - join us here:</p>
            <GlassIcons items={socials} size={58} gap={26} columns={2} />
          </div>
        </div>
        <div className="foot-bottom">
          <span>E-commerce × IT Solutions</span>
        </div>
      </div>
    </footer>
  );
}

function Loader({ pct, done }) {
  const brands = ['amazon', 'tiktok', 'walmart', 'shopify', 'ebay', 'etsy'];
  return (
    <div className={`loader ${done ? 'done' : ''}`} role="status" aria-label="Loading EcomNLab">
      <div className="loader-in">
        <div className="loader-stage">
          <div className="loader-ring"></div>
          <div className="loader-orbit">
            {brands.map((b, i) => (
              <span key={b} className="loader-chip" style={{ '--a': `${i * 60}deg`, '--d': `${(i * 0.09).toFixed(2)}s` }}>
                <span className="chip-in"><BrandGlyph name={b} size={b === 'walmart' ? 37 : 25} /></span>
              </span>
            ))}
          </div>
          <span className="loader-burst"></span>
          <img src="/logo.jpeg" alt="" className="loader-logo" />
        </div>
        <div className="loader-word">Ecom<span>n</span>Lab</div>
        <div className="loader-bar"><span style={{ width: `${pct}%` }}></span></div>
        <div className="loader-meta"><span>Loading the experience</span><b>{pct}%</b></div>
      </div>
    </div>
  );
}

export default function App() {
  const [loadPct, setLoadPct] = useState(0);
  const [ready, setReady] = useState(false);
  const [minShown, setMinShown] = useState(false);
  const [loaderGone, setLoaderGone] = useState(false);
  const [navOn, setNavOn] = useState(false);
  const showDone = ready && minShown; // let the logo intro play before the reveal

  // Minimum time on screen so the brand logos get their moment.
  useEffect(() => {
    const t = setTimeout(() => setMinShown(true), 1600);
    return () => clearTimeout(t);
  }, []);

  // Nav stays hidden for the whole 3D hero journey; it appears once the hero section has ended.
  useEffect(() => {
    const onScroll = () => {
      const hero = document.querySelector('.h3d');
      if (!hero) { setNavOn(true); return; }
      setNavOn(hero.getBoundingClientRect().bottom <= window.innerHeight + 4);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);

  // Hold the page still behind the loading screen until the 3D hero is ready.
  useEffect(() => {
    document.body.style.overflow = showDone ? '' : 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [showDone]);

  useEffect(() => {
    if (!showDone) return;
    const t = setTimeout(() => setLoaderGone(true), 2300);
    return () => clearTimeout(t);
  }, [showDone]);

  // Safety: never trap a visitor behind the loader.
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 15000);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      {!loaderGone && <Loader pct={showDone ? 100 : loadPct} done={showDone} />}
      <Nav visible={navOn} />
      <main>
        <Hero3D onProgress={setLoadPct} onReady={() => setReady(true)} />
        <Strip />
        <Services />
        <Platforms />
        <Process />
        <Stats />
        <PhotoStrip
          img="/img/fulfilment.webp"
          alt="Fulfilment centre floor stacked with parcels ready to ship"
          label="Inside the operation"
          line="Picked, packed and shipped - every single day."
        />
        <Results />
        <TrustedBy />
        <Pricing />
        <Faq />
        <PhotoStrip
          img="/img/port.webp"
          alt="Aerial view of a container port with stacked shipping containers"
          label="Global reach"
          line="From the warehouse shelf to your customer's door."
        />
        <Cta />
        <AuditForm />
      </main>
      <Footer />
    </>
  );
}
