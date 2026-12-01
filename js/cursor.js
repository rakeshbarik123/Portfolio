/* ==========================================================================
   ANTIGRAVITY FULL-PAGE PARTICLE FIELD
   Adapted from kabillanta/antigravity-particle (Medusae) physics to pure
   Vanilla JavaScript + HTML5 Canvas (60 FPS, zero external dependencies).
   Native browser cursor is preserved (no custom cursor object/ring/orb).
   ========================================================================== */

(function () {
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const canvas = document.getElementById('antigravity-particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const isTouchDevice =
    (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
    'ontouchstart' in window;

  // Medusae-inspired physics configuration
  const CONFIG = {
    dragFactor: 0.045,
    settleFactor: 0.025,
    jitterRadius: 0.065,
    radiusBase: 1.55,
    radiusAmplitude: 0.28,
    shapeAmplitude: 0.42,
    rimWidth: 1.35,
    outerOscFreq: 2.6,
    outerOscAmp: 0.22,
    haloScaleX: 1.25,
    haloScaleY: 1.0,
    baseRadiusPx: 1.7,
    activeRadiusBoostPx: 2.35,
    blobScaleX: 1.0,
    blobScaleY: 0.58,
    rotationSpeed: 0.14,
    rotationJitter: 0.22
  };

  let width = 0;
  let height = 0;
  let dpr = 1;
  let worldHalfW = 4;
  let worldHalfH = 2.5;
  let particles = [];

  // Mouse state in world coordinates
  let targetMouseX = 0;
  let targetMouseY = 0;
  let laggedMouseX = 0;
  let laggedMouseY = 0;
  let mouseActive = false;
  let attractionStrength = 0;

  function smoothstep(edge0, edge1, x) {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  }

  function hash2D(x, y) {
    const s = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
    return s - Math.floor(s);
  }

  function noise2D(x, y) {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = x - ix;
    const fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);

    const a = hash2D(ix, iy);
    const b = hash2D(ix + 1, iy);
    const c = hash2D(ix, iy + 1);
    const d = hash2D(ix + 1, iy + 1);

    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
  }

  function mixColor(c1, c2, t) {
    const r = Math.round(c1[0] + (c2[0] - c1[0]) * t);
    const g = Math.round(c1[1] + (c2[1] - c1[1]) * t);
    const b = Math.round(c1[2] + (c2[2] - c1[2]) * t);
    return [r, g, b];
  }

  function getThemePalette() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    if (isLight) {
      return {
        base: [148, 163, 184],  // Slate 400
        one: [29, 78, 216],     // Corporate Blue 700
        two: [59, 130, 246],    // Blue 500
        three: [15, 23, 42],    // Navy Ink
        baseAlpha: 0.28,
        activeAlpha: 0.72
      };
    }
    return {
      base: [71, 85, 105],      // Slate 600
      one: [37, 99, 235],       // Corporate Blue 600
      two: [96, 165, 250],      // Sky Blue 400
      three: [226, 232, 240],   // Crisp Slate/White
      baseAlpha: 0.34,
      activeAlpha: 0.85
    };
  }

  function buildParticles() {
    particles = [];
    const aspect = width / Math.max(height, 1);
    worldHalfH = 3.2;
    worldHalfW = worldHalfH * aspect;

    // Optimize particle count based on viewport width for 60 FPS
    const cols = width < 640 ? 15 : width < 1024 ? 22 : 28;
    const rows = Math.max(10, Math.round(cols / Math.max(aspect, 0.55)));
    const gridW = worldHalfW * 2.15;
    const gridH = worldHalfH * 2.15;
    const jitter = 0.22;

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const u = cols > 1 ? x / (cols - 1) : 0.5;
        const v = rows > 1 ? y / (rows - 1) : 0.5;

        const ox = (u - 0.5) * gridW + (Math.random() - 0.5) * jitter;
        const oy = (v - 0.5) * gridH + (Math.random() - 0.5) * jitter;

        particles.push({
          ox: ox,
          oy: oy,
          x: ox,
          y: oy,
          vx: 0,
          vy: 0,
          random: Math.random(),
          speedBias: 0.75 + Math.random() * 0.5
        });
      }
    }
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildParticles();
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });

  if (!isTouchDevice) {
    window.addEventListener(
      'pointermove',
      function (e) {
        if (e.pointerType === 'touch') return;
        const nx = (e.clientX / Math.max(width, 1)) * 2 - 1;
        const ny = -((e.clientY / Math.max(height, 1)) * 2 - 1);
        targetMouseX = nx * worldHalfW;
        targetMouseY = ny * worldHalfH;
        mouseActive = true;
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', function () {
      mouseActive = false;
    });

    window.addEventListener('blur', function () {
      mouseActive = false;
    });
  }

  let startTime = performance.now();
  let rafId = null;

  function animate(now) {
    const t = (now - startTime) * 0.001;
    const palette = getThemePalette();

    // Smoothly update lagged mouse & attraction blend
    if (mouseActive && !isTouchDevice) {
      const jitterAmt = Math.min(worldHalfW, worldHalfH) * CONFIG.jitterRadius;
      const jx = (Math.sin(t * 0.35) + Math.sin(t * 0.77 + 1.2)) * 0.5 * jitterAmt;
      const jy = (Math.cos(t * 0.31) + Math.sin(t * 0.63 + 2.4)) * 0.5 * jitterAmt;

      laggedMouseX += (targetMouseX + jx - laggedMouseX) * CONFIG.dragFactor;
      laggedMouseY += (targetMouseY + jy - laggedMouseY) * CONFIG.dragFactor;
      attractionStrength += (1 - attractionStrength) * 0.06;
    } else {
      laggedMouseX += (0 - laggedMouseX) * CONFIG.settleFactor;
      laggedMouseY += (0 - laggedMouseY) * CONFIG.settleFactor;
      attractionStrength += (0 - attractionStrength) * 0.035;
    }

    ctx.clearRect(0, 0, width, height);

    const driftSpeed = t * 0.15;
    const breathCycle = Math.sin(t * 0.8);
    const baseRadius = CONFIG.radiusBase + breathCycle * CONFIG.radiusAmplitude;
    const pushAmt = (breathCycle * 0.5 + 0.5) * 0.32;
    const pxScaleX = width / (worldHalfW * 2);
    const pxScaleY = height / (worldHalfH * 2);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      // 1. Alive Flow (continuous organic drift)
      const dxFlow =
        Math.sin(driftSpeed + p.oy * 0.5) + Math.sin(driftSpeed * 0.5 + p.oy * 2.0);
      const dyFlow =
        Math.cos(driftSpeed + p.ox * 0.5) + Math.cos(driftSpeed * 0.5 + p.ox * 2.0);

      let homeX = p.ox + dxFlow * 0.16;
      let homeY = p.oy + dyFlow * 0.16;

      // 2. Medusae Halo & Gravitational Attraction toward Mouse
      const relX = homeX - laggedMouseX;
      const relY = homeY - laggedMouseY;
      const scaledX = relX / CONFIG.haloScaleX;
      const scaledY = relY / CONFIG.haloScaleY;
      const dist = Math.hypot(scaledX, scaledY);
      const dirLen = Math.max(Math.hypot(relX, relY), 0.0001);
      const dirX = relX / dirLen;
      const dirY = relY / dirLen;

      const shapeFactor = noise2D(dirX * 2.0, dirY * 2.0 + t * 0.1);
      const currentRadius = baseRadius + shapeFactor * CONFIG.shapeAmplitude;
      const rimInfluence =
        smoothstep(CONFIG.rimWidth, 0.0, Math.abs(dist - currentRadius)) *
        attractionStrength;

      // Gravitational pull + rim breathing + outer wave oscillation
      let targetX = homeX;
      let targetY = homeY;

      if (attractionStrength > 0.01) {
        // Gentle gravitational pull inward near cursor + rim oscillation
        const pull = smoothstep(2.6, 0.0, dist) * 0.24 * attractionStrength * p.speedBias;
        targetX -= dirX * pull;
        targetY -= dirY * pull;

        targetX += dirX * pushAmt * rimInfluence;
        targetY += dirY * pushAmt * rimInfluence;

        const outerInf = smoothstep(baseRadius + 0.3, baseRadius + 1.9, dist) * attractionStrength;
        const outerOsc = Math.sin(t * CONFIG.outerOscFreq + homeX * 0.6 + homeY * 0.6);
        targetX += dirX * outerOsc * CONFIG.outerOscAmp * outerInf;
        targetY += dirY * outerOsc * CONFIG.outerOscAmp * outerInf;
      }

      // Spring-like physics toward target with smooth damping
      const spring = 0.08 * p.speedBias;
      p.vx = (p.vx + (targetX - p.x) * spring) * 0.82;
      p.vy = (p.vy + (targetY - p.y) * spring) * 0.82;
      p.x += p.vx;
      p.y += p.vy;

      // Convert world coordinates to screen pixels
      const screenX = (p.x / worldHalfW) * (width * 0.5) + width * 0.5;
      const screenY = -(p.y / worldHalfH) * (height * 0.5) + height * 0.5;

      // Skip off-screen particles
      if (screenX < -20 || screenX > width + 20 || screenY < -20 || screenY > height + 20) {
        continue;
      }

      // 3. Particle Size, Stretch & Organic Rotation
      const sizePulse = Math.sin(t + p.x) * 0.25;
      const radiusPx =
        CONFIG.baseRadiusPx + sizePulse + rimInfluence * CONFIG.activeRadiusBoostPx;
      const rx = radiusPx * CONFIG.blobScaleX * (1 + rimInfluence * 0.45);
      const ry = radiusPx * CONFIG.blobScaleY;

      const oscPhase = p.random * Math.PI * 2;
      const osc = 0.5 + 0.5 * Math.sin(t * 0.6 + oscPhase);
      const jitter =
        Math.sin(t * CONFIG.rotationSpeed * (0.6 + osc) + p.x * 0.35 + p.y * 0.35) *
        CONFIG.rotationJitter;
      const angle = Math.atan2(-dirY, dirX) + jitter;

      // 4. Corporate Color Blending
      const cMix1 = Math.sin(p.x * 0.8 + t * 1.1) * 0.5 + 0.5;
      const cMix2 = Math.sin(p.y * 0.8 + t * 0.9 + cMix1) * 0.5 + 0.5;
      let activeRgb = mixColor(palette.one, palette.two, cMix1);
      activeRgb = mixColor(activeRgb, palette.three, cMix2 * 0.45);

      const colorT = smoothstep(0.08, 0.78, rimInfluence);
      const finalRgb = mixColor(palette.base, activeRgb, colorT);
      const alpha = palette.baseAlpha + (palette.activeAlpha - palette.baseAlpha) * rimInfluence;

      ctx.save();
      ctx.translate(screenX, screenY);
      ctx.rotate(angle);
      ctx.fillStyle = `rgba(${finalRgb[0]}, ${finalRgb[1]}, ${finalRgb[2]}, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Unused scale refs kept cleanly for aspect awareness
    void pxScaleX;
    void pxScaleY;

    rafId = window.requestAnimationFrame(animate);
  }

  rafId = window.requestAnimationFrame(animate);

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else if (!rafId) {
      startTime = performance.now();
      rafId = window.requestAnimationFrame(animate);
    }
  });
})();
