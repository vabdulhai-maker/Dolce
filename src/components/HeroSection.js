window.Dolce = window.Dolce || {};

(function () {
  const { useEffect, useRef } = React;
  const html = htm.bind(React.createElement);

  /**
   * Flagship Hero Section modeled after Webild's HeroProductTurn:
   * - Real 3D Tiramisu model (from tiramisu-pbr.obj via TiramisuStage at z-[2]) positioned BEHIND
   *   the giant DOLCE typography & WebGL GPU GrainTitle particle effect (z-[3]).
   * - Scroll-fading CTA & INR pricing note at bottom.
   */
  window.Dolce.HeroSection = function HeroSection({ onScrollToNext, onNavigate, introReady = true }) {
    const heroRef = useRef(null);
    const wordmarkStageRef = useRef(null);
    const wordmarkScrollRef = useRef(null);
    const wordmarkTextRef = useRef(null);

    useEffect(() => {
      if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
      const ctx = gsap.context(() => {
        gsap.to(wordmarkScrollRef.current, {
          yPercent: 20,
          scale: 1.06,
          opacity: 0.1,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: '70% top',
            scrub: true,
          },
        });

        gsap.to('.hero-bottom-meta', {
          opacity: 0,
          y: -14,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: '28% top',
            scrub: true,
          },
        });
      }, heroRef);
      return () => ctx.revert();
    }, []);

    const { CocoaParticlesCanvas, DolceTextParticles } = window.Dolce;

    return html`
      <section
        id="hero"
        ref=${heroRef}
        aria-label="DOLCE Artisanal Tiramisu"
        className="relative min-h-screen h-svh w-full overflow-hidden flex flex-col justify-between px-6 sm:px-10 lg:px-16 pt-28 pb-9"
        style=${{
          background: 'radial-gradient(ellipse 80% 65% at 50% 48%, #261812 0%, #180F0B 52%, #140D0A 100%)',
        }}
      >
        <!-- Back Cocoa Dust Particle Layer (z-[1]) -->
        <${CocoaParticlesCanvas}
          layer="back"
          count=${90}
          className="absolute inset-0 w-full h-full z-[1]"
        />

        <!-- Warm Golden-Hour Studio Spotlight Behind 3D Cake (z-[1]) -->
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] sm:w-[760px] sm:h-[760px] rounded-full z-[1]"
          style=${{
            background:
              'radial-gradient(circle, rgba(200, 155, 84, 0.28) 0%, rgba(139, 90, 43, 0.13) 40%, rgba(20, 13, 10, 0) 72%)',
            filter: 'blur(20px)',
          }}
        />

        <!-- 3D Tiramisu Model Anchor Slot (Rendered on TiramisuStage at z-[2], behind DOLCE text, 35% smaller) -->
        <div
          aria-hidden="true"
          data-tiramisu='{"rx":22,"ry":-36,"rz":0,"scale":0.62,"fy":0.02,"light":0.95,"flavor":"classic"}'
          className="pointer-events-none absolute inset-x-10 top-[7rem] bottom-[10.5rem] lg:inset-x-[25%] lg:top-[5.5rem] lg:bottom-[9.5rem]"
        />

        <!-- Giant DOLCE Typography + WebGL GPU Particle Title IN FRONT OF 3D Cake (z-[3]) -->
        <div
          ref=${wordmarkStageRef}
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 flex items-center justify-center z-[3] overflow-hidden"
        >
          <div ref=${wordmarkScrollRef} className="will-change-transform text-center">
            <h1
              ref=${wordmarkTextRef}
              className="font-editorial font-bold uppercase block leading-none tracking-[0.14em] sm:tracking-[0.18em] text-transparent bg-clip-text"
              style=${{
                fontSize: 'clamp(5.4rem, 21vw, 21rem)',
                backgroundImage:
                  'linear-gradient(180deg, rgba(186, 134, 68, 0.92) 0%, rgba(112, 68, 34, 0.95) 52%, rgba(44, 23, 13, 0.96) 100%)',
                WebkitTextStroke: '1.2px rgba(200, 155, 84, 0.45)',
                filter: 'drop-shadow(0 14px 36px rgba(6, 3, 2, 0.85))',
              }}
            >
              DOLCE
            </h1>
          </div>
          <${DolceTextParticles}
            containerRef=${wordmarkStageRef}
            titleRef=${wordmarkTextRef}
            ready=${introReady}
          />
        </div>

        <!-- Top Micro-Copy Row (z-[4]) -->
        <div className="relative z-[4] flex items-center justify-between">
          <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full border border-[rgba(200,155,84,0.25)] bg-[rgba(20,13,10,0.52)] backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C89B54]" />
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#FAF3E8]/85 font-medium">
              Artisanal Italian Patisserie • Milano
            </span>
          </div>
          <span className="hidden sm:inline-block text-[11px] uppercase tracking-[0.26em] text-[#C89B54]/90 font-medium">
            Crafted Fresh • From ₹495
          </span>
        </div>

        <div className="flex-1" />

        <!-- Bottom CTA, INR Micro-Copy & Scroll Indicator (z-[4]) -->
        <div className="hero-bottom-meta relative z-[4] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-sm">
            <p className="text-sm text-[#FAF3E8]/80 font-light leading-relaxed">
              Venetian mascarpone, 24-hour cold-brewed Arabica espresso & 68% Valrhona dark cocoa.
            </p>
          </div>

          <div className="flex flex-col items-start sm:items-center gap-2">
            <button
              type="button"
              onClick=${() => (onNavigate ? onNavigate('#order') : onScrollToNext())}
              className="bg-brushed-gold text-[#140D0A] text-xs font-semibold uppercase tracking-[0.2em] px-8 py-3.5 rounded-full shadow-[0_12px_32px_rgba(200,155,84,0.36)] hover:scale-[1.03] transition-transform"
            >
              Order Menu • ₹495
            </button>
            <span className="text-[11px] text-[#FAF3E8]/68 font-medium">
              Box of 4 at ₹1,795 • Chilled 4°C Delivery
            </span>
          </div>

          <button
            type="button"
            onClick=${onScrollToNext}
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
