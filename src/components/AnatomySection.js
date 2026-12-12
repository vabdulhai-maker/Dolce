window.Dolce = window.Dolce || {};

(function () {
  const { useEffect, useRef, useState } = React;
  const html = htm.bind(React.createElement);

  window.Dolce.AnatomySection = function AnatomySection() {
    const sectionRef = useRef(null);
    const cakeWrapRef = useRef(null);
    const [activeStep, setActiveStep] = useState(0);
    const layers = window.Dolce.ANATOMY_LAYERS;

    useEffect(() => {
      if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
      const section = sectionRef.current;
      if (!section) return;

      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=2400',
            pin: true,
            scrub: 0.85,
            anticipatePin: 1,
            onUpdate: (self) => {
              const p = self.progress;
              const idx = Math.min(layers.length - 1, Math.floor(p * layers.length));
              setActiveStep(idx);
            },
          },
        });

        // Subtle flagship 3D inspection choreography on the pinned tiramisu slice
        tl.fromTo(
          cakeWrapRef.current,
          { scale: 0.92, rotateZ: -3, y: 12 },
          { scale: 1.09, rotateZ: 2.5, y: -8, duration: 0.5, ease: 'power1.inOut' }
        ).to(cakeWrapRef.current, {
          scale: 1.02,
          rotateZ: -1.5,
          y: 0,
          duration: 0.5,
          ease: 'power1.inOut',
        });

        // Sequentially reveal each callout pointer + hairline leader
        layers.forEach((layer, index) => {
          const selector = `.anatomy-callout-${layer.id}`;
          tl.fromTo(
            selector,
            { opacity: 0, y: 18, scale: 0.96 },
            { opacity: 1, y: 0, scale: 1, duration: 0.22, ease: 'power2.out' },
            index * 0.17
          );
        });
      }, sectionRef);

      return () => ctx.revert();
    }, [layers]);

    return html`
      <section
        id="anatomy"
        ref=${sectionRef}
        className="relative min-h-screen w-full overflow-hidden py-16 sm:py-20 px-6 sm:px-10 lg:px-16 flex flex-col justify-between"
        style=${{
          background: 'linear-gradient(180deg, #140D0A 0%, #1E1410 50%, #140D0A 100%)',
        }}
      >
        <!-- Ambient Golden Radial Glow -->
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] rounded-full"
          style=${{
            background:
              'radial-gradient(circle, rgba(200, 155, 84, 0.16) 0%, rgba(139, 90, 43, 0.05) 45%, transparent 72%)',
          }}
        />

        <!-- Section Header -->
        <div className="relative z-10 max-w-6xl mx-auto w-full flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C89B54] mb-2">
              02 • Culinary Architecture
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#FAF3E8] tracking-tight">
              The Anatomy of <span className="italic text-[#C89B54]">DOLCE</span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            ${layers.map(
              (l, idx) => html`
                <div
                  key=${l.id}
                  className=${`h-1 rounded-full transition-all duration-300 ${
                    idx <= activeStep ? 'w-7 bg-[#C89B54]' : 'w-3 bg-[#FAF3E8]/20'
                  }`}
                />
              `
            )}
            <span className="ml-2 text-xs tracking-[0.2em] uppercase text-[#FAF3E8]/60">
              ${layers[activeStep].index} / 05
            </span>
          </div>
        </div>

        <!-- Pinned Focal Stage -->
        <div className="relative z-10 max-w-6xl mx-auto w-full flex-1 flex items-center justify-center my-6">
          <div className="relative w-full max-w-5xl min-h-[430px] sm:min-h-[520px] flex items-center justify-center">
            <!-- Center Pinned Transparent Tiramisu -->
            <div ref=${cakeWrapRef} className="relative z-[2] will-change-transform">
              <img
                src="assets/tiramisu-classico.png"
                alt="DOLCE Tiramisu Layered Anatomy"
                className="tiramisu-cutout-shadow w-[260px] sm:w-[360px] lg:w-[430px] h-auto select-none pointer-events-none"
                draggable="false"
              />

              <!-- Layer Anchor Dots on the Slice (Desktop) -->
              ${layers.map(
                (layer, idx) => html`
                  <div
                    key=${layer.id}
                    className=${`hidden lg:block anatomy-callout-${layer.id} absolute z-[4] pointer-events-none`}
                    style=${{
                      left: `${layer.anchorX}%`,
                      top: `${layer.anchorY}%`,
                    }}
                  >
                    <span
                      className=${`block w-3 h-3 -ml-1.5 -mt-1.5 rounded-full border border-[#FAF3E8] transition-all duration-300 ${
                        idx === activeStep
                          ? 'bg-[#C89B54] shadow-[0_0_16px_rgba(200,155,84,0.95)] scale-125'
                          : 'bg-[#140D0A] shadow-[0_0_8px_rgba(200,155,84,0.5)]'
                      }`}
                    />
                    <!-- Horizontal Hairline Leader -->
                    <span
                      className=${`absolute top-0 h-[1px] bg-gradient-to-r from-[#C89B54] to-[#C89B54]/20 ${
                        layer.cardSide === 'right' ? 'left-2 w-24 xl:w-32' : 'right-2 w-24 xl:w-32 bg-gradient-to-l'
                      }`}
                    />
                  </div>
                `
              )}
            </div>

            <!-- Desktop Floating Hairline Callout Cards -->
            ${layers.map(
              (layer, idx) => html`
                <div
                  key=${layer.id}
                  className=${`hidden lg:block anatomy-callout-${layer.id} absolute z-[5] w-[260px] xl:w-[290px] ${
                    layer.cardSide === 'right' ? 'right-0 xl:right-2' : 'left-0 xl:left-2'
                  }`}
                  style=${{ top: layer.cardTop }}
                >
                  <div
                    className=${`glass-card-dark rounded-2xl p-4 transition-all duration-300 ${
                      idx === activeStep
                        ? 'border-[#C89B54]/70 shadow-[0_12px_32px_rgba(200,155,84,0.14)]'
                        : 'border-[rgba(200,155,84,0.2)]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] uppercase tracking-[0.24em] text-[#C89B54] font-semibold">
                        ${layer.index} • ${layer.tag}
                      </span>
                    </div>
                    <h3 className="font-editorial text-lg font-semibold text-[#FAF3E8] leading-snug mb-1">
                      ${layer.title}
                    </h3>
                    <p className="text-xs text-[#FAF3E8]/68 leading-relaxed">
                      ${layer.description}
                    </p>
                  </div>
                </div>
              `
            )}
          </div>
        </div>

        <!-- Mobile & Tablet Active Layer Spotlight + List -->
        <div className="relative z-10 lg:hidden max-w-xl mx-auto w-full">
          <div className="glass-card-dark rounded-2xl p-5 border border-[rgba(200,155,84,0.35)]">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#C89B54] font-semibold">
                ${layers[activeStep].index} • ${layers[activeStep].tag}
              </span>
              <div className="flex gap-1.5">
                ${layers.map(
                  (l, idx) => html`
                    <button
                      key=${l.id}
                      type="button"
                      onClick=${() => setActiveStep(idx)}
                      className=${`px-2 py-0.5 rounded-full text-[10px] transition-colors ${
                        idx === activeStep
                          ? 'bg-[#C89B54] text-[#140D0A] font-bold'
                          : 'bg-[#FAF3E8]/10 text-[#FAF3E8]/60'
                      }`}
                    >
                      ${l.index}
                    </button>
                  `
                )}
              </div>
            </div>
            <h3 className="font-editorial text-2xl font-semibold text-[#FAF3E8] mb-1">
              ${layers[activeStep].title}
            </h3>
            <p className="text-xs sm:text-sm text-[#FAF3E8]/72 leading-relaxed">
              ${layers[activeStep].description}
            </p>
          </div>
        </div>
      </section>
    `;
  };
})();
