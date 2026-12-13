window.Dolce = window.Dolce || {};

(function () {
  const { useEffect, useRef } = React;
  const html = htm.bind(React.createElement);

  const DEG2RAD = Math.PI / 180;
  const FOV = 22;
  const CAM_Z = 22;

  const EDITION_PALETTES = {
    classic: {
      biscuit: '#A96E38',
      sponge: '#3E1C0E',
      cream: '#F8EFE0',
      dust: '#2E160A',
      rosette: '#804D30',
      rosetteDust: '#381B0D',
    },
    oreo: {
      biscuit: '#1E1A1C',
      sponge: '#171316',
      cream: '#FAF7F2',
      dust: '#181416',
      rosette: '#DCD5CD',
      rosetteDust: '#1B1719',
    },
    biscoff: {
      biscuit: '#BA6927',
      sponge: '#753B15',
      cream: '#F4DFC1',
      dust: '#A4531B',
      rosette: '#C47734',
      rosetteDust: '#7D3B11',
    },
    pistachio: {
      biscuit: '#8E7B42',
      sponge: '#4E652E',
      cream: '#E6F1D2',
      dust: '#668E34',
      rosette: '#8EB556',
      rosetteDust: '#476A1F',
    },
  };

  function createWarmStudioEnv(renderer) {
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color('#1A0F0A');

    const topPanel = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 18),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.05, 1.55), side: THREE.DoubleSide })
    );
    topPanel.position.set(0, 10, 2);
    topPanel.rotation.x = Math.PI / 2;
    envScene.add(topPanel);

    const warmRight = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 12),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.55, 0.85), side: THREE.DoubleSide })
    );
    warmRight.position.set(10, 2, 4);
    warmRight.lookAt(0, 0, 0);
    envScene.add(warmRight);

    const softLeft = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 12),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(1.4, 1.15, 0.9), side: THREE.DoubleSide })
    );
    softLeft.position.set(-10, 3, -2);
    softLeft.lookAt(0, 0, 0);
    envScene.add(softLeft);

    const rt = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    return rt.texture;
  }

  function applyCakeBodyShader(material, uniforms) {
    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms);

      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
           varying vec3 vCakePos;
           varying vec3 vCakeNorm;`
        )
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
           vCakePos = position;
           vCakeNorm = normalize(normal);`
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
           varying vec3 vCakePos;
           varying vec3 vCakeNorm;
           uniform vec3 uBiscuit;
           uniform vec3 uSponge;
           uniform vec3 uCream;
           uniform vec3 uDust;

           float hash31(vec3 p) {
             p = fract(p * 0.1031);
             p += dot(p, p.yzx + 33.33);
             return fract((p.x + p.y) * p.z);
           }

           float noise3(vec3 x) {
             vec3 i = floor(x);
             vec3 f = fract(x);
             f = f * f * (3.0 - 2.0 * f);
             return mix(
               mix(mix(hash31(i + vec3(0,0,0)), hash31(i + vec3(1,0,0)), f.x),
                   mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
                   mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y),
               f.z
             );
           }

           float fbm3(vec3 p) {
             float v = 0.0;
             float a = 0.5;
             for (int i = 0; i < 4; i++) {
               v += a * noise3(p);
               p *= 2.05;
               a *= 0.5;
             }
             return v;
           }`
        )
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
           float h = clamp((vCakePos.y + 1.058) / 1.833, 0.0, 1.0);
           float coarse = fbm3(vCakePos * 3.8);
           float fine = fbm3(vCakePos * 16.5);
           float micro = noise3(vCakePos * 46.0);

           float biscuitTop = 0.165 + (coarse - 0.5) * 0.045;
           float spongeTop = 0.445 + (coarse - 0.5) * 0.11;
           float ribbonTop = 0.575 + (fbm3(vCakePos * 6.0 + 4.2) - 0.5) * 0.07;

           vec3 biscuitCol = mix(uBiscuit * 0.72, uBiscuit * 1.18, fine);
           biscuitCol = mix(biscuitCol, uBiscuit * 0.52, smoothstep(0.62, 0.9, micro) * 0.55);

           float pores = smoothstep(0.32, 0.72, fine);
           vec3 spongeCol = mix(uSponge * 0.65, uSponge * 1.38, pores);
           spongeCol = mix(spongeCol, uCream * 0.75, smoothstep(0.68, 0.92, coarse) * 0.42);

           vec3 lowerCream = mix(uCream * 0.92, uSponge * 1.05, smoothstep(0.55, 0.82, coarse) * 0.35);
           vec3 creamCol = mix(uCream * 0.90, uCream * 1.04, fine);

           vec3 layerCol = biscuitCol;
           layerCol = mix(layerCol, spongeCol, smoothstep(biscuitTop - 0.018, biscuitTop + 0.018, h));
           layerCol = mix(layerCol, lowerCream, smoothstep(spongeTop - 0.025, spongeTop + 0.025, h));
           layerCol = mix(layerCol, creamCol, smoothstep(ribbonTop - 0.02, ribbonTop + 0.02, h));

           float topFace = smoothstep(0.50, 0.84, vCakeNorm.y);
           float trickleWave = sin(vCakePos.x * 18.0 + coarse * 6.0) * sin(vCakePos.z * 18.0 + fine * 5.0);
           float sideDrip = smoothstep(0.84, 0.98, h + trickleWave * 0.045) * smoothstep(0.42, 0.78, fine);
           float dustMask = clamp(topFace * (0.68 + 0.32 * fine) + sideDrip * 0.85, 0.0, 1.0);
           vec3 dustCol = mix(uDust * 0.75, uDust * 1.25, micro);

           diffuseColor.rgb = mix(layerCol, dustCol, dustMask);`
        )
        .replace(
          '#include <roughnessmap_fragment>',
          `#include <roughnessmap_fragment>
           float hR = clamp((vCakePos.y + 1.058) / 1.833, 0.0, 1.0);
           float topR = smoothstep(0.50, 0.84, vCakeNorm.y);
           float layerRough = mix(0.86, 0.56, smoothstep(0.15, 0.22, hR));
           layerRough = mix(layerRough, 0.36, smoothstep(0.45, 0.62, hR));
           roughnessFactor = clamp(mix(layerRough, 0.95, topR * 0.9), 0.28, 0.98);`
        );
    };
  }

  function applyRosetteShader(material, uniforms) {
    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms);

      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
           varying vec3 vRosPos;
           varying vec3 vRosNorm;`
        )
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
           vRosPos = position;
           vRosNorm = normalize(normal);`
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
           varying vec3 vRosPos;
           varying vec3 vRosNorm;
           uniform vec3 uRosette;
           uniform vec3 uRosetteDust;

           float rHash(vec3 p) {
             p = fract(p * 0.1031);
             p += dot(p, p.yzx + 33.33);
             return fract((p.x + p.y) * p.z);
           }
           float rNoise(vec3 x) {
             vec3 i = floor(x), f = fract(x);
             f = f * f * (3.0 - 2.0 * f);
             return mix(
               mix(mix(rHash(i), rHash(i+vec3(1,0,0)), f.x), mix(rHash(i+vec3(0,1,0)), rHash(i+vec3(1,1,0)), f.x), f.y),
               mix(mix(rHash(i+vec3(0,0,1)), rHash(i+vec3(1,0,1)), f.x), mix(rHash(i+vec3(0,1,1)), rHash(i+vec3(1,1,1)), f.x), f.y),
               f.z
             );
           }`
        )
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
           float grain = rNoise(vRosPos * 38.0);
           float ridge = smoothstep(0.35, 0.85, vRosNorm.y);
           vec3 creamTone = mix(uRosette * 0.84, uRosette * 1.15, ridge);
           float cocoaSpeck = smoothstep(0.46, 0.82, grain) * smoothstep(0.15, 0.75, vRosNorm.y);
           diffuseColor.rgb = mix(creamTone, uRosetteDust, cocoaSpeck * 0.68);`
        );
    };
  }

  function makePaletteState(id) {
    const p = EDITION_PALETTES[id] || EDITION_PALETTES.classic;
    return {
      uBiscuit: new THREE.Color(p.biscuit),
      uSponge: new THREE.Color(p.sponge),
      uCream: new THREE.Color(p.cream),
      uDust: new THREE.Color(p.dust),
      uRosette: new THREE.Color(p.rosette),
      uRosetteDust: new THREE.Color(p.rosetteDust),
    };
  }

  window.Dolce.TiramisuStage = function TiramisuStage({ selectedFlavorId = 'classic', onReady }) {
    const stageRef = useRef(null);
    const activeFlavorRef = useRef(selectedFlavorId);
    activeFlavorRef.current = selectedFlavorId;
    const onReadyRef = useRef(onReady);
    onReadyRef.current = onReady;

    useEffect(() => {
      const container = stageRef.current;
      if (!container || typeof THREE === 'undefined') return;

      const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        });
      } catch (e) {
        if (onReadyRef.current) onReadyRef.current();
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 880 ? 1.5 : 1.85);
      const canvas = renderer.domElement;
      canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
      container.innerHTML = '';
      container.appendChild(canvas);

      renderer.outputEncoding = THREE.sRGBEncoding;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;

      const scene = new THREE.Scene();
      scene.environment = createWarmStudioEnv(renderer);

      const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 150);
      camera.position.set(0, 0, CAM_Z);

      const keyLight = new THREE.DirectionalLight('#FFEAD0', 1.65);
      keyLight.position.set(5.5, 8.5, 7.5);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight('#D99B4E', 1.25);
      rimLight.position.set(-7.5, 4.0, -5.0);
      scene.add(rimLight);

      const bounceLight = new THREE.HemisphereLight('#FFF2DE', '#26140C', 0.55);
      scene.add(bounceLight);

      const p0 = EDITION_PALETTES.classic;
      const uniforms = {
        uBiscuit: { value: new THREE.Color(p0.biscuit) },
        uSponge: { value: new THREE.Color(p0.sponge) },
        uCream: { value: new THREE.Color(p0.cream) },
        uDust: { value: new THREE.Color(p0.dust) },
        uRosette: { value: new THREE.Color(p0.rosette) },
        uRosetteDust: { value: new THREE.Color(p0.rosetteDust) },
      };

      const scrollState = makePaletteState('classic');
      const cardState = makePaletteState(activeFlavorRef.current);

      const bodyMat = new THREE.MeshStandardMaterial({
        color: '#ffffff',
        roughness: 0.62,
        metalness: 0.04,
      });
      applyCakeBodyShader(bodyMat, uniforms);

      const rosetteMat = new THREE.MeshStandardMaterial({
        color: '#ffffff',
        roughness: 0.48,
        metalness: 0.05,
      });
      applyRosetteShader(rosetteMat, uniforms);

      const shadowUniforms = {
        uOpacity: { value: 0.52 },
      };
      const shadowPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(4.4, 4.4),
        new THREE.ShaderMaterial({
          uniforms: shadowUniforms,
          transparent: true,
          depthWrite: false,
          vertexShader: `
            varying vec2 vUv;
            void main() {
              vUv = uv * 2.0 - 1.0;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `,
          fragmentShader: `
            varying vec2 vUv;
            uniform float uOpacity;
            void main() {
              float d = length(vUv);
              float alpha = exp(-d * d * 3.8) * smoothstep(1.0, 0.15, d) * uOpacity;
              gl_FragColor = vec4(0.02, 0.01, 0.005, alpha);
            }
          `,
        })
      );
      shadowPlane.rotation.x = -Math.PI / 2;
      scene.add(shadowPlane);

      const root = new THREE.Group();
      scene.add(root);

      let meshSize = new THREE.Vector3(2.46, 2.12, 2.46);
      let loaded = false;
      let destroyed = false;

      let anchors = [];
      let cardAnchors = [];
      const scanAnchors = () => {
        anchors = [...document.querySelectorAll('[data-tiramisu]')].map((el) => ({
          el,
          data: JSON.parse(el.dataset.tiramisu || '{}'),
        }));
        cardAnchors = [...document.querySelectorAll('canvas[data-tiramisu-card]')].flatMap((canvasEl) =>
          canvasEl.nextElementSibling
            ? [{ canvas: canvasEl, box: canvasEl.nextElementSibling, pose: JSON.parse(canvasEl.dataset.tiramisuCard || '{}') }]
            : []
        );
      };

      let viewW = 1;
      let viewH = 1;
      const onResize = () => {
        viewW = container.clientWidth || window.innerWidth;
        viewH = container.clientHeight || window.innerHeight;
        renderer.setPixelRatio(dpr);
        renderer.setSize(viewW, viewH, false);
        camera.aspect = viewW / Math.max(1, viewH);
        camera.updateProjectionMatrix();
      };

      const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
      const onPointerMove = (e) => {
        if (e.pointerType !== 'mouse' || reducedMotion) return;
        ptr.tx = (e.clientX / Math.max(1, viewW)) * 2 - 1;
        ptr.ty = (e.clientY / Math.max(1, viewH)) * 2 - 1;
      };

      const clamp01 = (v) => Math.min(1, Math.max(0, v));
      const lerp = (a, b, t) => a + (b - a) * t;
      const smoothStep5 = (t) => t * t * t * (t * (t * 6 - 15) + 10);

      const defaults = {
        rx: 18,
        ry: -34,
        rz: 0,
        scale: 0.65,
        fx: 0,
        fy: 0,
        opacity: 1,
        light: 0.9,
        flavor: 'classic',
      };

      function sampleAnchorPose({ data }, rect) {
        const cfg = { ...defaults, ...data };
        const aspect = meshSize.x / Math.max(meshSize.y, 0.01);
        const pxSize = Math.min(rect.height, rect.width / aspect) * cfg.scale;
        return {
          x: rect.left + rect.width / 2 - cfg.fx * pxSize,
          y: rect.top + rect.height / 2 + cfg.fy * pxSize,
          pxSize,
          rx: cfg.rx,
          ry: cfg.ry,
          rz: cfg.rz,
          opacity: cfg.opacity,
          light: cfg.light,
          flavor: cfg.flavor,
        };
      }

      function evaluateScrollState() {
        const frames = anchors.flatMap((a) => {
          const r = a.el.getBoundingClientRect();
          if (r.width <= 2 || r.height <= 2) return [];
          const parentRect = (a.el.parentElement || a.el).getBoundingClientRect();
          const at = parentRect.top + parentRect.height / 2 - viewH / 2;
          const pose = sampleAnchorPose(a, r);
          pose.y -= at;
          return [{ at, pose }];
        });

        if (!frames.length) return null;

        const keys = ['x', 'y', 'pxSize', 'rx', 'ry', 'rz', 'opacity', 'light'];
        const slope = (i, k) => (frames[i + 1].pose[k] - frames[i].pose[k]) / Math.max(1, frames[i + 1].at - frames[i].at);
        const tangent = (i, k) => {
          if (k === 'y' || frames.length < 2) return 0;
          if (i === 0) return slope(0, k);
          if (i === frames.length - 1) return slope(i - 1, k);
          const s0 = slope(i - 1, k);
          const s1 = slope(i, k);
          return s0 * s1 > 0 ? (2 * s0 * s1) / (s0 + s1) : 0;
        };

        let i = 0;
        while (i < frames.length - 1 && frames[i + 1].at <= 0) i += 1;
        const curr = frames[i];
        const next = frames[i + 1];

        if (!next || curr.at > 0) {
          const out = { ...curr.pose };
          out.y += curr.at;
          out.ry += tangent(i, 'ry') * Math.max(0, -curr.at);
          if (!next && curr.at < -viewH * 0.25) {
            out.opacity *= clamp01(1 - (-curr.at - viewH * 0.25) / (viewH * 0.45));
          }
          return { pose: out, flavorA: curr.pose.flavor, flavorB: curr.pose.flavor, flavorMix: 0 };
        }

        const span = Math.max(1, next.at - curr.at);
        const t = clamp01(-curr.at / span);
        const h = t * t * (3 - 2 * t);
        const m = smoothStep5(clamp01((t - 0.15) / 0.5));

        const out = {};
        for (const k of keys) {
          const v0 = curr.pose[k];
          const v1 = next.pose[k];
          out[k] =
            lerp(v0, v1, h) +
            span * t * (1 - t) * (tangent(i, k) * (1 - t) - tangent(i + 1, k) * t);
        }
        return {
          pose: out,
          flavorA: curr.pose.flavor || 'classic',
          flavorB: next.pose.flavor || 'classic',
          flavorMix: m,
        };
      }

      const tmpColA = new THREE.Color();
      const tmpColB = new THREE.Color();
      const palettePairs = [
        ['biscuit', 'uBiscuit'],
        ['sponge', 'uSponge'],
        ['cream', 'uCream'],
        ['dust', 'uDust'],
        ['rosette', 'uRosette'],
        ['rosetteDust', 'uRosetteDust'],
      ];

      function lerpStatePalette(targetState, palA, palB, mixAmt, k) {
        for (let i = 0; i < palettePairs.length; i++) {
          const [pKey, uKey] = palettePairs[i];
          tmpColA.set(palA[pKey]);
          tmpColB.set(palB[pKey]);
          tmpColA.lerp(tmpColB, mixAmt);
          targetState[uKey].lerp(tmpColA, k);
        }
      }

      function applyStateToUniforms(srcState) {
        for (let i = 0; i < palettePairs.length; i++) {
          const uKey = palettePairs[i][1];
          uniforms[uKey].value.copy(srcState[uKey]);
        }
      }

      function applyPaletteImmediate(id) {
        const pal = EDITION_PALETTES[id] || EDITION_PALETTES.classic;
        for (let i = 0; i < palettePairs.length; i++) {
          const [pKey, uKey] = palettePairs[i];
          uniforms[uKey].value.set(pal[pKey]);
        }
      }

      let cardSpin = 0;
      let lastFlavorSeen = activeFlavorRef.current;

      function renderCardPreviews(sec, dt) {
        if (activeFlavorRef.current !== lastFlavorSeen) {
          lastFlavorSeen = activeFlavorRef.current;
          cardSpin = 1.0;
        }
        cardSpin = Math.max(0, cardSpin - dt / 1.05);

        const activePal = EDITION_PALETTES[activeFlavorRef.current] || EDITION_PALETTES.classic;
        lerpStatePalette(cardState, activePal, activePal, 0, 1 - Math.exp(-dt * 10));

        const visibleCards = cardAnchors
          .map((c) => ({ ...c, view: c.canvas.getBoundingClientRect() }))
          .filter((c) => c.view.width > 2 && c.view.bottom > 0 && c.view.top < viewH && c.view.right > 2 && c.view.left < viewW - 2);

        if (!visibleCards.length) return;

        shadowPlane.visible = false;

        visibleCards.forEach(({ canvas: cEl, box, pose, view }) => {
          if (pose.flavor) {
            applyPaletteImmediate(pose.flavor);
          } else {
            applyStateToUniforms(cardState);
          }

          const boxRect = box.getBoundingClientRect();
          const fit = Math.min(1, viewW / view.width, viewH / view.height);
          const w = view.width * fit;
          const h = view.height * fit;
          const pw = Math.round(w * dpr);
          const ph = Math.round(h * dpr);
          if (cEl.width !== pw) cEl.width = pw;
          if (cEl.height !== ph) cEl.height = ph;

          const pxSize = Math.min(boxRect.height, boxRect.width / (meshSize.x / meshSize.y)) * (pose.scale || 0.72) * fit;
          const worldPerPx = (2 * CAM_Z * Math.tan((FOV * DEG2RAD) / 2)) / h;

          const cx = (boxRect.left + boxRect.width / 2 - view.left) * fit;
          const cy = (boxRect.top + boxRect.height / 2 - view.top) * fit;

          root.scale.setScalar((pxSize / meshSize.y) * worldPerPx);
          root.position.set(
            (cx - w / 2) * worldPerPx,
            (h / 2 - cy + Math.sin(sec * 1.1) * 3.5) * worldPerPx,
            0
          );

          const spinDeg = pose.flavor ? 0 : 360 * smoothStep5(cardSpin);
          root.rotation.set(
            ((pose.rx || 20) + ptr.y * 5) * DEG2RAD,
            ((pose.ry || -34) + ptr.x * 12 + Math.sin(sec * 0.55) * 4 - spinDeg) * DEG2RAD,
            (pose.rz || 0) * DEG2RAD
          );

          const envInt = pose.light || 0.92;
          bodyMat.envMapIntensity = envInt;
          rosetteMat.envMapIntensity = envInt;
          camera.aspect = w / Math.max(1, h);
          camera.updateProjectionMatrix();
          renderer.setViewport(0, 0, w, h);
          renderer.clear();
          renderer.render(scene, camera);

          const ctx2d = cEl.getContext('2d');
          if (ctx2d) {
            ctx2d.clearRect(0, 0, pw, ph);
            ctx2d.drawImage(renderer.domElement, 0, renderer.domElement.height - ph, pw, ph, 0, 0, pw, ph);
          }
        });

        renderer.setViewport(0, 0, viewW, viewH);
        camera.aspect = viewW / Math.max(1, viewH);
        camera.updateProjectionMatrix();
      }

      let rafId = 0;
      let prevTime = performance.now();
      let intro = reducedMotion ? 1 : 0;

      const animate = (now) => {
        if (destroyed) return;
        rafId = requestAnimationFrame(animate);
        const dt = Math.min(0.05, (now - prevTime) / 1000);
        prevTime = now;

        if (!loaded || document.hidden) return;

        ptr.x = lerp(ptr.x, ptr.tx, 1 - Math.exp(-dt * 4));
        ptr.y = lerp(ptr.y, ptr.ty, 1 - Math.exp(-dt * 4));

        const sec = now / 1000;
        renderCardPreviews(sec, dt);

        const state = evaluateScrollState();
        if (!state) return;

        intro = Math.min(1, intro + dt / 1.35);
        const easeOut = 1 - Math.pow(1 - intro, 4);
        const { pose, flavorA, flavorB, flavorMix } = state;

        const opacity = pose.y + pose.pxSize < 0 ? 0 : clamp01(pose.opacity) * clamp01(intro * 4);
        container.style.opacity = opacity.toFixed(3);
        if (opacity < 0.005) {
          renderer.clear();
          return;
        }

        const palA = EDITION_PALETTES[flavorA] || EDITION_PALETTES.classic;
        const palB = EDITION_PALETTES[flavorB] || EDITION_PALETTES.classic;
        lerpStatePalette(scrollState, palA, palB, flavorMix, 1 - Math.exp(-dt * 9));
        applyStateToUniforms(scrollState);

        const worldPerPx = (2 * CAM_Z * Math.tan((FOV * DEG2RAD) / 2)) / Math.max(1, viewH);
        const swayFactor = reducedMotion ? 0 : 1 / Math.max(1, pose.pxSize / Math.max(1, viewH));
        const arriveScale = lerp(0.55, 1, easeOut);

        const floatY = reducedMotion ? 0 : Math.sin(sec * 1.15) * 5 * swayFactor;

        root.scale.setScalar((pose.pxSize / meshSize.y) * worldPerPx * arriveScale);
        root.position.set(
          (pose.x - viewW / 2) * worldPerPx,
          (viewH / 2 - pose.y + floatY + (1 - easeOut) * pose.pxSize * 0.1) * worldPerPx,
          0
        );

        root.rotation.set(
          (pose.rx + ptr.y * 5 * swayFactor + (1 - easeOut) * 24 + Math.cos(sec * 0.6) * 1.4 * swayFactor) * DEG2RAD,
          (pose.ry + ptr.x * 10 * swayFactor - (1 - easeOut) * 190 + Math.sin(sec * 0.45) * 2.8 * swayFactor) * DEG2RAD,
          pose.rz * DEG2RAD
        );

        const heroFade = clamp01(1 - window.scrollY / Math.max(1, viewH * 0.55));
        shadowPlane.visible = heroFade > 0.02;
        if (shadowPlane.visible) {
          shadowPlane.position.set(
            root.position.x,
            root.position.y - (meshSize.y * root.scale.y) * 0.62,
            root.position.z
          );
          const shScale = root.scale.x * (1.0 - (floatY / 28) * 0.08);
          shadowPlane.scale.set(shScale, shScale, shScale);
          shadowUniforms.uOpacity.value = 0.52 * easeOut * heroFade;
        }

        const mainEnvInt = (pose.light || 0.9) * clamp01(intro * 2);
        bodyMat.envMapIntensity = mainEnvInt;
        rosetteMat.envMapIntensity = mainEnvInt;
        renderer.render(scene, camera);
      };

      const ro = new ResizeObserver(() => {
        onResize();
        scanAnchors();
      });
      ro.observe(container);

      const mo = new MutationObserver(scanAnchors);
      mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-tiramisu', 'data-tiramisu-card'] });

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      onResize();
      scanAnchors();

      fetch('assets/tiramisu-mesh.bin')
        .then((res) => {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.arrayBuffer();
        })
        .then((buf) => {
          if (destroyed) return;
          const dv = new DataView(buf);
          const magic = dv.getUint32(0, true);
          if (magic !== 0x444f4c43) throw new Error('Invalid mesh binary');

          const vCount = dv.getUint32(4, true);
          const bodyIdxCount = dv.getUint32(8, true);
          const rosetteIdxCount = dv.getUint32(12, true);

          let offset = 24;
          const posArr = new Float32Array(buf, offset, vCount * 3);
          offset += vCount * 3 * 4;
          const normArr = new Float32Array(buf, offset, vCount * 3);
          offset += vCount * 3 * 4;
          const uvArr = new Float32Array(buf, offset, vCount * 2);
          offset += vCount * 2 * 4;
          const bodyIdx = new Uint32Array(buf, offset, bodyIdxCount);
          offset += bodyIdxCount * 4;
          const rosetteIdx = new Uint32Array(buf, offset, rosetteIdxCount);

          const bodyGeo = new THREE.BufferGeometry();
          bodyGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
          bodyGeo.setAttribute('normal', new THREE.BufferAttribute(normArr, 3));
          bodyGeo.setAttribute('uv', new THREE.BufferAttribute(uvArr, 2));
          bodyGeo.setIndex(new THREE.BufferAttribute(bodyIdx, 1));

          const rosetteGeo = new THREE.BufferGeometry();
          rosetteGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
          rosetteGeo.setAttribute('normal', new THREE.BufferAttribute(normArr, 3));
          rosetteGeo.setAttribute('uv', new THREE.BufferAttribute(uvArr, 2));
          rosetteGeo.setIndex(new THREE.BufferAttribute(rosetteIdx, 1));

          const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
          const rosetteMesh = new THREE.Mesh(rosetteGeo, rosetteMat);
          root.add(bodyMesh);
          root.add(rosetteMesh);

          const box = new THREE.Box3().setFromObject(root);
          box.getSize(meshSize);

          loaded = true;
          if (onReadyRef.current) onReadyRef.current();
          rafId = requestAnimationFrame(animate);
        })
        .catch((err) => {
          console.warn('TiramisuStage failed to load 3D binary mesh:', err);
          if (onReadyRef.current) onReadyRef.current();
        });

      return () => {
        destroyed = true;
        cancelAnimationFrame(rafId);
        ro.disconnect();
        mo.disconnect();
        window.removeEventListener('pointermove', onPointerMove);
        bodyMat.dispose();
        rosetteMat.dispose();
        if (scene.environment) scene.environment.dispose();
        renderer.dispose();
        canvas.remove();
      };
    }, []);

    return html`<div
      ref=${stageRef}
      aria-hidden="true"
      data-tiramisu-stage="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[2] h-lvh"
    />`;
  };
})();
