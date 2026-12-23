import { BRAND_PATHS } from '../brandLogos.js';

export function initHero3D(root, opts) {
  var fallbackEl = root.querySelector('.h3d-fallback');
  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  } catch (e) {
    fallbackEl.style.display = 'grid';
    if (opts && opts.onError) opts.onError();
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  root.querySelector('.h3d-gl').appendChild(renderer.domElement);
  renderer.domElement.style.opacity = '0';
  renderer.domElement.style.transition = 'opacity 0.7s ease';
  var maxAniso = renderer.capabilities.getMaxAnisotropy();

  var NAVY = 0x01081a, CYAN = 0x15cffe, BLUE = 0x019dff, DEEP = 0x1d6dce;
  var scene = new THREE.Scene();
  scene.background = new THREE.Color(NAVY);
  scene.fog = new THREE.FogExp2(NAVY, 0.0155);

  var camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 700);

  scene.add(new THREE.HemisphereLight(0x8fb2dd, 0x01081a, 0.5));
  var moon = new THREE.DirectionalLight(0xbdd9ff, 0.55);
  moon.position.set(-14, 30, 10);
  scene.add(moon);
  scene.add(new THREE.AmbientLight(0x1d6dce, 0.22));

  // ---------- real night sky + reflections from it ----------
  var SKY_URL = '/hero/tex_sky.webp';
  var imgLoader = new THREE.TextureLoader(opts.manager);
  var skyTex = imgLoader.load(SKY_URL, function () { skyDome.visible = true; });
  skyTex.encoding = THREE.sRGBEncoding;
  var skyDome = new THREE.Mesh(new THREE.SphereGeometry(300, 24, 16),
    new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false, depthWrite: false }));
  skyDome.position.set(0, 0, -80);
  skyDome.visible = false;
  scene.add(skyDome);
  imgLoader.load(SKY_URL, function (envTex) {
    envTex.mapping = THREE.EquirectangularReflectionMapping;
    envTex.encoding = THREE.sRGBEncoding;
    var pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromEquirectangular(envTex).texture;
  });

  function mulberry(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // ---------- ground base ----------
  var base = new THREE.Mesh(new THREE.PlaneGeometry(340, 300),
    new THREE.MeshStandardMaterial({ color: 0x01061a, roughness: 1 }));
  base.rotation.x = -Math.PI / 2;
  base.position.set(0, -0.05, -84);
  scene.add(base);

  // ---------- road (photoreal asphalt) ----------
  var roadTex = imgLoader.load('/hero/tex_road.webp');
  roadTex.wrapS = THREE.RepeatWrapping;
  roadTex.wrapT = THREE.RepeatWrapping;
  roadTex.repeat.set(1, 18);
  roadTex.encoding = THREE.sRGBEncoding;
  roadTex.anisotropy = Math.min(8, maxAniso);
  var road = new THREE.Mesh(new THREE.PlaneGeometry(10.4, 234),
    new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.48, metalness: 0.08, envMapIntensity: 1.1 }));
  road.rotation.x = -Math.PI / 2;
  road.position.set(0, 0, -84);
  scene.add(road);

  // sidewalks + theme light strips
  var walkMat = new THREE.MeshStandardMaterial({ color: 0x0a1728, roughness: 1 });
  [-1, 1].forEach(function (s) {
    var walk = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 234), walkMat);
    walk.rotation.x = -Math.PI / 2;
    walk.position.set(s * 7.1, 0.012, -84);
    scene.add(walk);
    var strip = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 234),
      new THREE.MeshBasicMaterial({ color: CYAN }));
    strip.position.set(s * 5.32, 0.05, -84);
    scene.add(strip);
  });

  // ---------- street lamps ----------
  function glowTexture(inner, outer) {
    var c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    var g = c.getContext('2d');
    var grad = g.createRadialGradient(64, 64, 2, 64, 64, 64);
    grad.addColorStop(0, inner);
    grad.addColorStop(1, outer);
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    var tex = new THREE.CanvasTexture(c);
    return tex;
  }
  var lampGlowTex = glowTexture('rgba(170,225,255,0.55)', 'rgba(170,225,255,0)');
  var poleMat = new THREE.MeshStandardMaterial({ color: 0x0a1424, roughness: 0.55, metalness: 0.6 });
  var lampHeadMat = new THREE.MeshBasicMaterial({ color: 0xe2f5ff });
  var lampGlowMat = new THREE.MeshBasicMaterial({ map: lampGlowTex, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false });
  var poleGeo = new THREE.CylinderGeometry(0.055, 0.075, 5.1, 8);
  var armGeo = new THREE.CylinderGeometry(0.045, 0.045, 1.5, 8);
  var headGeo = new THREE.SphereGeometry(0.14, 10, 10);
  var glowGeo = new THREE.CircleGeometry(2.7, 20);
  for (var lz = 4; lz >= -180; lz -= 15.33) {
    [-1, 1].forEach(function (s) {
      var lamp = new THREE.Group();
      var pole = new THREE.Mesh(poleGeo, poleMat);
      pole.position.y = 2.55;
      lamp.add(pole);
      var arm = new THREE.Mesh(armGeo, poleMat);
      arm.rotation.z = s * Math.PI / 2.35;
      arm.position.set(-s * 0.62, 5.05, 0);
      lamp.add(arm);
      var head = new THREE.Mesh(headGeo, lampHeadMat);
      head.position.set(-s * 1.25, 5.32, 0);
      lamp.add(head);
      var glow = new THREE.Mesh(glowGeo, lampGlowMat);
      glow.rotation.x = -Math.PI / 2;
      glow.position.set(-s * 1.25, 0.04, 0);
      lamp.add(glow);
      lamp.position.set(s * 6.1, 0, lz);
      scene.add(lamp);
    });
  }

  // ---------- wet-street reflection streaks under the lamps ----------
  (function addStreaks() {
    var c = document.createElement('canvas');
    c.width = 64; c.height = 256;
    var g = c.getContext('2d');
    var grad = g.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, 'rgba(190,230,255,0.85)');
    grad.addColorStop(1, 'rgba(190,230,255,0)');
    g.fillStyle = grad;
    g.fillRect(24, 0, 16, 256);
    g.fillStyle = 'rgba(190,230,255,0.16)';
    g.fillRect(8, 0, 48, 256);
    var tex = new THREE.CanvasTexture(c);
    var mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false });
    var geo = new THREE.PlaneGeometry(1.15, 6.8);
    for (var lz = 4; lz >= -180; lz -= 15.33) {
      [-1, 1].forEach(function (s) {
        var st = new THREE.Mesh(geo, mat);
        st.rotation.x = -Math.PI / 2;
        st.position.set(s * 4.55, 0.03, lz + 2.6);
        scene.add(st);
      });
    }
  })();

  // ---------- buildings (photoreal facades) ----------
  var FACADE_URL = '/hero/tex_facade.webp';
  function facadeTex(rx, ry) {
    var t = imgLoader.load(FACADE_URL);
    t.encoding = THREE.sRGBEncoding;
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rx, ry);
    t.anisotropy = Math.min(8, maxAniso);
    return t;
  }
  var facadeT11 = facadeTex(1, 1), facadeT12 = facadeTex(1, 2);
  var facadeMats = [[facadeT11, 0xffffff], [facadeT12, 0xffffff], [facadeT11, 0xb9c9dc], [facadeT12, 0xd6dee8]].map(function (cfg) {
    return new THREE.MeshStandardMaterial({ map: cfg[0], color: cfg[1], roughness: 0.82, metalness: 0.15 });
  });
  function facadeMat(rnd, d, h) {
    var idx = (rnd() < 0.5 ? 0 : 2) + (h > 17 ? 1 : 0);
    return facadeMats[idx];
  }
  var boxGeo = new THREE.BoxGeometry(1, 1, 1);
  [-1, 1].forEach(function (s) {
    var rnd = mulberry(s < 0 ? 7 : 13);
    var z = -2;
    while (z > -192) {
      var w = 8.5 + rnd() * 3;         // along street
      var d = 9 + rnd() * 2.5;         // depth from street
      var h = 11 + rnd() * 11;
      var b = new THREE.Mesh(boxGeo, facadeMat(rnd, d, h));
      b.scale.set(d, h, w);
      b.position.set(s * (12.6 + d / 2), h / 2 - 0.05, z - w / 2);
      scene.add(b);
      z -= w + 1.6 + rnd() * 3;
    }
  });

  // ---------- stars / dust ----------
  var pCount = 420;
  var pPos = new Float32Array(pCount * 3);
  for (var qi = 0; qi < pCount; qi++) {
    pPos[qi * 3] = (Math.random() - 0.5) * 130;
    pPos[qi * 3 + 1] = 9 + Math.random() * 30;
    pPos[qi * 3 + 2] = 20 - Math.random() * 210;
  }
  var pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  var particles = new THREE.Points(pGeo, new THREE.PointsMaterial({
    color: 0x9fd8ff, size: 0.16, transparent: true, opacity: 0.65,
    blending: THREE.AdditiveBlending, depthWrite: false
  }));
  scene.add(particles);

  // ---------- original brand logos (official glyphs, drawn from path data) ----------
  function logoTexture(name, color) {
    var size = 512;
    var c = document.createElement('canvas');
    c.width = size; c.height = size;
    var g = c.getContext('2d');
    var path = new Path2D(BRAND_PATHS[name]);
    var k = size / 24;
    function draw(dx, dy, fill) {
      g.save();
      g.translate(dx, dy);
      g.scale(k, k);
      g.fillStyle = fill;
      g.fill(path);
      g.restore();
    }
    if (name === 'tiktok') {
      draw(15, 11, '#FE2C55');
      draw(-15, -11, '#25F4EE');
      draw(0, 0, '#FFFFFF');
    } else {
      draw(0, 0, color || '#FFFFFF');
    }
    var tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = Math.min(8, maxAniso);
    return tex;
  }

  // ---------- the car (rounded sedan, spline profile, detailed) ----------
  var rimTexShared = null;
  function rimTexture() {
    var c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    var g = c.getContext('2d');
    g.fillStyle = '#10141b';
    g.beginPath(); g.arc(64, 64, 62, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#c7d3e2'; g.lineWidth = 7;
    for (var i = 0; i < 5; i++) {
      var a = (i / 5) * Math.PI * 2;
      g.beginPath();
      g.moveTo(64 + Math.cos(a) * 13, 64 + Math.sin(a) * 13);
      g.lineTo(64 + Math.cos(a) * 51, 64 + Math.sin(a) * 51);
      g.stroke();
    }
    g.fillStyle = '#dbe6f2';
    g.beginPath(); g.arc(64, 64, 13, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#8fa5bd'; g.lineWidth = 4;
    g.beginPath(); g.arc(64, 64, 56, 0, Math.PI * 2); g.stroke();
    var tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  var carShared = null;
  function buildCar(paintColor) {
    if (!carShared) {
      carShared = {
        glass: new THREE.MeshPhysicalMaterial({ color: 0x0d1a29, roughness: 0.05, metalness: 0.9, clearcoat: 1, clearcoatRoughness: 0.06, emissive: 0x15cffe, emissiveIntensity: 0.04, envMapIntensity: 1.5 }),
        black: new THREE.MeshStandardMaterial({ color: 0x050b16, roughness: 0.8, metalness: 0.3 }),
        glossBlack: new THREE.MeshPhysicalMaterial({ color: 0x060d18, roughness: 0.25, metalness: 0.6, clearcoat: 0.8, clearcoatRoughness: 0.2 }),
        chrome: new THREE.MeshStandardMaterial({ color: 0xc7d3e2, roughness: 0.18, metalness: 1 }),
        tire: new THREE.MeshStandardMaterial({ color: 0x0a0d12, roughness: 0.95 }),
        rim: new THREE.MeshStandardMaterial({ color: 0x2a3442, roughness: 0.3, metalness: 0.95 }),
        disc: new THREE.MeshStandardMaterial({ color: 0x8fa5bd, roughness: 0.35, metalness: 0.95 }),
        lens: new THREE.MeshPhysicalMaterial({ color: 0xbdf1ff, roughness: 0.08, metalness: 0.4, clearcoat: 1, emissive: 0x9fdcff, emissiveIntensity: 0.55 }),
        tailLens: new THREE.MeshPhysicalMaterial({ color: 0xff3040, roughness: 0.12, metalness: 0.3, clearcoat: 1, emissive: 0xff2038, emissiveIntensity: 0.7 }),
        plate: new THREE.MeshStandardMaterial({ color: 0xdbe6f2, roughness: 0.5 })
      };
    }
    var M = carShared;
    var body = new THREE.Group(); // forward = +x in body space
    // automotive clearcoat paint for realistic reflections
    var paint = new THREE.MeshPhysicalMaterial({ color: paintColor, roughness: 0.36, metalness: 0.6, clearcoat: 1, clearcoatRoughness: 0.08, emissive: 0x019dff, emissiveIntensity: 0.03, envMapIntensity: 1.1 });

    // lower body: long hood, sloping nose, short rear deck, defined bumpers
    var shape = new THREE.Shape();
    shape.moveTo(-2.40, 0.34);
    shape.quadraticCurveTo(-2.44, 0.60, -2.30, 0.82);   // rear face into trunk edge
    shape.quadraticCurveTo(-2.05, 0.90, -1.55, 0.92);   // rear deck
    shape.quadraticCurveTo(-0.40, 0.95, 0.60, 0.94);    // beltline / shoulder
    shape.quadraticCurveTo(1.45, 0.92, 1.95, 0.82);     // hood slope
    shape.quadraticCurveTo(2.30, 0.74, 2.42, 0.58);     // nose
    shape.quadraticCurveTo(2.44, 0.42, 2.34, 0.32);     // front bumper
    shape.lineTo(2.02, 0.20);
    shape.lineTo(-2.02, 0.20);
    shape.quadraticCurveTo(-2.34, 0.22, -2.40, 0.34);
    var hullGeo = new THREE.ExtrudeGeometry(shape, { depth: 1.46, bevelEnabled: true, bevelThickness: 0.09, bevelSize: 0.08, bevelSegments: 3, steps: 1, curveSegments: 28 });
    hullGeo.translate(0, 0, -0.73);
    body.add(new THREE.Mesh(hullGeo, paint));

    // cabin: raked windshield, curved roof, fastback rear glass, narrower than body
    var gs = new THREE.Shape();
    gs.moveTo(1.04, 0.88);
    gs.quadraticCurveTo(0.78, 1.16, 0.40, 1.29);        // windshield
    gs.quadraticCurveTo(-0.10, 1.35, -0.58, 1.33);      // roof crown
    gs.quadraticCurveTo(-1.05, 1.18, -1.34, 0.94);      // rear glass
    gs.lineTo(-1.08, 0.88);
    gs.lineTo(1.04, 0.88);
    var glassGeo = new THREE.ExtrudeGeometry(gs, { depth: 1.22, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.06, bevelSegments: 2, curveSegments: 24 });
    glassGeo.translate(0, 0, -0.61);
    body.add(new THREE.Mesh(glassGeo, M.glass));

    // painted roof panel over the glasshouse
    var rs = new THREE.Shape();
    rs.moveTo(0.44, 1.285);
    rs.quadraticCurveTo(-0.10, 1.36, -0.60, 1.335);
    rs.lineTo(-0.56, 1.29);
    rs.quadraticCurveTo(-0.10, 1.315, 0.40, 1.245);
    rs.lineTo(0.44, 1.285);
    var roofGeo = new THREE.ExtrudeGeometry(rs, { depth: 1.18, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 1, curveSegments: 16 });
    roofGeo.translate(0, 0, -0.59);
    body.add(new THREE.Mesh(roofGeo, paint));

    // pillars, shoulder crease, door cuts, handles, skirts, mirrors (both sides)
    [-1, 1].forEach(function (sd) {
      var zFace = sd * 0.685;
      var aPillar = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.62, 0.035), paint);
      aPillar.position.set(0.74, 1.09, zFace); aPillar.rotation.z = 0.72; body.add(aPillar);
      var bPillar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.42, 0.035), M.glossBlack);
      bPillar.position.set(-0.08, 1.10, zFace); body.add(bPillar);
      var cPillar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.55, 0.035), paint);
      cPillar.position.set(-1.02, 1.08, zFace); cPillar.rotation.z = -0.62; body.add(cPillar);

      var crease = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.022, 0.018), M.chrome);
      crease.position.set(-0.05, 0.795, sd * 0.828); crease.rotation.z = 0.012; body.add(crease);
      [0.58, -0.48].forEach(function (dx) {
        var cut = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.52, 0.014), M.black);
        cut.position.set(dx, 0.58, sd * 0.832); body.add(cut);
      });
      [0.38, -0.68].forEach(function (hx) {
        var handle = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.028, 0.03), M.chrome);
        handle.position.set(hx, 0.84, sd * 0.835); body.add(handle);
      });
      var skirt = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.13, 0.05), M.glossBlack);
      skirt.position.set(0, 0.235, sd * 0.80); body.add(skirt);
      var stalk = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.03, 0.14), M.glossBlack);
      stalk.position.set(0.72, 0.99, sd * 0.78); body.add(stalk);
      var mirror = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.09, 0.06), paint);
      mirror.position.set(0.70, 1.03, sd * 0.89); body.add(mirror);
    });

    // wheels: real tire, brake disc, five-spoke rim, arch trim
    var wheels = [];
    var tireGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.26, 28);
    tireGeo.rotateX(Math.PI / 2);
    var discGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.03, 20);
    discGeo.rotateX(Math.PI / 2);
    var rimRingGeo = new THREE.TorusGeometry(0.205, 0.028, 8, 24);
    var spokeGeo = new THREE.BoxGeometry(0.055, 0.19, 0.045);
    var hubGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.06, 12);
    hubGeo.rotateX(Math.PI / 2);
    var archGeo = new THREE.TorusGeometry(0.425, 0.038, 8, 24, Math.PI);
    [[1.48, 0.74], [1.48, -0.74], [-1.48, 0.74], [-1.48, -0.74]].forEach(function (w) {
      var wg = new THREE.Group();
      wg.add(new THREE.Mesh(tireGeo, M.tire));
      var out = w[1] > 0 ? 1 : -1;
      var disc = new THREE.Mesh(discGeo, M.disc);
      disc.position.z = out * 0.07; wg.add(disc);
      var ring = new THREE.Mesh(rimRingGeo, M.rim);
      ring.position.z = out * 0.125; wg.add(ring);
      for (var i = 0; i < 5; i++) {
        var spoke = new THREE.Mesh(spokeGeo, M.rim);
        var a = (i / 5) * Math.PI * 2;
        spoke.position.set(Math.cos(a) * 0.105, Math.sin(a) * 0.105, out * 0.125);
        spoke.rotation.z = a - Math.PI / 2;
        wg.add(spoke);
      }
      var hub = new THREE.Mesh(hubGeo, M.chrome);
      hub.position.z = out * 0.125; wg.add(hub);
      wg.position.set(w[0], 0.35, w[1]);
      body.add(wg);
      wheels.push(wg);
      var arch = new THREE.Mesh(archGeo, M.glossBlack);
      arch.position.set(w[0], 0.36, out * 0.83);
      body.add(arch);
      var well = new THREE.Mesh(new THREE.CircleGeometry(0.42, 24), M.black);
      well.position.set(w[0], 0.37, out * 0.66);
      if (out < 0) well.rotation.y = Math.PI;
      body.add(well);
    });

    // front fascia: slatted grille, swept headlights with DRL, lower intake, splitter
    var grille = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.20, 0.92), M.glossBlack);
    grille.position.set(2.50, 0.50, 0); grille.rotation.z = -0.10; body.add(grille);
    [-0.055, 0, 0.055].forEach(function (gy) {
      var slat = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.018, 0.86), M.chrome);
      slat.position.set(2.535, 0.50 + gy, 0); body.add(slat);
    });
    [-1, 1].forEach(function (sd) {
      var lamp = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.09, 0.42), M.lens);
      lamp.position.set(2.48, 0.66, sd * 0.55); lamp.rotation.y = sd * -0.18; body.add(lamp);
      var drl = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.025, 0.40), new THREE.MeshBasicMaterial({ color: 0xeaf6ff }));
      drl.position.set(2.515, 0.695, sd * 0.55); drl.rotation.y = sd * -0.18; body.add(drl);
      var intake = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.13, 0.34), M.black);
      intake.position.set(2.49, 0.33, sd * 0.58); body.add(intake);
    });
    var splitter = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.045, 1.45), M.glossBlack);
    splitter.position.set(2.36, 0.185, 0); body.add(splitter);
    var plateF = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.11, 0.44), M.plate);
    plateF.position.set(2.535, 0.36, 0); body.add(plateF);

    // rear: segmented light bar, trunk lip spoiler, diffuser fins, exhausts, plate
    var tailBar = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.095, 1.34), M.tailLens);
    tailBar.position.set(-2.505, 0.70, 0); body.add(tailBar);
    [-1, 1].forEach(function (sd) {
      var tailPod = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.10, 0.30), M.tailLens);
      tailPod.position.set(-2.495, 0.68, sd * 0.62); body.add(tailPod);
      var exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.14, 12), M.chrome);
      exhaust.rotation.z = Math.PI / 2;
      exhaust.position.set(-2.53, 0.26, sd * 0.55); body.add(exhaust);
    });
    var spoiler = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.035, 1.30), paint);
    spoiler.position.set(-2.34, 0.915, 0); spoiler.rotation.z = 0.10; body.add(spoiler);
    var diffuser = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.16, 1.25), M.black);
    diffuser.position.set(-2.49, 0.30, 0); body.add(diffuser);
    [-0.36, -0.12, 0.12, 0.36].forEach(function (fz) {
      var fin = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.13, 0.025), M.glossBlack);
      fin.position.set(-2.53, 0.28, fz); body.add(fin);
    });
    var rearPanel = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.20, 1.30), M.glossBlack);
    rearPanel.position.set(-2.50, 0.40, 0); body.add(rearPanel);
    var trunkLine = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.018, 1.24), M.black);
    trunkLine.position.set(-2.51, 0.815, 0); body.add(trunkLine);
    var plateR = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.12, 0.46), M.plate);
    plateR.position.set(-2.535, 0.52, 0); body.add(plateR);

    var grp = new THREE.Group();
    body.rotation.y = -Math.PI / 2; // group forward becomes +z
    grp.add(body);
    grp.userData.wheels = wheels;
    return grp;
  }

  // hero car with lights
  var car = buildCar(0x155a9e);
  (function dressHeroCar() {
    var glow = new THREE.Mesh(new THREE.CircleGeometry(2.5, 24),
      new THREE.MeshBasicMaterial({ map: glowTexture('rgba(21,207,254,0.4)', 'rgba(21,207,254,0)'), transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
    glow.rotation.x = -Math.PI / 2;
    glow.position.y = 0.04;
    glow.scale.set(1, 2.3, 1);
    car.add(glow);
    var pool = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 8.5),
      new THREE.MeshBasicMaterial({ map: glowTexture('rgba(190,235,255,0.5)', 'rgba(190,235,255,0)'), transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false }));
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(0, 0.05, 6.4);
    car.add(pool);
    var spot = new THREE.SpotLight(0xcfeeff, 1.25, 34, 0.46, 0.6, 1);
    spot.position.set(0, 0.7, 1.8);
    spot.target.position.set(0, 0, 16);
    car.add(spot);
    car.add(spot.target);
    var under = new THREE.PointLight(CYAN, 0.65, 10);
    under.position.set(0, 0.6, 0);
    car.add(under);
  })();
  car.rotation.y = Math.PI; // face -z (down the street)
  scene.add(car);

  // parked cars for street life
  [[0x2a3442, -4.4, -16, 0.06], [0x0f2f4a, 4.4, -64, -0.05], [0x39424e, -4.4, -118, 0.04], [0x14324e, 4.4, -160, -0.06]].forEach(function (pc) {
    var parked = buildCar(pc[0]);
    parked.position.set(pc[1], 0, pc[2]);
    parked.rotation.y = Math.PI + pc[3];
    scene.add(parked);
  });

  // ---------- delivery drone ----------
  var drone = new THREE.Group();
  var droneRotors = [];
  (function buildDrone() {
    var dark = new THREE.MeshStandardMaterial({ color: 0x101c2e, roughness: 0.45, metalness: 0.6 });
    var bodyD = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.2, 0.62), dark);
    drone.add(bodyD);
    var eye = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 10), new THREE.MeshBasicMaterial({ color: CYAN }));
    eye.position.set(0, -0.02, 0.32);
    drone.add(eye);
    var rotorGeo = new THREE.CircleGeometry(0.21, 14);
    rotorGeo.rotateX(-Math.PI / 2);
    var rotorMat = new THREE.MeshBasicMaterial({ color: 0x9fc6e8, transparent: true, opacity: 0.4, side: THREE.DoubleSide });
    [[-0.42, -0.42], [0.42, -0.42], [-0.42, 0.42], [0.42, 0.42]].forEach(function (rp) {
      var armD = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 0.08), dark);
      armD.position.set(rp[0] * 0.7, 0.06, rp[1] * 0.7);
      armD.rotation.y = Math.atan2(rp[1], rp[0]);
      drone.add(armD);
      var rotor = new THREE.Mesh(rotorGeo, rotorMat);
      rotor.position.set(rp[0], 0.1, rp[1]);
      drone.add(rotor);
      droneRotors.push(rotor);
    });
    var parcel = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.34, 0.4),
      new THREE.MeshStandardMaterial({ color: 0x8a5a2b, roughness: 0.9 }));
    parcel.position.y = -0.42;
    drone.add(parcel);
    var cable = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.24, 6), dark);
    cable.position.y = -0.2;
    drone.add(cable);
  })();
  scene.add(drone);

  // ---------- distant traffic light trails ----------
  var trails = [];
  (function buildTrails() {
    var cols = [0x15cffe, 0xeaf6ff, 0xff4a3d, 0x9fd8ff];
    for (var i = 0; i < 16; i++) {
      var len = 2.5 + Math.random() * 4;
      var m = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, len),
        new THREE.MeshBasicMaterial({ color: cols[i % 4], transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false }));
      var dir = i % 2 === 0 ? 1 : -1;
      m.position.set(dir > 0 ? -2.7 : 2.7, 0.55, 15 - Math.random() * 195);
      scene.add(m);
      trails.push({ m: m, dir: dir, speed: 9 + Math.random() * 10 });
    }
  })();

  // ---------- stop scene plates (real-life scenes, opposite the text panel) ----------
  var STOPS = [
    { img: '/hero/scene_ecom.webp', aspect: 2.336, w: 20.5, side: -1, logos: true, big: true, xf: 0.9, sign: 'E-COMMERCE' },
    { img: '/hero/scene_webdev.webp', aspect: 1.501, w: 14.5, side: 1, sign: 'WEB DEVELOPMENT' },
    { img: '/hero/scene_seo.webp', aspect: 1.501, w: 14.5, side: -1, sign: 'SEO & CONTENT' },
    { img: '/hero/scene_ai.webp', aspect: 1.501, w: 14.5, side: 1, sign: 'AI AGENTS' },
    { img: '/hero/scene_auto.webp', aspect: 2.336, w: 17.5, side: -1, sign: 'AUTOMATION' }
  ];
  var stops = [];
  var texLoader = new THREE.TextureLoader(opts.manager);

  STOPS.forEach(function (cfg, i) {
    var zPos = 10 - ((i + 1) / 6) * 184;
    var w = cfg.w, h = w / cfg.aspect;
    var centerY = h / 2 + 1.35;
    var grp = new THREE.Group();

    var frame = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.7, h + 0.7),
      new THREE.MeshBasicMaterial({ color: BLUE }));
    frame.position.set(0, centerY, -0.1);
    grp.add(frame);
    var bodyBox = new THREE.Mesh(new THREE.BoxGeometry(w + 0.34, h + 0.34, 0.22),
      new THREE.MeshStandardMaterial({ color: 0x04122e, roughness: 0.5, metalness: 0.4 }));
    bodyBox.position.set(0, centerY, -0.2);
    grp.add(bodyBox);
    var tex = texLoader.load(cfg.img, function () { img.visible = true; });
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = Math.min(8, maxAniso);
    var img = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex }));
    img.position.set(0, centerY, 0);
    img.visible = false;
    grp.add(img);

    var postMat = new THREE.MeshStandardMaterial({ color: 0x0a1424, roughness: 0.5, metalness: 0.6 });
    [-w / 2 + 1.2, w / 2 - 1.2].forEach(function (px) {
      var post = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, centerY - h / 2, 8), postMat);
      post.position.set(px, (centerY - h / 2) / 2, -0.2);
      grp.add(post);
    });
    var plinth = new THREE.Mesh(new THREE.BoxGeometry(w * 0.5, 0.42, 1.5),
      new THREE.MeshStandardMaterial({ color: 0x051733, roughness: 0.6, metalness: 0.3 }));
    plinth.position.set(0, 0.21, 0);
    grp.add(plinth);
    var glow = new THREE.Mesh(new THREE.CircleGeometry(w * 0.44, 24),
      new THREE.MeshBasicMaterial({ map: glowTexture('rgba(1,157,255,0.4)', 'rgba(1,157,255,0)'), transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false }));
    glow.rotation.x = -Math.PI / 2;
    glow.position.set(0, 0.04, 1.6);
    glow.scale.set(1, 1.9, 1);
    grp.add(glow);

    if (cfg.logos) {
      var amazon = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 2.5),
        new THREE.MeshBasicMaterial({ map: logoTexture('amazon', '#FFFFFF'), transparent: true }));
      amazon.position.set(-0.20 * w, centerY + 0.33 * h, 0.07);
      grp.add(amazon);
      var tiktok = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 2.3),
        new THREE.MeshBasicMaterial({ map: logoTexture('tiktok'), transparent: true }));
      tiktok.position.set(0.335 * w, centerY + 0.32 * h, 0.07);
      grp.add(tiktok);
      var strip = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.6, 1.25),
        new THREE.MeshBasicMaterial({ color: 0x01081a, transparent: true, opacity: 0.85 }));
      strip.position.set(0, centerY - h / 2 + 0.68, 0.05);
      grp.add(strip);
      [['walmart', '#FFC220'], ['shopify', '#95BF47'], ['ebay', '#FFFFFF'], ['etsy', '#F1641E']].forEach(function (chip, ci) {
        var glyph = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.15),
          new THREE.MeshBasicMaterial({ map: logoTexture(chip[0], chip[1]), transparent: true }));
        glyph.position.set(-3.9 + ci * 2.6, centerY - h / 2 + 0.68, 0.09);
        grp.add(glyph);
      });
    }

    // backlit sign with the service name, like a real shopfront
    var signW = cfg.big ? 12.5 : Math.min(w * 0.62, 10.5);
    var signH = signW / 8;
    var sc = document.createElement('canvas');
    sc.width = 1024; sc.height = 128;
    var sg = sc.getContext('2d');
    sg.fillStyle = '#020c1e';
    sg.fillRect(0, 0, 1024, 128);
    sg.fillStyle = '#15cffe';
    sg.fillRect(0, 118, 1024, 10);
    sg.font = '700 58px "Space Grotesk", Arial, sans-serif';
    sg.textAlign = 'center';
    sg.textBaseline = 'middle';
    try { sg.letterSpacing = '14px'; } catch (e) {}
    sg.fillStyle = '#eaf6ff';
    sg.fillText(cfg.sign, 512, 58);
    var signTex = new THREE.CanvasTexture(sc);
    signTex.encoding = THREE.sRGBEncoding;
    signTex.anisotropy = 4;
    var signBack = new THREE.Mesh(new THREE.BoxGeometry(signW + 0.3, signH + 0.3, 0.18),
      new THREE.MeshStandardMaterial({ color: 0x04122e, roughness: 0.5, metalness: 0.4 }));
    signBack.position.set(0, centerY + h / 2 + signH / 2 + 0.16, -0.12);
    grp.add(signBack);
    var signFace = new THREE.Mesh(new THREE.PlaneGeometry(signW, signH),
      new THREE.MeshBasicMaterial({ map: signTex }));
    signFace.position.set(0, centerY + h / 2 + signH / 2 + 0.16, 0);
    grp.add(signFace);

    var light = new THREE.PointLight(CYAN, 0.35, 36);
    light.position.set(0, centerY, 4);
    grp.add(light);

    grp.position.set(cfg.side * 8.8 * (cfg.xf || 1), 0, zPos - 8);
    grp.rotation.y = -cfg.side * 0.40;
    scene.add(grp);
    stops.push({ grp: grp, light: light, side: cfg.side, z: zPos, big: !!cfg.big, xf: cfg.xf || 1 });
  });

  function applyPlateLayout() {
    var f = window.innerWidth / window.innerHeight < 0.8 ? 0.78 : (window.innerWidth / window.innerHeight < 1.15 ? 0.9 : 1);
    stops.forEach(function (st) { st.grp.position.x = st.side * 8.8 * f * st.xf; });
  }
  applyPlateLayout();

  // ---------- scroll + UI ----------
  var panels = Array.prototype.slice.call(root.querySelectorAll('.h3d-panel'));
  var dotEls = Array.prototype.slice.call(root.querySelectorAll('.h3d-dots i'));
  var barEl = root.querySelector('.h3d-bar');
  var hintEl = root.querySelector('.h3d-hint');
  var hasForced = false;
  var target = 0;
  var cachedMax = 0;
  function measureMax() { cachedMax = root.offsetHeight - window.innerHeight; }
  measureMax();
  window.addEventListener('load', measureMax);
  var current = target;

  var fine = window.matchMedia('(pointer:fine)').matches;
  var mx = 0, my = 0, tmx = 0, tmy = 0;
  if (fine) {
    var onMouseMove = function (e) {
      tmx = (e.clientX / window.innerWidth) * 2 - 1;
      tmy = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', onMouseMove);
  }

  function layoutFactors() {
    var a = window.innerWidth / window.innerHeight;
    if (a < 0.8) return { back: 15.5, camY: 3.7, fov: 66, drift: 2.6, look: 6.5 };
    if (a < 1.15) return { back: 13, camY: 3.3, fov: 60, drift: 2.2, look: 5.2 };
    return { back: 12.6, camY: 3.0, fov: 55, drift: 1.9, look: 4.4 };
  }
  var LF = layoutFactors();
  camera.fov = LF.fov;
  camera.updateProjectionMatrix();

  var onResize = function () {
    measureMax();
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    LF = layoutFactors();
    camera.fov = LF.fov;
    camera.updateProjectionMatrix();
    applyPlateLayout();
  };
  window.addEventListener('resize', onResize);

  function clamp01(v) { return Math.min(Math.max(v, 0), 1); }
  function smooth(v) { v = clamp01(v); return v * v * (3 - 2 * v); }

  // journey warp: the car eases as it nears each stop and flows between them
  var WARP_N = 1200, warpLUT = new Float32Array(WARP_N + 1);
  (function buildWarp() {
    var acc = 0, vals = [];
    for (var i = 0; i <= WARP_N; i++) {
      var pp = i / WARP_N;
      var sp = 1;
      for (var sIdx = 1; sIdx <= 5; sIdx++) {
        var dd = (pp - sIdx / 6) / 0.045;
        sp -= 0.52 * Math.exp(-dd * dd);
      }
      if (pp > 0.9) sp += (pp - 0.9) * 6;
      acc += sp;
      vals.push(acc);
    }
    for (var j = 0; j <= WARP_N; j++) warpLUT[j] = vals[j] / acc;
  })();
  function warp(p) {
    var x = clamp01(p) * WARP_N;
    var i0 = Math.floor(x), fr = x - i0;
    var a = warpLUT[i0], b = warpLUT[Math.min(i0 + 1, WARP_N)];
    return a + (b - a) * fr;
  }

  var clock = new THREE.Clock();
  var kCam = 0.05;
  var camPos = new THREE.Vector3(0, 2.6, 22);
  var camLook = new THREE.Vector3(0, 1.1, 0);
  var _heroCam = new THREE.Vector3(), _heroLook = new THREE.Vector3();
  var _chaseCam = new THREE.Vector3(), _chaseLook = new THREE.Vector3();
  var firstFrame = true;
  var camX = 0, lookX = 0;
  var prevCarZ = 10;
  var speedSm = 0;
  var prLevel = 0, fpsAcc = 0, fpsN = 0, fpsTimer = 0;

  var heroVisible = true;
  var io = new IntersectionObserver(function (en) { heroVisible = en[0].isIntersecting; }, { rootMargin: '80px' });
  io.observe(root);

  function frame() {
    if (!heroVisible) return;
    var dt = Math.min(clock.getDelta(), 0.05);
    kCam = 1 - Math.exp(-dt * 5.5);
    var time = clock.elapsedTime;

    if (!hasForced) {
      target = cachedMax > 0 ? clamp01(-root.getBoundingClientRect().top / cachedMax) : 0;
    }
    var kScroll = hasForced ? 1 : 1 - Math.exp(-dt * 8.5);
    current += (target - current) * kScroll;
    var p = current;

    // ----- car -----
    var wp = warp(p);
    var carZ = 10 - wp * 184;
    if (p > 0.94) carZ -= ((p - 0.94) / 0.06) * 30;
    var camCarZ = 10 - Math.min(wp, 0.985) * 184;
    var travelled = prevCarZ - carZ;
    prevCarZ = carZ;
    var instSpeed = Math.abs(travelled) / Math.max(dt, 0.001);
    speedSm += (Math.min(instSpeed / 55, 1) - speedSm) * 0.07;
    car.position.set(Math.sin(time * 0.4) * 0.12, 0.02 + Math.sin(time * (6 + speedSm * 7)) * (0.004 + speedSm * 0.006), carZ);
    car.rotation.z = Math.sin(time * 0.9) * 0.004 - camX * 0.006;
    car.rotation.x = Math.sin(time * 7) * 0.0022 * (0.4 + speedSm);
    car.userData.wheels.forEach(function (w) { w.rotation.z -= travelled / 0.35; });

    // ----- stop activation -----
    var driftSum = 0;
    stops.forEach(function (st, i) {
      var act = clamp01(1 - Math.abs(p - (i + 1) / 6) / 0.085);
      st.light.intensity = 0.35 + act * (st.big ? 2.7 : 1.8);
      driftSum += st.side * act;
    });
    camX += ((-driftSum * LF.drift + mx * 0.7) - camX) * kCam;
    lookX += ((driftSum * LF.look) - lookX) * kCam;

    // ----- camera -----
    mx += (tmx - mx) * kCam;
    my += (tmy - my) * kCam;
    var heroCam = _heroCam.set(Math.sin(time * 0.25) * 1.7 + mx * 0.8, 2.55 - my * 0.3, carZ + 12.8);
    var heroLook = _heroLook.set(0.3, 1.05, carZ - 4);
    var chaseCam = _chaseCam.set(camX, LF.camY - my * 0.35, camCarZ + LF.back);
    var chaseLook = _chaseLook.set(lookX, 1.25, camCarZ - 7);
    var blend = smooth(p / 0.03);
    camPos.lerpVectors(heroCam, chaseCam, blend);
    camLook.lerpVectors(heroLook, chaseLook, blend);
    camera.position.copy(camPos);
    camera.lookAt(camLook);
    var fovT = LF.fov + speedSm * 3;
    if (Math.abs(camera.fov - fovT) > 0.05) { camera.fov += (fovT - camera.fov) * 0.12; camera.updateProjectionMatrix(); }

    // ----- drone -----
    var cyc = (time % 26) / 26;
    drone.position.set(-27 + cyc * 54, 10.6 + Math.sin(time * 1.3) * 0.35, carZ - 30);
    drone.rotation.y = Math.PI / 2;
    droneRotors.forEach(function (r) { r.rotation.y += dt * 45; });

    trails.forEach(function (tr) {
      tr.m.position.z += tr.dir * tr.speed * dt;
      if (tr.m.position.z > carZ + 26) tr.m.position.z = carZ - 175 + Math.random() * 20;
      if (tr.m.position.z < carZ - 185) tr.m.position.z = carZ + 16 + Math.random() * 8;
    });

    particles.rotation.y = Math.sin(time * 0.016) * 0.02;

    // ----- HTML panels / dots / bar / hint -----
    var mobile = window.innerWidth <= 720;
    panels.forEach(function (el, i) {
      var c = i / 6;
      var d = p - c;
      var o = clamp01(1 - Math.abs(d) * 8.5);
      el.style.opacity = o.toFixed(3);
      el.style.visibility = o <= 0.01 ? 'hidden' : 'visible';
      var drift = mobile ? d * 380 : d * -340;
      var base;
      if (i === 6) base = 'translate(-50%,-50%)';
      else if (mobile) base = 'translateX(-50%)';
      else base = 'translateY(-50%)';
      el.style.transform = base + ' translateY(' + drift.toFixed(1) + 'px)';
    });
    var activeIdx = Math.round(p * 6);
    dotEls.forEach(function (el, i) { el.className = i === activeIdx ? 'on' : ''; });
    barEl.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    hintEl.style.opacity = p < 0.015 ? '1' : '0';

    // adaptive quality: step the pixel ratio down if the device struggles
    fpsAcc += dt; fpsN++; fpsTimer += dt;
    if (fpsTimer > 2.5) {
      var avgFps = fpsN / Math.max(fpsAcc, 0.001);
      if (avgFps < 42 && prLevel === 0) { prLevel = 1; renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25)); }
      else if (avgFps < 36 && prLevel === 1) { prLevel = 2; renderer.setPixelRatio(1); particles.material.opacity = 0.4; }
      fpsAcc = 0; fpsN = 0; fpsTimer = 0;
    }

    renderer.render(scene, camera);
    if (firstFrame) { firstFrame = false; renderer.domElement.style.opacity = '1'; if (opts && opts.onFirstFrame) opts.onFirstFrame(); }
  }
  renderer.setAnimationLoop(frame);
  return function cleanup() {
    io.disconnect();
    window.removeEventListener('resize', onResize);
    if (fine) window.removeEventListener('mousemove', onMouseMove);
    renderer.setAnimationLoop(null);
    renderer.dispose();
    var glBox = root.querySelector('.h3d-gl');
    if (glBox) glBox.innerHTML = '';
  };
}
