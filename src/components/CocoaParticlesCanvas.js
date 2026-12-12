window.Dolce = window.Dolce || {};

(function () {
  const { useEffect, useRef } = React;
  const html = htm.bind(React.createElement);

  /**
   * WebGL Three.js floating cocoa-powder dust motes & warm champagne-gold embers.
   * Renders in two depth modes: 'back' (behind dessert) or 'front' (in front of dessert).
   */
  window.Dolce.CocoaParticlesCanvas = function CocoaParticlesCanvas({
    layer = 'back',
    count = 90,
    accentHex = '#C89B54',
    className = '',
  }) {
    const mountRef = useRef(null);
    const accentRef = useRef(accentHex);
    accentRef.current = accentHex;

    useEffect(() => {
      const container = mountRef.current;
      if (!container || typeof THREE === 'undefined') return;

      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.z = 12;

      const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      // Soft circular particle texture
      const spriteCanvas = document.createElement('canvas');
      spriteCanvas.width = 64;
      spriteCanvas.height = 64;
      const ctx = spriteCanvas.getContext('2d');
      const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, 'rgba(255, 245, 225, 1)');
      grad.addColorStop(0.35, 'rgba(218, 174, 106, 0.72)');
      grad.addColorStop(0.7, 'rgba(139, 90, 43, 0.18)');
      grad.addColorStop(1, 'rgba(20, 13, 10, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 64);

      const texture = new THREE.CanvasTexture(spriteCanvas);

      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const speeds = new Float32Array(count);
      const phases = new Float32Array(count);

      const palette = [
        new THREE.Color('#C89B54'),
        new THREE.Color('#8B5A2B'),
        new THREE.Color('#F3DFB8'),
        new THREE.Color('#5E371E'),
      ];

      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 20;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
        positions[i * 3 + 2] = layer === 'front' ? Math.random() * 4 + 1 : -Math.random() * 6;

        const c = palette[i % palette.length];
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;

        speeds[i] = 0.002 + Math.random() * 0.005;
        phases[i] = Math.random() * Math.PI * 2;
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const material = new THREE.PointsMaterial({
        size: layer === 'front' ? 0.24 : 0.16,
        map: texture,
        vertexColors: true,
        transparent: true,
        opacity: layer === 'front' ? 0.55 : 0.42,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });

      const points = new THREE.Points(geometry, material);
      scene.add(points);

      let mouseX = 0;
      let mouseY = 0;
      const onPointerMove = (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });

      const onResize = () => {
        if (!container) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', onResize);

      let rafId = 0;
      let clock = 0;
      const animate = () => {
        rafId = requestAnimationFrame(animate);
        clock += 0.012;

        const posAttr = geometry.getAttribute('position');
        for (let i = 0; i < count; i++) {
          let y = posAttr.getY(i) + speeds[i];
          let x = posAttr.getX(i) + Math.sin(clock + phases[i]) * 0.0028;
          if (y > 7.5) y = -7.5;
          posAttr.setXY(i, x, y);
        }
        posAttr.needsUpdate = true;

        const parallaxStrength = layer === 'front' ? 0.65 : 0.28;
        camera.position.x += (mouseX * parallaxStrength - camera.position.x) * 0.04;
        camera.position.y += (-mouseY * parallaxStrength - camera.position.y) * 0.04;
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        geometry.dispose();
        material.dispose();
        texture.dispose();
        renderer.dispose();
      };
    }, [layer, count]);

    return html`<div
      ref=${mountRef}
      aria-hidden="true"
      className=${`pointer-events-none select-none ${className}`}
    />`;
  };
})();
