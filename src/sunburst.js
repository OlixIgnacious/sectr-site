import * as THREE from 'three';

/**
 * Everyday-language Mac storage map grounded in real 469.21 GB disk proportions.
 */
export const DISK_TREE = {
  id: 'root',
  name: 'Your Mac',
  path: 'Macintosh HD',
  summary: 'Everything stored on your Mac',
  sizeGB: 469.21,
  spectrum: '#f6c744',
  tonal: '#ff8f5c',
  children: [
    {
      id: 'photos-media',
      name: 'Photos & Videos',
      path: 'Photos, Movies & Personal Files',
      summary: 'Your photo library, saved videos, and documents',
      sizeGB: 148.20,
      spectrum: '#f2c94c',
      tonal: '#ff9b5e',
      children: [
        {
          id: 'photo-lib',
          name: 'Photo Library',
          path: 'Pictures › Photos Library',
          summary: 'Original photos and iPhone video clips',
          sizeGB: 84.50,
          spectrum: '#f5b841',
          tonal: '#ffa86b',
          children: [
            { id: 'raw-photos', name: 'Originals & Live Photos', path: 'Photos › Originals', summary: 'Full-resolution photos and videos', sizeGB: 58.20, spectrum: '#f7c948', tonal: '#ffb67d' },
            { id: 'edited-clips', name: '4K Video Clips', path: 'Photos › Videos', summary: 'Long phone recordings saved locally', sizeGB: 26.30, spectrum: '#f59f3d', tonal: '#ff9857' }
          ]
        },
        {
          id: 'docs-movies',
          name: 'Documents & Movies',
          path: 'Documents, Desktop & Movies',
          summary: 'Work folders, recordings, and screen exports',
          sizeGB: 63.70,
          spectrum: '#e3a53a',
          tonal: '#f0b175',
          children: [
            { id: 'movies-dir', name: 'Saved Videos', path: 'Movies', summary: 'Screen recordings and edited exports', sizeGB: 35.30, spectrum: '#d1b538', tonal: '#e7ba84' },
            { id: 'work-docs', name: 'Documents & Desktop', path: 'Documents & Desktop', summary: 'Everyday PDFs, folders, and projects', sizeGB: 28.40, spectrum: '#b4c244', tonal: '#dbab72' }
          ]
        }
      ]
    },
    {
      id: 'downloads-caches',
      name: 'Clutter & Downloads',
      path: 'Downloads, Old Installers & Caches',
      summary: 'Old installers, attachments, browser caches, and AI/app leftovers',
      sizeGB: 112.40,
      spectrum: '#ff7048',
      tonal: '#ff784b',
      children: [
        {
          id: 'hidden-clutter',
          name: 'Old Caches & Leftovers',
          path: 'App Caches & Large Downloads',
          summary: 'Safe-to-clear temporary app files, caches, and AI models',
          sizeGB: 78.95,
          spectrum: '#ff5d4d',
          tonal: '#fa6b44',
          children: [
            { id: 'mail-media', name: 'Mail & Message Files', path: 'Saved Attachments & Media', summary: 'Large downloaded PDFs, photos, and videos', sizeGB: 39.00, spectrum: '#f4475b', tonal: '#e85b3f' },
            { id: 'app-caches', name: 'App & AI Leftovers', path: 'Temporary Caches & Models', summary: 'Safe-to-clear temporary files and offline AI weights', sizeGB: 39.95, spectrum: '#ff8a3d', tonal: '#ff9152' }
          ]
        },
        {
          id: 'downloads-dir',
          name: 'Downloads & Browser Data',
          path: 'Downloads & Safari/Chrome Caches',
          summary: 'Old Mac installers and temporary web images',
          sizeGB: 33.45,
          spectrum: '#e24878',
          tonal: '#d95c48',
          children: [
            { id: 'installers', name: 'Old App Installers', path: 'Downloads › Installers & Zips', summary: 'Setup files left over after installing apps', sizeGB: 16.95, spectrum: '#ec4f78', tonal: '#cc5246' },
            { id: 'web-cache', name: 'Browser Caches', path: 'Safari & Chrome Caches', summary: 'Temporary website files stored by browsers', sizeGB: 16.50, spectrum: '#cb4596', tonal: '#bf4c45' }
          ]
        }
      ]
    },
    {
      id: 'backups',
      name: 'Backups & Temp',
      path: 'Time Machine & Device Backups',
      summary: 'Local Time Machine backups and old iPhone backups',
      sizeGB: 108.88,
      spectrum: '#2cc789',
      tonal: '#39b385',
      children: [
        {
          id: 'tm-backups',
          name: 'Time Machine Copies',
          path: 'Local Time Machine Backups',
          summary: 'Local recovery backups kept until space is needed',
          sizeGB: 72.40,
          spectrum: '#47d47c',
          tonal: '#4cc496'
        },
        {
          id: 'iphone-backups',
          name: 'iPhone & iPad Backups',
          path: 'Finder Device Backups',
          summary: 'Old phone backups stored on your Mac',
          sizeGB: 36.48,
          spectrum: '#1fc4b5',
          tonal: '#2d9d7d'
        }
      ]
    },
    {
      id: 'applications',
      name: 'Apps & Games',
      path: 'Applications',
      summary: 'Every app and game installed on your Mac',
      sizeGB: 64.80,
      spectrum: '#8e6cff',
      tonal: '#d97a54',
      children: [
        { id: 'creative-apps', name: 'Creative & Everyday Apps', path: 'Applications › Apps', summary: 'Browsers, editors, music, and photo tools', sizeGB: 42.50, spectrum: '#ad5cff', tonal: '#e08962' },
        { id: 'pro-suites', name: 'Pro Tools & Utilities', path: 'Applications › Utilities', summary: 'Larger creative suites and extra tools', sizeGB: 22.30, spectrum: '#578bff', tonal: '#c76d4c' }
      ]
    },
    {
      id: 'system',
      name: 'macOS System',
      path: 'macOS Core',
      summary: 'Operating system files protected by Apple',
      sizeGB: 34.93,
      spectrum: '#e94679',
      tonal: '#b85346',
      children: [
        { id: 'sealed-sys', name: 'macOS Operating System', path: 'Core macOS', summary: 'Core operating system protected by Apple', sizeGB: 20.37, spectrum: '#f04b85', tonal: '#c45b4d' },
        { id: 'sys-lib', name: 'Fonts & Voices', path: 'System Library', summary: 'Shared system fonts, voices, and drivers', sizeGB: 14.56, spectrum: '#d948a3', tonal: '#a64a3e' }
      ]
    }
  ]
};

export function createWedgeGeometry(innerR, outerR, startAngle, endAngle, depth) {
  const lo = Math.min(startAngle, endAngle);
  const hi = Math.max(startAngle, endAngle);
  const span = hi - lo;
  const midR = (innerR + outerR) * 0.5;
  // 0.068 compensates for 2*0.014 bevel expansion so angular seams match radial gaps (~0.04)
  const gapAngle = Math.min(0.068 / midR, span * 0.2);
  const a0 = lo + gapAngle * 0.5;
  const a1 = hi - gapAngle * 0.5;

  if (a1 <= a0 + 0.004) return null;

  const shape = new THREE.Shape();
  const segments = Math.max(10, Math.ceil(((a1 - a0) / (Math.PI * 2)) * 72));

  shape.moveTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
  shape.lineTo(Math.cos(a0) * outerR, Math.sin(a0) * outerR);
  shape.absarc(0, 0, outerR, a0, a1, false);
  shape.lineTo(Math.cos(a1) * innerR, Math.sin(a1) * innerR);
  shape.absarc(0, 0, innerR, a1, a0, true);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.024,
    bevelSize: 0.014,
    bevelSegments: 2,
    curveSegments: segments
  });
  geo.translate(0, 0, -depth * 0.5);
  return geo;
}

function createSoftParticleTexture() {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  if (!ctx) return null;
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.35, 'rgba(255,255,255,0.65)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function createStudioEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x05060a);

  const keyPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 10),
    new THREE.MeshBasicMaterial({ color: 0xfff3e6 })
  );
  keyPanel.position.set(6, 7, 8);
  keyPanel.lookAt(0, 0, 0);
  envScene.add(keyPanel);

  const coolPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 10),
    new THREE.MeshBasicMaterial({ color: 0x2997ff })
  );
  coolPanel.position.set(-8, -5, 6);
  coolPanel.lookAt(0, 0, 0);
  envScene.add(coolPanel);

  const envRT = pmrem.fromScene(envScene, 0.04);
  keyPanel.geometry.dispose();
  keyPanel.material.dispose();
  coolPanel.geometry.dispose();
  coolPanel.material.dispose();
  pmrem.dispose();
  return envRT;
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function sampleKeyframes(keyframes, t) {
  const clamped = clamp01(t);
  if (clamped <= keyframes[0].t) return keyframes[0];
  if (clamped >= keyframes[keyframes.length - 1].t) return keyframes[keyframes.length - 1];

  for (let i = 0; i < keyframes.length - 1; i++) {
    const k0 = keyframes[i];
    const k1 = keyframes[i + 1];
    if (clamped >= k0.t && clamped <= k1.t) {
      const local = (clamped - k0.t) / Math.max(0.0001, k1.t - k0.t);
      const ease = local * local * (3 - 2 * local);
      return {
        x: lerp(k0.x, k1.x, ease),
        y: lerp(k0.y, k1.y, ease),
        z: lerp(k0.z, k1.z, ease),
        scale: lerp(k0.scale, k1.scale, ease),
        explode: lerp(k0.explode, k1.explode, ease),
        rotX: lerp(k0.rotX, k1.rotX, ease),
        rotY: lerp(k0.rotY, k1.rotY, ease),
        rotZ: lerp(k0.rotZ, k1.rotZ, ease),
        focusClutter: lerp(k0.focusClutter, k1.focusClutter, ease),
        hubAlpha: lerp(k0.hubAlpha, k1.hubAlpha, ease)
      };
    }
  }
  return keyframes[0];
}

export function initSunburstHero({
  container,
  hubLabelEl,
  hubNameEl,
  hubSizeEl,
  hudSwatchEl,
  hudPathEl,
  hudMetaEl,
  tooltipEl,
  breadcrumbsEl,
  dockEl,
  onStateChange
}) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    36,
    container.clientWidth / Math.max(1, container.clientHeight),
    0.1,
    100
  );
  camera.position.set(0, -0.35, 13.4);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setSize(container.clientWidth, Math.max(1, container.clientHeight));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  container.appendChild(renderer.domElement);

  let envRT = createStudioEnvironment(renderer);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.78;

  scene.add(new THREE.AmbientLight(0xf5f5f7, 0.42));

  const keyLight = new THREE.DirectionalLight(0xfff5e8, 2.0);
  keyLight.position.set(4.5, 6.5, 9.0);
  scene.add(keyLight);

  const coolRim = new THREE.DirectionalLight(0x2997ff, 1.2);
  coolRim.position.set(-6.0, -4.0, 5.5);
  scene.add(coolRim);

  const warmBounce = new THREE.PointLight(0xff8f5c, 1.35, 20);
  warmBounce.position.set(3.4, 3.0, 4.5);
  scene.add(warmBounce);

  // Subtle circular bokeh dust
  const particleCount = 60;
  const particlePositions = new Float32Array(particleCount * 3);
  const particleColors = new Float32Array(particleCount * 3);
  const palette = [
    new THREE.Color('#ff8f5c'),
    new THREE.Color('#f6c744'),
    new THREE.Color('#2cc789'),
    new THREE.Color('#2997ff'),
    new THREE.Color('#ad5cff')
  ];
  for (let i = 0; i < particleCount; i++) {
    const r = 3.6 + Math.random() * 5.2;
    const theta = Math.random() * Math.PI * 2;
    particlePositions[i * 3] = Math.cos(theta) * r;
    particlePositions[i * 3 + 1] = Math.sin(theta) * r;
    particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 4.2 - 1.2;
    const c = palette[i % palette.length];
    particleColors[i * 3] = c.r;
    particleColors[i * 3 + 1] = c.g;
    particleColors[i * 3 + 2] = c.b;
  }
  const particlesGeo = new THREE.BufferGeometry();
  particlesGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
  particlesGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));
  const particleTex = createSoftParticleTexture();
  const particlesMat = new THREE.PointsMaterial({
    size: 0.14,
    map: particleTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.4,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const particles = new THREE.Points(particlesGeo, particlesMat);
  scene.add(particles);

  // Main sunburst assembly
  const sunburstGroup = new THREE.Group();
  scene.add(sunburstGroup);

  const guideMeshes = [];
  [1.02, 1.84, 2.58, 3.24].forEach((r) => {
    const geo = new THREE.RingGeometry(r - 0.005, r + 0.005, 96);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.07,
      side: THREE.DoubleSide
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.z = -0.22;
    sunburstGroup.add(mesh);
    guideMeshes.push(mesh);
  });

  const hubGeo = new THREE.CylinderGeometry(0.92, 0.96, 0.34, 64);
  hubGeo.rotateX(Math.PI / 2);
  const hubMat = new THREE.MeshStandardMaterial({
    color: 0x151821,
    roughness: 0.3,
    metalness: 0.55,
    emissive: 0x0b0d12,
    emissiveIntensity: 0.45
  });
  const hubMesh = new THREE.Mesh(hubGeo, hubMat);
  hubMesh.userData = { isHub: true };
  sunburstGroup.add(hubMesh);

  const hubRimGeo = new THREE.TorusGeometry(0.92, 0.022, 16, 96);
  const hubRimMat = new THREE.MeshStandardMaterial({
    color: 0x5c647a,
    roughness: 0.25,
    metalness: 0.75
  });
  const hubRim = new THREE.Mesh(hubRimGeo, hubRimMat);
  hubRim.position.z = 0.17;
  sunburstGroup.add(hubRim);

  // Radar sweep beam + detached 3-tile beacon arc hugging close above wedges
  const sweepGroup = new THREE.Group();
  sweepGroup.position.z = 0.36;
  const sweepShape = new THREE.Shape();
  sweepShape.moveTo(0, 0);
  sweepShape.absarc(0, 0, 3.64, -0.34, 0, false);
  sweepShape.lineTo(0, 0);
  const sweepGeo = new THREE.ShapeGeometry(sweepShape, 36);
  const sweepMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uColor: { value: new THREE.Color('#2cc789') },
      uOpacity: { value: 0.22 }
    },
    vertexShader: `
      varying vec2 vPos;
      void main() {
        vPos = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec2 vPos;
      void main() {
        float r = length(vPos);
        float angle = atan(vPos.y, vPos.x);
        float radialFade = smoothstep(0.94, 1.25, r) * (1.0 - smoothstep(3.15, 3.64, r));
        float angularFade = smoothstep(-0.34, 0.0, angle);
        gl_FragColor = vec4(uColor, radialFade * angularFade * uOpacity);
      }
    `
  });
  const sweepMesh = new THREE.Mesh(sweepGeo, sweepMat);
  sweepGroup.add(sweepMesh);

  const sweepTips = [];
  [
    { inner: 3.34, outer: 3.49, color: '#2997ff' },
    { inner: 3.53, outer: 3.67, color: '#2cc789' },
    { inner: 3.71, outer: 3.85, color: '#f6c744' }
  ].forEach((tip) => {
    const g = createWedgeGeometry(tip.inner, tip.outer, -0.14, 0.0, 0.07);
    if (!g) return;
    const mat = new THREE.MeshPhysicalMaterial({
      color: tip.color,
      emissive: tip.color,
      emissiveIntensity: 0.45,
      roughness: 0.25,
      clearcoat: 0.7
    });
    const m = new THREE.Mesh(g, mat);
    sweepGroup.add(m);
    sweepTips.push(m);
  });
  sunburstGroup.add(sweepGroup);

  // State
  let colorMode = 'spectrum';
  let isPlaying = !prefersReducedMotion;
  let scrollProgress = 0;
  let rootStack = [DISK_TREE];
  let wedgeMeshes = [];
  let hoveredMesh = null;
  let sweepAngle = 0.65;
  let isDragging = false;
  let dragMoved = false;
  let dragStart = { x: 0, y: 0 };
  let userOrbitOffset = { x: 0, y: 0 };
  let pointerOffset = { x: 0, y: 0 };
  let ringBuildTime = performance.now();

  const wedgesGroup = new THREE.Group();
  sunburstGroup.add(wedgesGroup);

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2(99, 99);
  const pointerPx = { x: 0, y: 0 };
  let pointerInside = false;
  const hubWorldVec = new THREE.Vector3();

  // Calibrated keyframes aligned to actual DOM sections (0.0, 0.25, 0.50, 0.75, 1.0)
  // Sized so Hero clears headline + CTAs cleanly, Band 2/3 clear story-panels, Band 4 expands wide, Band 5 glows behind glass
  const PAGE_KEYFRAMES = [
    { t: 0.00, x: 0.0,  y: -0.14, z: 0.0, scale: 0.72, explode: 0.00, rotX: 0.22, rotY: -0.06, rotZ: 0.00, focusClutter: 0.0, hubAlpha: 1.0 },
    { t: 0.25, x: 2.55, y:  0.00, z: 0.2, scale: 0.84, explode: 0.72, rotX: 0.36, rotY: -0.32, rotZ: 0.45, focusClutter: 1.0, hubAlpha: 1.0 },
    { t: 0.50, x: -2.6, y:  0.00, z: 0.2, scale: 0.86, explode: 0.52, rotX: 0.32, rotY: 0.34,  rotZ: 1.05, focusClutter: 0.2, hubAlpha: 1.0 },
    { t: 0.75, x: 0.0,  y:  0.10, z: 1.1, scale: 1.48, explode: 1.20, rotX: 0.14, rotY: 0.00,  rotZ: 1.65, focusClutter: 0.0, hubAlpha: 0.0 },
    { t: 1.00, x: 0.0,  y: -0.12, z: 0.0, scale: 1.04, explode: 0.14, rotX: 0.26, rotY: 0.00,  rotZ: 2.15, focusClutter: 0.0, hubAlpha: 0.0 }
  ];

  function currentRoot() {
    return rootStack[rootStack.length - 1];
  }

  function clearWedges() {
    for (const mesh of wedgeMeshes) {
      mesh.geometry.dispose();
      mesh.material.dispose();
    }
    wedgeMeshes = [];
    wedgesGroup.clear();
    hoveredMesh = null;
  }

  function formatGB(gb) {
    return `${gb.toFixed(gb >= 100 ? 1 : 2)} GB`;
  }

  function buildRingsForRoot(rootNode) {
    clearWedges();
    ringBuildTime = performance.now();

    const ringSpecs = [
      { inner: 1.05, outer: 1.80, depth: 0.30, zBase: 0.04 },
      { inner: 1.87, outer: 2.54, depth: 0.22, zBase: 0.0 },
      { inner: 2.61, outer: 3.20, depth: 0.14, zBase: -0.04 }
    ];

    const totalSize = rootNode.sizeGB;
    const startOffset = Math.PI * 0.55;
    let indexCounter = 0;

    function addChildren(node, depth, aStart, aEnd, topBranchId) {
      if (depth >= ringSpecs.length || !node.children || node.children.length === 0) return;

      const spec = ringSpecs[depth];
      const childrenTotal = node.children.reduce((acc, c) => acc + c.sizeGB, 0) || node.sizeGB;
      let cursor = aStart;

      for (const child of node.children) {
        const branchId = depth === 0 ? child.id : topBranchId;
        const span = (aEnd - aStart) * (child.sizeGB / childrenTotal);
        const childStart = cursor;
        const childEnd = cursor + span;
        cursor = childEnd;

        const geo = createWedgeGeometry(spec.inner, spec.outer, childStart, childEnd, spec.depth);
        if (geo) {
          const hex = colorMode === 'spectrum' ? child.spectrum : child.tonal;
          const color = new THREE.Color(hex);
          const mat = new THREE.MeshPhysicalMaterial({
            color,
            roughness: 0.24,
            metalness: 0.14,
            clearcoat: 0.72,
            clearcoatRoughness: 0.16,
            emissive: color.clone(),
            emissiveIntensity: 0.12
          });

          const mesh = new THREE.Mesh(geo, mat);
          const midAngle = (childStart + childEnd) * 0.5;
          mesh.userData = {
            node: child,
            branchId,
            depth,
            orderIndex: indexCounter++,
            midAngle,
            baseZ: spec.zBase,
            baseEmissive: 0.12,
            percent: ((child.sizeGB / totalSize) * 100).toFixed(1),
            colorHex: hex
          };
          mesh.scale.setScalar(0.01);
          wedgesGroup.add(mesh);
          wedgeMeshes.push(mesh);
        }

        addChildren(child, depth + 1, childStart, childEnd, branchId);
      }
    }

    addChildren(rootNode, 0, startOffset, startOffset + Math.PI * 2, null);

    hubNameEl.textContent = rootNode.name;
    hubSizeEl.textContent = formatGB(rootNode.sizeGB);
    resetHudToRoot(rootNode);
    renderBreadcrumbs();
    if (onStateChange) onStateChange({ root: rootNode, colorMode, isPlaying });
  }

  function resetHudToRoot(rootNode) {
    if (hudSwatchEl) hudSwatchEl.style.background = colorMode === 'spectrum' ? rootNode.spectrum : rootNode.tonal;
    if (hudPathEl) hudPathEl.textContent = `${rootNode.path} · Drag to turn · Click any slice`;
    if (hudMetaEl) hudMetaEl.textContent = formatGB(rootNode.sizeGB);
    if (tooltipEl) tooltipEl.hidden = true;
  }

  function renderBreadcrumbs() {
    if (!breadcrumbsEl) return;
    breadcrumbsEl.innerHTML = '';
    rootStack.forEach((node, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'crumb-btn';
      btn.textContent = node.name;
      btn.addEventListener('click', () => {
        if (idx < rootStack.length - 1) {
          rootStack = rootStack.slice(0, idx + 1);
          buildRingsForRoot(currentRoot());
        }
      });
      breadcrumbsEl.appendChild(btn);

      if (idx < rootStack.length - 1) {
        const sep = document.createElement('span');
        sep.textContent = '/';
        sep.setAttribute('aria-hidden', 'true');
        breadcrumbsEl.appendChild(sep);
      }
    });
  }

  function updateHoverFromPointer() {
    if (isDragging) {
      container.style.cursor = 'grabbing';
      return;
    }

    if (!pointerInside) {
      if (hoveredMesh) {
        hoveredMesh = null;
        resetHudToRoot(currentRoot());
      }
      container.style.cursor = 'grab';
      return;
    }

    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects([...wedgeMeshes, hubMesh], false);

    if (hits.length === 0) {
      if (hoveredMesh) {
        hoveredMesh = null;
        resetHudToRoot(currentRoot());
      }
      container.style.cursor = 'grab';
      return;
    }

    const hitObj = hits[0].object;
    if (hitObj.userData.isHub) {
      hoveredMesh = null;
      container.style.cursor = rootStack.length > 1 ? 'pointer' : 'grab';
      if (hudSwatchEl) hudSwatchEl.style.background = '#f5f5f7';
      if (hudPathEl) hudPathEl.textContent = rootStack.length > 1 ? `Back to ${rootStack[rootStack.length - 2].name}` : currentRoot().path;
      if (hudMetaEl) hudMetaEl.textContent = formatGB(currentRoot().sizeGB);
      if (tooltipEl) tooltipEl.hidden = true;
      return;
    }

    hoveredMesh = hitObj;
    const { node, percent, colorHex } = hitObj.userData;
    const canDrill = Boolean(node.children && node.children.length > 0);
    container.style.cursor = canDrill ? 'pointer' : 'crosshair';
    if (hudSwatchEl) hudSwatchEl.style.background = colorHex;
    if (hudPathEl) hudPathEl.textContent = `${node.name} — ${node.summary || node.path}`;
    if (hudMetaEl) hudMetaEl.textContent = `${formatGB(node.sizeGB)} · ${percent}%`;

    if (tooltipEl) {
      tooltipEl.hidden = false;
      tooltipEl.innerHTML = `<span class="tt-dot" style="background:${colorHex}"></span><strong>${node.name}</strong><span class="tt-size">${formatGB(node.sizeGB)} · ${percent}%</span>`;
      const tw = tooltipEl.offsetWidth || 180;
      const th = tooltipEl.offsetHeight || 36;
      const dockReserve = dockEl && !dockEl.classList.contains('is-dock-hidden') ? dockEl.offsetHeight + 18 : 20;
      const tx = Math.min(container.clientWidth - tw - 12, Math.max(12, pointerPx.x + 14));
      const ty = Math.min(container.clientHeight - th - dockReserve, Math.max(12, pointerPx.y - th - 10));
      tooltipEl.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
    }
  }

  window.addEventListener('pointermove', (e) => {
    const rect = container.getBoundingClientRect();
    pointerPx.x = e.clientX - rect.left;
    pointerPx.y = e.clientY - rect.top;
    pointer.x = (pointerPx.x / rect.width) * 2 - 1;
    pointer.y = -(pointerPx.y / rect.height) * 2 + 1;

    const overInteractive =
      e.target instanceof Element &&
      Boolean(
        e.target.closest(
          'a, button, summary, details, .glass-panel, .site-header, .stage-dock, .hero-header-block, .cta-meta, .scroll-cue'
        )
      );
    pointerInside =
      !overInteractive &&
      pointerPx.x >= 0 &&
      pointerPx.x <= rect.width &&
      pointerPx.y >= 0 &&
      pointerPx.y <= rect.height;

    if (isDragging) {
      const dx = e.clientX - dragStart.x;
      const dy = e.clientY - dragStart.y;
      if (Math.hypot(dx, dy) > 4) dragMoved = true;
      dragStart = { x: e.clientX, y: e.clientY };
      userOrbitOffset.y = THREE.MathUtils.clamp(userOrbitOffset.y + dx * 0.007, -0.75, 0.75);
      userOrbitOffset.x = THREE.MathUtils.clamp(userOrbitOffset.x + dy * 0.007, -0.55, 0.75);
    } else if (!overInteractive) {
      pointerOffset.y = pointer.x * 0.08;
      pointerOffset.x = -pointer.y * 0.06;
    }
  });

  function endDrag(e) {
    if (!isDragging) return;
    isDragging = false;
    if (e && e.pointerId !== undefined) {
      try {
        container.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    }
  }

  container.addEventListener('pointerdown', (e) => {
    isDragging = true;
    dragMoved = false;
    dragStart = { x: e.clientX, y: e.clientY };
    container.setPointerCapture(e.pointerId);
    container.style.cursor = 'grabbing';
  });

  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  container.addEventListener('click', () => {
    if (dragMoved || !pointerInside) return;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects([...wedgeMeshes, hubMesh], false);
    if (hits.length === 0) return;

    const hit = hits[0].object;
    if (hit.userData.isHub) {
      if (rootStack.length > 1) {
        rootStack.pop();
        buildRingsForRoot(currentRoot());
      }
      return;
    }

    const node = hit.userData.node;
    if (node && node.children && node.children.length > 0) {
      rootStack.push(node);
      buildRingsForRoot(node);
    }
  });

  let lastMeasuredW = container.clientWidth;
  let lastMeasuredH = Math.max(1, container.clientHeight);
  let pendingResize = null;

  const resizeObserver = new ResizeObserver(() => {
    const w = container.clientWidth;
    const h = Math.max(1, container.clientHeight);
    if (w > 0 && (w !== lastMeasuredW || h !== lastMeasuredH)) {
      pendingResize = { w, h };
    }
  });
  resizeObserver.observe(container);

  let rafId = 0;
  let lastTime = performance.now();
  let contextLost = false;

  const onContextLost = (e) => {
    e.preventDefault();
    contextLost = true;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  const onContextRestored = () => {
    contextLost = false;
    if (envRT) envRT.dispose();
    envRT = createStudioEnvironment(renderer);
    scene.environment = envRT.texture;
    lastTime = performance.now();
    if (!rafId) rafId = requestAnimationFrame(animate);
  };

  renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);
  renderer.domElement.addEventListener('webglcontextrestored', onContextRestored, false);

  function animate(now) {
    if (contextLost) return;
    rafId = requestAnimationFrame(animate);

    // Apply canvas resizes synchronously right before rendering so buffer never clears between frames
    if (pendingResize) {
      lastMeasuredW = pendingResize.w;
      lastMeasuredH = pendingResize.h;
      pendingResize = null;
      camera.aspect = lastMeasuredW / lastMeasuredH;
      camera.updateProjectionMatrix();
      renderer.setSize(lastMeasuredW, lastMeasuredH);
    }

    const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
    lastTime = now;
    const elapsedSinceBuild = Math.max(0, (now - ringBuildTime) / 1000);

    const cw = lastMeasuredW;
    const ch = lastMeasuredH;
    const aspect = cw / ch;
    const narrow = cw < 900;
    const midWidth = cw >= 900 && cw < 1340;

    const pose = sampleKeyframes(PAGE_KEYFRAMES, prefersReducedMotion ? 0 : scrollProgress);

    // Responsive camera distance keeping hero clear of text and narrow viewports unclipped
    const fitByAspect = 9.8 / Math.max(0.45, aspect);
    const baseCamZ = Math.max(ch < 740 ? 14.0 : 12.8, fitByAspect);
    camera.position.z += (baseCamZ - camera.position.z) * 0.08;
    camera.position.y += (-0.32 - camera.position.y) * 0.08;
    camera.lookAt(0, 0, 0);

    // Dampen pan & explode cleanly on mobile and mid-width laptops so rings clear .story-panel
    const panStrength = narrow ? 0.14 : midWidth ? 0.85 : 1.0;
    const explodeScale = narrow ? 0.45 : midWidth ? 0.78 : 1.0;
    const effectiveExplode = pose.explode * explodeScale;
    const floatY = isPlaying ? Math.sin(now * 0.0012) * 0.04 : 0;

    sunburstGroup.position.x += (pose.x * panStrength - sunburstGroup.position.x) * 0.085;
    sunburstGroup.position.y += (pose.y + floatY - sunburstGroup.position.y) * 0.085;
    sunburstGroup.position.z += (pose.z - sunburstGroup.position.z) * 0.085;

    const targetScale = (narrow ? 0.84 : midWidth ? 0.92 : 1.0) * pose.scale;
    const currentScale = sunburstGroup.scale.x;
    sunburstGroup.scale.setScalar(currentScale + (targetScale - currentScale) * 0.085);

    const desiredX = pose.rotX + userOrbitOffset.x + pointerOffset.x;
    const desiredY = pose.rotY + userOrbitOffset.y + pointerOffset.y;
    sunburstGroup.rotation.x += (desiredX - sunburstGroup.rotation.x) * 0.08;
    sunburstGroup.rotation.y += (desiredY - sunburstGroup.rotation.y) * 0.08;

    wedgesGroup.rotation.z += (pose.rotZ - wedgesGroup.rotation.z) * 0.08;

    if (isPlaying) {
      sweepAngle = (sweepAngle + dt * 0.65) % (Math.PI * 2);
      sweepGroup.rotation.z = sweepAngle;
      // Keep radar sweep hugging close above the rings
      sweepGroup.position.z = 0.36 + effectiveExplode * 0.36;
      sweepGroup.visible = true;
      sweepMat.uniforms.uOpacity.value = 0.22;
      particles.rotation.z += dt * 0.03;
    } else {
      sweepGroup.visible = false;
    }

    updateHoverFromPointer();

    for (const mesh of wedgeMeshes) {
      const { depth, orderIndex, midAngle, baseZ, baseEmissive, branchId } = mesh.userData;

      const delay = depth * 0.06 + orderIndex * 0.01;
      const localT = prefersReducedMotion
        ? 1
        : Math.min(1, Math.max(0, (elapsedSinceBuild - delay) / 0.42));
      const eased = 1 - Math.pow(1 - localT, 3);
      mesh.scale.setScalar(0.1 + 0.9 * eased);

      const radialBurst = effectiveExplode * (0.28 + depth * 0.34);
      const zSpread = effectiveExplode * (0.34 - depth * 0.30);

      const isFocusedBranch = pose.focusClutter > 0.05 && branchId === 'downloads-caches';
      const focusBoostZ = isFocusedBranch ? pose.focusClutter * 0.28 : 0;
      const focusBoostRadial = isFocusedBranch ? pose.focusClutter * 0.18 : 0;

      const totalRadial = radialBurst + focusBoostRadial;
      mesh.position.x += (Math.cos(midAngle) * totalRadial - mesh.position.x) * 0.14;
      mesh.position.y += (Math.sin(midAngle) * totalRadial - mesh.position.y) * 0.14;

      let sweepWave = 0;
      if (isPlaying) {
        let diff = sweepAngle - (midAngle + wedgesGroup.rotation.z);
        diff = Math.atan2(Math.sin(diff), Math.cos(diff));
        if (diff >= 0 && diff < 0.5) {
          sweepWave = 1 - diff / 0.5;
        }
      }

      const isHovered = mesh === hoveredMesh;
      const goalZ = baseZ + zSpread + focusBoostZ + (isHovered ? 0.28 : sweepWave * 0.1);
      mesh.position.z += (goalZ - mesh.position.z) * 0.18;

      const focusGlow = isFocusedBranch ? pose.focusClutter * 0.3 : 0;
      const targetEmissive = isHovered
        ? 0.55
        : Math.max(0.05, baseEmissive + sweepWave * 0.34 + effectiveExplode * 0.1 + focusGlow);
      mesh.material.emissiveIntensity += (targetEmissive - mesh.material.emissiveIntensity) * 0.18;
    }

    // Project along the hub cylinder's tilted front-cap normal so text stays centered
    if (hubLabelEl) {
      hubMesh.updateMatrixWorld();
      hubWorldVec.set(0, 0, 0.19).applyMatrix4(hubMesh.matrixWorld);
      hubWorldVec.project(camera);
      const hx = (hubWorldVec.x * 0.5 + 0.5) * cw;
      const hy = (-hubWorldVec.y * 0.5 + 0.5) * ch;
      hubLabelEl.style.transform = `translate3d(${hx}px, ${hy}px, 0) translate(-50%, -50%)`;
      hubLabelEl.style.opacity = String(pose.hubAlpha);
    }

    renderer.render(scene, camera);
  }

  buildRingsForRoot(DISK_TREE);
  rafId = requestAnimationFrame(animate);

  return {
    setScrollProgress(val) {
      scrollProgress = clamp01(val);
    },
    setColorMode(mode) {
      colorMode = mode;
      buildRingsForRoot(currentRoot());
    },
    togglePlay() {
      isPlaying = !isPlaying;
      if (onStateChange) onStateChange({ root: currentRoot(), colorMode, isPlaying });
      return isPlaying;
    },
    resetRoot() {
      userOrbitOffset = { x: 0, y: 0 };
      rootStack = [DISK_TREE];
      buildRingsForRoot(DISK_TREE);
    },
    destroy() {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      clearWedges();
      guideMeshes.forEach((m) => {
        m.geometry.dispose();
        m.material.dispose();
      });
      hubGeo.dispose();
      hubMat.dispose();
      hubRimGeo.dispose();
      hubRimMat.dispose();
      sweepGeo.dispose();
      sweepMat.dispose();
      sweepTips.forEach((m) => {
        m.geometry.dispose();
        m.material.dispose();
      });
      particlesGeo.dispose();
      particlesMat.dispose();
      if (particleTex) particleTex.dispose();
      envRT.dispose();
      renderer.dispose();
    }
  };
}
