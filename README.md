# EcomNLab

Agency website for EcomNLab, an e-commerce management agency, built with React and Vite. Animated 3D hero, services, process, pricing, client stories and a free audit form with scroll based motion throughout.

Live site: https://ecomnlab.netlify.app

## Features

- Animated hero with a custom 3D scene and rotating marketplace pills
- Services, process, pricing and testimonial sections with scroll based motion
- Client story cards with photos and platform details
- Free audit form wired for Netlify Forms
- Reusable animation components: blur text, split text, magnet, spotlight cards, scroll stack and more
- Fully responsive, mobile navigation included

## Tech stack

- React 19 and Vite
- GSAP and Motion for animation
- Three.js (vendored in `public/vendor/`) for the hero scene
- Lucide and Hugeicons icon sets
- Custom CSS, no CSS framework

## Project structure

```text
EcomNLab/
  .gitignore
  .oxlintrc.json
  index.html
  package-lock.json
  package.json
  vite.config.js
  public/
    favicon.svg
    icons.svg
    logo.jpeg
    clients/
      arif.png
      arif.webp
      obinna.png
      obinna.webp
      tanau.png
      tanau.webp
      thomas.png
      thomas.webp
    hero/
      scene_ai.webp
      scene_auto.webp
      scene_ecom.webp
      scene_seo.webp
      scene_webdev.webp
      tex_facade.webp
      tex_road.webp
      tex_sky.webp
    img/
      fulfilment.webp
      hero-warehouse.jpg
      port.webp
    vendor/
      three.min.js
  src/
    App.jsx
    brandLogos.js
    index.css
    main.jsx
    assets/
      react.svg
      vite.svg
    components/
      Aurora.css
      Aurora.jsx
      CardSwap.css
      CardSwap.jsx
      CircularCarousel.css
      CircularCarousel.jsx
      FlyingButton.css
      FlyingButton.jsx
      FolderFloat.css
      FolderFloat.jsx
      GlareHover.css
      GlareHover.jsx
      GlassIcons.css
      GlassIcons.jsx
      GradientText.css
      GradientText.jsx
      Hero3D.jsx
      LogoLoop.css
      LogoLoop.jsx
      MagicBento.css
      MagicBento.jsx
      Parallax.jsx
      PixelCard.css
      PixelCard.jsx
      RotatingText.css
      RotatingText.jsx
      ScrollHero.jsx
      ScrollStack.css
      ScrollStack.jsx
      ScrollVelocity.css
      ScrollVelocity.jsx
      ShinyText.css
      ShinyText.jsx
      SpotlightCard.css
      SpotlightCard.jsx
      StarBorder.css
      StarBorder.jsx
      BlurText/
        BlurText.jsx
      ClickSpark/
        ClickSpark.jsx
      CountUp/
        CountUp.jsx
      DecryptedText/
        DecryptedText.jsx
      FadeContent/
        FadeContent.jsx
      Magnet/
        Magnet.jsx
      SplitText/
        SplitText.jsx
    hero3d/
      engine.js
      hero3d.css
```

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Lint

```bash
npm run lint
```
