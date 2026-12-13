window.Dolce = window.Dolce || {};

(function () {
  const { useEffect, useRef } = React;
  const html = htm.bind(React.createElement);

  /**
   * WebGL Three.js GPU Particle Title inspired by Webild's GrainTitle shader.
   * Samples every pixel of the rendered "DOLCE" wordmark, animates a center-outward
   * swirling formation intro synced with CSS maskImage, and reacts to pointer velocity
   * with real-time wind-gust cocoa/gold-dust dispersion.
   */
  window.Dolce.DolceTextParticles = function DolceTextParticles({ containerRef, titleRef, ready = true }) {
    const mountRef = useRef(null);
    const readyRef = useRef(ready);
    readyRef.current = ready;

    useEffect(() => {
      const mount = mountRef.current;
      const container = containerRef && containerRef.current;
      const titleEl = titleRef && titleRef.current;
      if (!mount || !container || !titleEl || typeof THREE === 'undefined') return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const vertexShader = `
        attribute vec3 seed;
        uniform vec2 uView;
        uniform vec3 uPointer;
        uniform vec2 uWind;
        uniform float uTime, uGust, uIntro, uUnit, uSize, uTop, uTall;
        varying float vAlpha, vShade, vDown;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }
        float noise(vec2 p) {
          vec2 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + 1.0), f.x),
            f.y
          );
        }

        void main() {
          vec2 p = position.xy;
          vDown = clamp((p.y - uTop) / max(uTall, 1.0), 0.0, 1.0);
          float life = fract(uTime * (0.055 + 0.055 * seed.y) + seed.z);

          vec2 gap = p - uPointer.xy;
          float near = exp(-dot(gap, gap) / (52000.0 * uUnit * uUnit)) * uPointer.z * uGust;
          float stirred = min(1.0, near * 1.75) * step(0.58, seed.x);
          float ambientGust = smoothstep(0.42, 0.78, noise(p * 0.005 / uUnit + vec2(-uTime * 0.09, 0.0))) * 0.85 * step(0.84, seed.x);
          float gust = min(1.0, ambientGust + stirred);

          vec2 away = uWind * life * 270.0 * (0.3 + seed.y) * (1.0 + 0.35 * stirred);
          away.y += sin(p.x * 0.012 / uUnit + life * 5.0 + uTime * 0.35) * 44.0 * life;
          p += away * gust * uUnit;

          vec2 centre = vec2(uView.x * 0.5, uTop + uTall * 0.55);
          float out_ = abs(position.x - centre.x) / max(uView.x * 0.5, 1.0);
          float step_ = clamp((uIntro * 1.75 - out_ * 0.55 - seed.y * 0.2), 0.0, 1.0);
          float arrive = 1.0 - pow(1.0 - step_, 3.0);
          float loose = 1.0 - arrive;

          vec2 from = centre + (seed.xz - 0.5) * vec2(280.0, 220.0) * uUnit;
          float curl = (seed.y - 0.5) * 2.8 * loose;
          vec2 path = (from - p) * loose;
          p += mat2(cos(curl), sin(curl), -sin(curl), cos(curl)) * path;
          p.y += sin(position.x * 0.02 / uUnit + seed.z * 6.0 + uTime * 5.0) * 60.0 * uUnit * loose * arrive;

          float flash = 4.0 * step_ * (1.0 - step_);
          vAlpha = smoothstep(0.0, 0.12, step_) * mix(
            mix(0.36, 0.82, flash),
            (0.68 + 0.25 * stirred) * (1.0 - life) * smoothstep(0.0, 0.05, life),
            gust * smoothstep(0.8, 1.0, step_)
          );
          vShade = 0.42 + 0.44 * seed.y + 0.45 * pow(seed.z, 12.0) + 0.6 * flash + 0.35 * stirred;
          gl_PointSize = uSize * (0.78 + 0.55 * seed.z) * (1.0 + 0.55 * flash + 0.35 * stirred);
          gl_Position = vec4(p.x / uView.x * 2.0 - 1.0, 1.0 - p.y / uView.y * 2.0, 0.0, 1.0);
        }
      `;

      const fragmentShader = `
        uniform vec3 uFrom, uTo;
        varying float vAlpha, vShade, vDown;
        void main() {
          float dot_ = 1.0 - smoothstep(0.30, 0.5, length(gl_PointCoord - 0.5));
          vec3 col = mix(uFrom, uTo, smoothstep(0.08, 1.0, vDown)) * vShade;
          gl_FragColor = vec4(col, dot_ * vAlpha);
        }
      `;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: false,
          powerPreference: 'high-performance',
        });
      } catch (e) {
        return;
      }

      const glCanvas = renderer.domElement;
      glCanvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
      mount.innerHTML = '';
      mount.appendChild(glCanvas);

      const scene = new THREE.Scene();
      const camera = new THREE.Camera();

      const uniforms = {
        uView: { value: new THREE.Vector2(1, 1) },
        uPointer: { value: new THREE.Vector3(0, 0, 0) },
        uWind: { value: new THREE.Vector2(1, -0.3) },
        uGust: { value: 0 },
        uTime: { value: 0 },
        uIntro: { value: 0 },
        uUnit: { value: 1 },
        uSize: { value: 2 },
        uTop: { value: 0 },
        uTall: { value: 1 },
        uFrom: { value: new THREE.Color('#B88644') },
        uTo: { value: new THREE.Color('#5E351A') },
      };

      const geometry = new THREE.BufferGeometry();
      const material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms,
        transparent: true,
        depthTest: false,
        depthWrite: false,
      });

      const points = new THREE.Points(geometry, material);
      points.frustumCulled = false;
      scene.add(points);

      const emptyMask = 'linear-gradient(transparent, transparent)';
      titleEl.style.webkitMaskImage = emptyMask;
      titleEl.style.maskImage = emptyMask;

      let destroyed = false;
      let built = false;
      let baseGrain = 2;
      let dpr = Math.min(window.devicePixelRatio || 1, 2);

      function sampleTextParticles() {
        const w = container.clientWidth;
        const h = container.clientHeight;
        if (!w || !h) return null;

        const off = document.createElement('canvas');
        off.width = w;
        off.height = h;
        const ctx = off.getContext('2d', { willReadFrequently: true });
        if (!ctx) return null;

        const hostRect = container.getBoundingClientRect();
        const computed = getComputedStyle(titleEl);
        const fontSize = parseFloat(computed.fontSize) || 120;
        ctx.font = `${computed.fontStyle} ${computed.fontWeight} ${computed.fontSize} ${computed.fontFamily}`;
        ctx.fillStyle = '#ffffff';

        const range = document.createRange();
        const walker = document.createTreeWalker(titleEl, NodeFilter.SHOW_TEXT);
        let minTop = Infinity;
        let maxBot = -Infinity;

        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
          const text = node.textContent || '';
          if (!text.trim()) continue;
          const m = ctx.measureText('x');
          const asc = m.fontBoundingBoxAscent || fontSize * 0.72;
          const desc = m.fontBoundingBoxDescent || fontSize * 0.22;
          const boxH = asc + desc;
          let offset = 0;

          for (const ch of text) {
            range.setStart(node, offset);
            offset += ch.length;
            range.setEnd(node, offset);
            if (!ch.trim()) continue;
            const r = range.getBoundingClientRect();
            if (!r.width && !r.height) continue;
            const baselineY = r.top - hostRect.top + (r.height - boxH) / 2 + asc;
            minTop = Math.min(minTop, baselineY);
            maxBot = Math.max(maxBot, baselineY);
            ctx.fillText(ch, r.left - hostRect.left, baselineY);
          }
        }

        if (!Number.isFinite(minTop)) return null;

        const data = ctx.getImageData(0, 0, w, h).data;
        const pixels = [];
        for (let i = 3; i < data.length; i += 4) {
          if (data[i] > 120) pixels.push((i - 3) / 4);
        }
        if (!pixels.length) return null;

        const count = Math.min(85000, Math.round(pixels.length * 1.15));
        const pos = new Float32Array(count * 3);
        const seed = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
          const px = pixels[Math.floor(Math.random() * pixels.length)];
          pos[i * 3] = (px % w) + Math.random();
          pos[i * 3 + 1] = Math.floor(px / w) + Math.random();
          pos[i * 3 + 2] = 0;
          seed[i * 3] = Math.random();
          seed[i * 3 + 1] = Math.random();
          seed[i * 3 + 2] = Math.random();
        }

        return {
          pos,
          seed,
          count,
          size: fontSize,
          top: minTop - fontSize * 0.73,
          tall: maxBot - minTop + fontSize * 0.73,
          grain: Math.max(1.4, Math.sqrt(pixels.length / count) * 1.45),
        };
      }

      function rebuild() {
        if (destroyed) return;
        const w = container.clientWidth;
        const h = container.clientHeight;
        if (!w || !h) return;

        dpr = Math.min(window.devicePixelRatio || 1, 2);
        renderer.setPixelRatio(dpr);
        renderer.setSize(w, h, false);
        uniforms.uView.value.set(w, h);

        const sampled = sampleTextParticles();
        if (!sampled) return;
        geometry.setAttribute('position', new THREE.BufferAttribute(sampled.pos, 3));
        geometry.setAttribute('seed', new THREE.BufferAttribute(sampled.seed, 3));
        geometry.setDrawRange(0, sampled.count);
        uniforms.uUnit.value = Math.max(0.35, sampled.size / 200);
        uniforms.uTop.value = sampled.top;
        uniforms.uTall.value = sampled.tall;
        baseGrain = sampled.grain;
        built = true;
      }

      const rawPtr = { x: 0, y: 0, on: 0 };
      const smoothPtr = { x: 0, y: 0, on: 0 };
      const prevPtr = { x: 0, y: 0 };

      const onPointerMove = (e) => {
        if (e.pointerType === 'touch') return;
        const rect = container.getBoundingClientRect();
        rawPtr.x = e.clientX - rect.left;
        rawPtr.y = e.clientY - rect.top;
        if (smoothPtr.on < 0.02) {
          smoothPtr.x = rawPtr.x;
          smoothPtr.y = rawPtr.y;
        }
        rawPtr.on = rawPtr.x >= 0 && rawPtr.y >= 0 && rawPtr.x <= rect.width && rawPtr.y <= rect.height ? 1 : 0;
      };

      const onPointerLeave = () => {
        rawPtr.on = 0;
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', onPointerLeave);

      let rafId = 0;
      let lastT = performance.now();
      let elapsed = 0;

      const animate = (now) => {
        if (destroyed) return;
        rafId = requestAnimationFrame(animate);
        const dt = Math.min(0.05, (now - lastT) / 1000);
        lastT = now;
        elapsed += dt;

        const lerpPtr = 1 - Math.exp(-dt * 7);
        smoothPtr.x += (rawPtr.x - smoothPtr.x) * lerpPtr;
        smoothPtr.y += (rawPtr.y - smoothPtr.y) * lerpPtr;
        smoothPtr.on += (rawPtr.on - smoothPtr.on) * (1 - Math.exp(-dt * 3));

        uniforms.uPointer.value.set(smoothPtr.x, smoothPtr.y, smoothPtr.on);

        const dx = smoothPtr.x - prevPtr.x;
        const dy = smoothPtr.y - prevPtr.y;
        prevPtr.x = smoothPtr.x;
        prevPtr.y = smoothPtr.y;

        const speed = Math.hypot(dx, dy);
        const targetGust = smoothPtr.on > 0.05 ? Math.min(1, speed / Math.max(dt, 0.004) / 480) : 0;
        uniforms.uGust.value += (targetGust - uniforms.uGust.value) * (1 - Math.exp(-dt * (targetGust > uniforms.uGust.value ? 4 : 0.9)));

        const windLerp = 1 - Math.exp(-dt * (targetGust > 0.05 ? 2.4 * targetGust : 0.25));
        const wx = targetGust > 0.05 ? dx / speed : 1;
        const wy = targetGust > 0.05 ? dy / speed : -0.3;
        uniforms.uWind.value.x += (wx - uniforms.uWind.value.x) * windLerp;
        uniforms.uWind.value.y += (wy - uniforms.uWind.value.y) * windLerp;

        uniforms.uTime.value = elapsed;
        uniforms.uSize.value = baseGrain * dpr;

        if (built && (readyRef.current || elapsed > 0.8) && uniforms.uIntro.value < 1) {
          uniforms.uIntro.value = Math.min(1, uniforms.uIntro.value + dt / 1.45);
          const sweep = (uniforms.uIntro.value * 1.75 - 0.5) * 100;
          if (uniforms.uIntro.value >= 1) {
            titleEl.style.webkitMaskImage = '';
            titleEl.style.maskImage = '';
          } else if (sweep > 15) {
            const m = `linear-gradient(90deg, transparent ${50 - sweep / 1.1}%, black ${50 - sweep / 1.1 + 14}%, black ${50 + sweep / 1.1 - 14}%, transparent ${50 + sweep / 1.1}%)`;
            titleEl.style.webkitMaskImage = m;
            titleEl.style.maskImage = m;
          }
        }

        renderer.render(scene, camera);
      };

      let resizeTimer = 0;
      const ro = new ResizeObserver(() => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(rebuild, 120);
      });
      ro.observe(container);

      const fontReady =
        document.fonts && document.fonts.ready
          ? document.fonts.ready.catch(() => {})
          : Promise.resolve();

      Promise.race([fontReady, new Promise((r) => setTimeout(r, 1500))]).then(() => {
        if (destroyed) return;
        rebuild();
        rafId = requestAnimationFrame(animate);
      });

      return () => {
        destroyed = true;
        cancelAnimationFrame(rafId);
        clearTimeout(resizeTimer);
        ro.disconnect();
        window.removeEventListener('pointermove', onPointerMove);
        document.documentElement.removeEventListener('pointerleave', onPointerLeave);
        titleEl.style.webkitMaskImage = '';
        titleEl.style.maskImage = '';
        geometry.dispose();
        material.dispose();
        renderer.dispose();
      };
    }, [containerRef, titleRef]);

    return html`<div
      ref=${mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2]"
    />`;
  };
})();
