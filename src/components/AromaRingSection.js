window.Dolce = window.Dolce || {};

(function () {
  const { useEffect, useRef } = React;
  const html = htm.bind(React.createElement);

  /**
   * WebGL Shader Aroma Ring inspired by Webild's FeaturesSoundRing + SoundRing.
   * Renders an interactive noise-driven golden espresso & amber aura ring behind
   * the centered sensory statement and bold culinary spec readouts.
   */
  window.Dolce.AromaRingSection = function AromaRingSection() {
    const stageRef = useRef(null);

    useEffect(() => {
      const container = stageRef.current;
      if (!container || typeof THREE === 'undefined') return;

      const vertexShader = `
        varying vec2 vAt;
        void main() {
          vAt = position.xy * 0.5;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `;

      const fragmentShader = `
        uniform float uTime, uCalm;
        uniform vec3 uPointer;
        varying vec2 vAt;

        vec3 grad(vec3 p) {
          p = vec3(
            dot(p, vec3(127.1, 311.7, 74.7)),
            dot(p, vec3(269.5, 183.3, 246.1)),
            dot(p, vec3(113.5, 271.9, 124.6))
          );
          return fract(sin(p) * 43758.5453) * 2.0 - 1.0;
        }

        float noise(vec3 p) {
          vec3 i = floor(p), f = fract(p);
          vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
          vec2 k = vec2(0.0, 1.0);
          return mix(
            mix(
              mix(dot(grad(i), f), dot(grad(i + k.yxx), f - k.yxx), u.x),
              mix(dot(grad(i + k.xyx), f - k.xyx), dot(grad(i + k.yyx), f - k.yyx), u.x),
              u.y
            ),
            mix(
              mix(dot(grad(i + k.xxy), f - k.xxy), dot(grad(i + k.yxy), f - k.yxy), u.x),
              mix(dot(grad(i + k.xyy), f - k.xyy), dot(grad(i + k.yyy), f - k.yyy), u.x),
              u.y
            ),
            u.z
          );
        }

        float line(float d, float wide) {
          d /= wide;
          return exp(-d * d);
        }

        float strand(vec3 p, float sharp) {
          return pow(max(0.0, 1.0 - abs(noise(p)) * 2.4), sharp);
        }

        vec3 warmSpectrum(float w) {
          // Warm champagne gold -> crema amber -> roasted cocoa highlight
          vec3 c1 = vec3(0.98, 0.89, 0.72);
          vec3 c2 = vec3(0.78, 0.61, 0.33);
          vec3 c3 = vec3(0.55, 0.35, 0.17);
          return mix(mix(c1, c2, smoothstep(0.0, 0.55, w)), c3, smoothstep(0.5, 1.0, w));
        }

        void main() {
          float r = length(vAt);
          if (r < 0.25 || r > 0.5) discard;
          vec2 dir = vAt / r;
          float turn = atan(dir.y, dir.x);
          float near = exp(-dot(vAt - uPointer.xy, vAt - uPointer.xy) * 46.0) * uPointer.z;
          float lobe = smoothstep(-0.15, 0.5, noise(vec3(dir * 1.5, uTime * 0.22)));
          float burst = smoothstep(0.0, 0.55, noise(vec3(dir * 4.2 + 9.0, uTime * 0.5)));
          float power = mix(1.35, 0.95, uCalm);
          float reach = 0.012 + (0.026 * lobe + 0.072 * burst * (0.3 + lobe)) * power + near * 0.055;
          float bend = (noise(vec3(dir * 3.0, uTime * 0.4)) * 0.004 + noise(vec3(dir * 13.0, uTime * 0.9)) * 0.0022 * burst) * power;
          float d = r - 0.333 - bend;
          float out_ = max(d, 0.0);

          vec2 lean = dir + vec2(-dir.y, dir.x) * out_ * 0.5 * noise(vec3(dir * 2.0, 4.0 + uTime * 0.15));
          float fine = strand(vec3(lean * 30.0, out_ * 10.0 + uTime * 0.7), 2.5);
          float hair = strand(vec3(lean * 84.0, out_ * 18.0 + uTime * 1.1), 3.5);
          float silk = mix(0.75, 0.12 + 1.15 * fine + 0.85 * hair * (0.4 + fine), smoothstep(0.0, 0.022, out_));

          vec3 color = vec3(0.0);
          vec3 whole = vec3(0.0);
          for (int i = 0; i < 10; i++) {
            float w = (float(i) + 0.5) / 10.0;
            vec3 tone = warmSpectrum(w);
            float shift = w - 0.5;
            float plume = exp(-out_ / (reach * (0.55 + 0.95 * w)) * 1.7) * smoothstep(-0.006, 0.003, d - shift * 0.005) * silk * 0.85;
            float rim = line(d - shift * 0.0085, 0.0024) * 2.0 + line(d - shift * 0.02, 0.013) * 0.24;
            float inner = line(r - 0.3165 - shift * 0.0014, 0.0009) * (0.14 + 0.9 * pow(0.5 + 0.5 * cos(turn - uTime * 0.35), 3.0));
            inner += line(r - 0.30 - shift * 0.0012, 0.0008) * (0.1 + 0.7 * pow(0.5 + 0.5 * cos(turn + uTime * 0.27 + 2.0), 4.0));
            color += tone * (plume + rim + inner);
            whole += tone;
          }
          color /= max(whole, vec3(0.001));
          color *= 0.85 + 0.35 * noise(vec3(dir * 1.2, uTime * 0.3 + 5.0));
          color = 1.0 - exp(-color * 1.8);
          float mask = 1.0 - smoothstep(0.42, 0.495, r);
          float alpha = clamp(length(color) * mask * 1.15, 0.0, 1.0);
          gl_FragColor = vec4(color * mask, alpha);
        }
      `;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'high-performance' });
      } catch (e) {
        return;
      }

      const canvas = renderer.domElement;
      canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
      container.innerHTML = '';
      container.appendChild(canvas);

      const scene = new THREE.Scene();
      const camera = new THREE.Camera();
      const uniforms = {
        uTime: { value: 0 },
        uCalm: { value: 0.2 },
        uPointer: { value: new THREE.Vector3(0, 0, 0) },
      };

      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(2, 2),
        new THREE.ShaderMaterial({
          vertexShader,
          fragmentShader,
          uniforms,
          transparent: true,
          depthTest: false,
          depthWrite: false,
        })
      );
      mesh.frustumCulled = false;
      scene.add(mesh);

      const rawPtr = { x: 0, y: 0, on: 0 };
      const smoothPtr = { x: 0, y: 0, on: 0 };

      const onResize = () => {
        const w = container.clientWidth || 600;
        const h = container.clientHeight || 600;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(w, h, false);
      };

      const onMove = (e) => {
        if (e.pointerType === 'touch') return;
        const rect = container.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = 0.5 - (e.clientY - rect.top) / rect.height;
        rawPtr.x = nx;
        rawPtr.y = ny;
        rawPtr.on = nx >= -0.5 && nx <= 0.5 && ny >= -0.5 && ny <= 0.5 ? 1 : 0;
      };

      window.addEventListener('pointermove', onMove, { passive: true });
      const ro = new ResizeObserver(onResize);
      ro.observe(container);
      onResize();

      let rafId = 0;
      let running = false;
      let lastT = performance.now();
      let elapsed = 0;

      const tick = (now) => {
        if (!running) return;
        rafId = requestAnimationFrame(tick);
        const dt = Math.min(0.05, (now - lastT) / 1000);
        lastT = now;
        elapsed += dt;

        const k = 1 - Math.exp(-dt * 6);
        smoothPtr.x += (rawPtr.x - smoothPtr.x) * k;
        smoothPtr.y += (rawPtr.y - smoothPtr.y) * k;
        smoothPtr.on += (rawPtr.on - smoothPtr.on) * (1 - Math.exp(-dt * 3));

        uniforms.uTime.value = elapsed;
        uniforms.uPointer.value.set(smoothPtr.x, smoothPtr.y, smoothPtr.on);
        renderer.render(scene, camera);
      };

      const io = new IntersectionObserver(([entry]) => {
        running = entry.isIntersecting;
        cancelAnimationFrame(rafId);
        if (running) {
          lastT = performance.now();
          rafId = requestAnimationFrame(tick);
        }
      });
      io.observe(container);

      return () => {
        running = false;
        cancelAnimationFrame(rafId);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener('pointermove', onMove);
        mesh.geometry.dispose();
        mesh.material.dispose();
        renderer.dispose();
      };
    }, []);

    return html`
      <section
        id="aroma"
        aria-label="Cold Steep Aroma Resonance"
        className="relative w-full overflow-clip bg-[#140D0A] text-[#FAF3E8] py-16 sm:py-24 px-6 sm:px-10"
      >
        <!-- Shader Ring Container -->
        <div className="relative mx-auto aspect-square w-[128vw] max-w-[900px] left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 flex items-center justify-center">
          <div ref=${stageRef} aria-hidden="true" className="absolute inset-0" />
          <div className="relative z-10 text-center px-6 max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C89B54] mb-3 font-semibold">
              Pure Aroma Extraction
            </p>
            <h2 className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-semibold leading-[1.02] text-[#FAF3E8]">
              Bitterness, <br />
              <span className="italic text-[#C89B54]">turned down.</span>
            </h2>
          </div>
        </div>

        <!-- Bold Two-Column Readouts -->
        <div className="mx-auto max-w-4xl -mt-6 sm:-mt-10 relative z-10">
          <p className="text-base sm:text-xl text-[#FAF3E8]/75 leading-relaxed max-w-2xl">
            <strong className="font-semibold text-[#FAF3E8]">Coarse-ground Ethiopian & Brazilian Arabica</strong> rests in chilled Alpine water for a full day—unlocking silky chocolate aroma without scorching acidity.
          </p>

          <div className="mt-12 grid grid-cols-2 gap-8 sm:gap-16">
            <div className="border-t border-[rgba(200,155,84,0.28)] pt-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[#FAF3E8]/55">Steeps slowly for</p>
              <p className="font-editorial text-4xl sm:text-6xl font-semibold text-[#C89B54] my-2">24 hours</p>
              <p className="text-xs sm:text-sm text-[#FAF3E8]/68 max-w-[16rem]">
                Zero bitter tannins, maximum velvet crema depth
              </p>
            </div>
            <div className="border-t border-[rgba(200,155,84,0.28)] pt-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[#FAF3E8]/55">Dispatched chilled at</p>
              <p className="font-editorial text-4xl sm:text-6xl font-semibold text-[#C89B54] my-2">4°C</p>
              <p className="text-xs sm:text-sm text-[#FAF3E8]/68 max-w-[16rem]">
                Insulated luxury coffret keeping every rosette crisp
              </p>
            </div>
          </div>
        </div>
      </section>
    `;
  };
})();
