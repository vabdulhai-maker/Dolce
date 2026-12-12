window.Dolce = window.Dolce || {};

(function () {
  const { useEffect, useRef, useState } = React;
  const html = htm.bind(React.createElement);

  window.Dolce.HeroSection = function HeroSection({ onScrollToAnatomy, onNavigate, introReady = true }) {
    const heroRef = useRef(null);
    const tiltCardRef = useRef(null);
    const sheenRef = useRef(null);
    const wordmarkStageRef = useRef(null);
    const wordmarkScrollRef = useRef(null);
    const wordmarkMouseRef = useRef(null);
    const wordmarkTextRef = useRef(null);
    const [isTouch, setIsTouch] = useState(false);

    useEffect(() => {
      const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
      setIsTouch(coarse);

      if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        const ctx = gsap.context(() => {
          // Scroll-linked 3D depth parallax on giant DOLCE typography & hero dessert
          gsap.to(wordmarkScrollRef.current, {
            yPercent: 18,
            scale: 1.08,
            opacity: 0.14,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });

          gsap.to('.hero-cake-scroll-wrap', {
            yPercent: -12,
            scale: 0.92,
            rotateZ: -4,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });

          gsap.to('.hero-bottom-meta', {
            opacity: 0,
            y: -16,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: '25% top',
              scrub: true,
            },
          });
        }, heroRef);
        return () => ctx.revert();
      }
    }, []);

    useEffect(() => {
      if (isTouch) return;
      const hero = heroRef.current;
      const tiltEl = tiltCardRef.current;
      const sheenEl = sheenRef.current;
      const wordEl = wordmarkMouseRef.current;
      if (!hero || !tiltEl) return;

      let targetRX = 0;
      let targetRY = 0;
      let currentRX = 0;
      let currentRY = 0;
      let targetWX = 0;
      let targetWY = 0;
      let currentWX = 0;
      let currentWY = 0;
      let rafId = 0;

      const onMove = (e) => {
        const rect = hero.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        targetRY = nx * 16;
        targetRX = -ny * 12;
        targetWX = -nx * 22;
        targetWY = -ny * 14;

        if (sheenEl) {
          const sx = 50 + nx * 36;
          const sy = 50 + ny * 36;
          sheenEl.style.background = `radial-gradient(circle at ${sx}% ${sy}%, rgba(255, 240, 210, 0.30) 0%, rgba(200, 155, 84, 0.09) 34%, transparent 64%)`;
        }
      };

      const onLeave = () => {
        targetRX = 0;
        targetRY = 0;
        targetWX = 0;
        targetWY = 0;
      };

      const tick = () => {
        currentRX += (targetRX - currentRX) * 0.08;
        currentRY += (targetRY - currentRY) * 0.08;
        currentWX += (targetWX - currentWX) * 0.06;
        currentWY += (targetWY - currentWY) * 0.06;

        tiltEl.style.transform = `perspective(1200px) rotateX(${currentRX.toFixed(2)}deg) rotateY(${currentRY.toFixed(2)}deg) translateZ(0)`;
        if (wordEl) {
          wordEl.style.transform = `translate3d(${currentWX.toFixed(1)}px, ${currentWY.toFixed(1)}px, 0)`;
        }
        rafId = requestAnimationFrame(tick);
      };

      hero.addEventListener('pointermove', onMove, { passive: true });
      hero.addEventListener('pointerleave', onLeave);
      rafId = requestAnimationFrame(tick);

      return () => {
        cancelAnimationFrame(rafId);
        hero.removeEventListener('pointermove', onMove);
        hero.removeEventListener('pointerleave', onLeave);
      };
    }, [isTouch]);

    const { CocoaParticlesCanvas, DolceTextParticles } = window.Dolce;

    return html`
      <section
        id="hero"
        ref=${heroRef}
        className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between px-6 sm:px-10 lg:px-16 pt-28 pb-9"
        style=${{
          background: 'radial-gradient(ellipse 80% 65% at 50% 48%, #261812 0%, #180F0B 52%, #140D0A 100%)',
        }}
      >
        <!-- Back Cocoa Dust Particle Layer (z-index: 1) -->
        <${CocoaParticlesCanvas}
          layer="back"
          count=${95}
          className="absolute inset-0 w-full h-full z-[1]"
        />

        <!-- Warm Golden-Hour Studio Spotlight Behind Centerpiece -->
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] sm:w-[760px] sm:h-[760px] rounded-full z-[1]"
          style=${{
            background:
              'radial-gradient(circle, rgba(200, 155, 84, 0.25) 0%, rgba(139, 90, 43, 0.12) 38%, rgba(20, 13, 10, 0) 70%)',
            filter: 'blur(18px)',
          }}
        />

        <!-- Giant Edge-to-Edge Editorial Typography + WebGL GPU Particle Title (z-index: 1) -->
        <div
          ref=${wordmarkStageRef}
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 flex items-center justify-center z-[1] overflow-hidden"
        >
          <div ref=${wordmarkScrollRef} className="will-change-transform text-center">
            <div ref=${wordmarkMouseRef} className="relative will-change-transform">
              <h1
                ref=${wordmarkTextRef}
                className="font-editorial font-bold uppercase block leading-none tracking-[0.14em] sm:tracking-[0.18em] text-transparent bg-clip-text"
                style=${{
                  fontSize: 'clamp(5.6rem, 21vw, 22rem)',
                  backgroundImage: 'linear-gradient(180deg, #FAF3E8 26%, #C89B54 96%)',
                  filter: 'drop-shadow(0 24px 70px rgba(0, 0, 0, 0.55))',
                }}
              >
                DOLCE
              </h1>
            </div>
          </div>
          <${DolceTextParticles}
            containerRef=${wordmarkStageRef}
            titleRef=${wordmarkTextRef}
            ready=${introReady}
          />
        </div>

        <!-- Top Micro-Copy Row -->
        <div className="relative z-10 flex items-center justify-between">
          <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full border border-[rgba(200,155,84,0.25)] bg-[rgba(20,13,10,0.48)] backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C89B54]" />
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#FAF3E8]/85 font-medium">
              Artisanal Italian Patisserie • Est. Milano
            </span>
          </div>
          <span className="hidden sm:inline-block text-[11px] uppercase tracking-[0.26em] text-[#C89B54]/85 font-medium">
            Fresh Daily • ₹495 Onwards
          </span>
        </div>

        <!-- 3D Floating Transparent Tiramisu Centerpiece (z-index: 2) -->
        <div className="relative z-[2] flex-1 flex flex-col items-center justify-center my-2 sm:my-0">
          <div className="hero-cake-scroll-wrap relative flex flex-col items-center justify-center">
            <div ref=${tiltCardRef} className="relative will-change-transform">
              <div className="animate-dolce-float relative">
                <img
                  src="assets/tiramisu-classico.png"
                  alt="DOLCE Classico Espresso Artisanal Tiramisu Slice"
                  className="tiramisu-cutout-shadow relative z-[2] w-[270px] sm:w-[375px] md:w-[435px] lg:w-[485px] h-auto select-none pointer-events-none object-contain"
                  draggable="false"
                />
                <!-- Silhouette-masked warm specular sheen -->
                <div
                  ref=${sheenRef}
                  aria-hidden="true"
                  className="absolute inset-0 z-[3] pointer-events-none mix-blend-screen opacity-75 transition-opacity duration-300"
                  style=${{
                    WebkitMaskImage: 'url(assets/tiramisu-classico.png)',
                    maskImage: 'url(assets/tiramisu-classico.png)',
                    WebkitMaskSize: 'contain',
                    maskSize: 'contain',
                    WebkitMaskRepeat: 'no-repeat',
                    maskRepeat: 'no-repeat',
                    WebkitMaskPosition: 'center',
                    maskPosition: 'center',
                  }}
                />
              </div>
            </div>

            <!-- Elliptical Ground Shadow Synced to Float -->
            <div
              aria-hidden="true"
              className="animate-dolce-shadow relative left-1/2 mt-2 sm:mt-3 w-[200px] sm:w-[300px] h-6 sm:h-8 rounded-full pointer-events-none"
              style=${{
                background:
                  'radial-gradient(ellipse at center, rgba(6, 3, 2, 0.88) 0%, rgba(14, 8, 5, 0.45) 45%, rgba(20, 13, 10, 0) 75%)',
                filter: 'blur(8px)',
              }}
            />
          </div>
        </div>

        <!-- Foreground Cocoa-Dust Particle Layer (z-index: 3) -->
        <${CocoaParticlesCanvas}
          layer="front"
          count=${36}
          className="absolute inset-0 w-full h-full z-[3]"
        />

        <!-- Bottom Micro-Copy, INR Quick CTA & Scroll Indicator -->
        <div className="hero-bottom-meta relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-md">
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#FAF3E8]/82 font-light">
              “Silky Venetian mascarpone, 24-hour cold-brewed espresso, and hand-dusted dark cocoa. Crafted fresh every morning.”
            </p>
          </div>

          <div className="flex flex-col items-start sm:items-center gap-1.5">
            <button
              type="button"
              onClick=${() => (onNavigate ? onNavigate('#order') : onScrollToAnatomy())}
              className="bg-brushed-gold text-[#140D0A] text-xs font-semibold uppercase tracking-[0.2em] px-7 py-3 rounded-full shadow-[0_10px_28px_rgba(200,155,84,0.34)] hover:scale-[1.03] transition-transform"
            >
              Order Menu • From ₹495
            </button>
            <span className="text-[11px] text-[#FAF3E8]/60 font-medium">
              Chilled 4°C Coffret Delivery • Easy Returns
            </span>
          </div>

          <button
            type="button"
            onClick=${onScrollToAnatomy}
            className="group self-start sm:self-end flex items-center gap-4 text-left focus:outline-none"
          >
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#C89B54] group-hover:text-[#FAF3E8] transition-colors">
              Scroll to Taste
            </span>
            <span className="relative w-[1px] h-10 bg-[rgba(200,155,84,0.22)] overflow-hidden block">
              <span className="animate-scroll-hairline absolute inset-0 w-full bg-[#C89B54]" />
            </span>
          </button>
        </div>
      </section>
    `;
  };
})();
