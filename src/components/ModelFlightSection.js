window.Dolce = window.Dolce || {};

(function () {
  const { useEffect, useRef } = React;
  const html = htm.bind(React.createElement);

  /**
   * 4-Flavor Scroll-Driven 3D Choreography directly below the Hero section:
   * Classic Tiramisu -> Oreo Tiramisu -> Biscoff Tiramisu -> Pistachio Tiramisu.
   * As the user scrolls, the persistent 3D cake rotates, glides across left/right lanes,
   * and smoothly shifts its procedural PBR colors for each flavor.
   */
  window.Dolce.ModelFlightSection = function ModelFlightSection({ onSelectFlavor, onScrollToOrder }) {
    const containerRef = useRef(null);
    const flavors = window.Dolce.FLAVORS;
    const { formatINR, BASE_SLICE_INR } = window.Dolce;

    const poses = {
      classic: {
        side: 'right',
        pose: '{"rx":18,"ry":-64,"rz":-8,"scale":0.68,"light":0.95,"flavor":"classic"}',
      },
      oreo: {
        side: 'left',
        pose: '{"rx":14,"ry":-152,"rz":9,"scale":0.70,"light":0.94,"flavor":"oreo"}',
      },
      biscoff: {
        side: 'right',
        pose: '{"rx":24,"ry":-232,"rz":-7,"scale":0.68,"light":0.95,"flavor":"biscoff"}',
      },
      pistachio: {
        side: 'left',
        pose: '{"rx":16,"ry":-318,"rz":8,"scale":0.70,"light":0.95,"flavor":"pistachio"}',
      },
    };

    useEffect(() => {
      if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
      const ctx = gsap.context(() => {
        flavors.forEach((fl) => {
          gsap.fromTo(
            `.flight-copy-${fl.id}`,
            { opacity: 0, y: 34 },
            {
              opacity: 1,
              y: 0,
              duration: 0.75,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: `.flight-scene-${fl.id}`,
                start: 'top 68%',
                once: true,
              },
            }
          );
        });
      }, containerRef);

      return () => ctx.revert();
    }, []);

    const scrollToBeat = (id) => {
      const el = document.querySelector(`.flight-scene-${id}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    return html`
      <section
        id="craft"
        ref=${containerRef}
        aria-label="Signature Flavors 3D Showcase"
        className="relative w-full overflow-x-clip bg-[#140D0A] text-[#FAF3E8]"
      >
        <!-- Compact Flavor Navigation Bar at Top of Showcase -->
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 pt-12 pb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C89B54] font-semibold">
              Four Signature Flavours
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#FAF3E8] mt-1">
              Scroll to Morph Every <span className="italic text-[#C89B54]">Layer & Colour.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            ${flavors.map(
              (fl) => html`
                <button
                  key=${fl.id}
                  type="button"
                  onClick=${() => scrollToBeat(fl.id)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[rgba(200,155,84,0.22)] bg-[#1C120E]/80 hover:border-[#C89B54] text-xs text-[#FAF3E8]/85 transition-colors"
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style=${{ backgroundColor: fl.ringColor }}
                  />
                  <span>${fl.shortName}</span>
                </button>
              `
            )}
          </div>
        </div>

        <!-- 4 Scroll Beats (Each Morphs the Live 3D Tiramisu Cake) -->
        ${flavors.map((fl) => {
          const cfg = poses[fl.id] || poses.classic;
          const slicePrice = BASE_SLICE_INR + fl.priceDelta;
          return html`
            <div
              key=${fl.id}
              className=${`flight-scene-${fl.id} relative mx-auto flex h-[86svh] lg:h-[84svh] max-w-6xl items-end pb-14 lg:items-center lg:pb-0 px-6 sm:px-10 lg:px-16`}
            >
              <!-- Ambient Color Glow Behind the 3D Cake Slot -->
              <div
                aria-hidden="true"
                className=${`pointer-events-none absolute top-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] rounded-full ${
                  cfg.side === 'right' ? 'left-1/2 -translate-x-1/2 lg:left-[8%] lg:translate-x-0' : 'left-1/2 -translate-x-1/2 lg:left-auto lg:right-[8%] lg:translate-x-0'
                }`}
                style=${{
                  background: `radial-gradient(circle, ${fl.glowColor} 0%, transparent 70%)`,
                  filter: 'blur(30px)',
                }}
              />

              <!-- Persistent 3D Model Anchor Slot (Rendered by TiramisuStage) -->
              <div
                aria-hidden="true"
                data-tiramisu=${cfg.pose}
                className=${`pointer-events-none absolute inset-x-6 bottom-[38%] top-16 lg:bottom-[16%] lg:top-[12%] lg:w-[50%] xl:w-[54%] ${
                  cfg.side === 'right' ? 'lg:left-0 lg:right-auto' : 'lg:left-auto lg:right-0'
                }`}
              />

              <!-- Flavor Editorial Copy & INR Price -->
              <div
                className=${`flight-copy-${fl.id} relative z-10 w-full text-center lg:w-[42%] lg:text-left ${
                  cfg.side === 'right' ? 'lg:ml-auto' : 'lg:mr-auto'
                }`}
              >
                <div className="inline-flex items-center gap-2.5 mb-3">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style=${{ backgroundColor: fl.ringColor }}
                  />
                  <span className="text-[10px] uppercase tracking-[0.28em] text-[#C89B54] font-semibold">
                    ${fl.num} • ${fl.subtitle}
                  </span>
                </div>

                <h3 className="font-editorial text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.05] text-[#FAF3E8] mb-4">
                  ${fl.name}
                </h3>

                <p className="text-sm sm:text-base text-[#FAF3E8]/74 leading-relaxed max-w-md mx-auto lg:mx-0 mb-5">
                  ${fl.description}
                </p>

                <p className="text-xs uppercase tracking-[0.18em] text-[#C89B54]/85 mb-6">
                  ${fl.notes}
                </p>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                  <span className="font-editorial text-3xl font-semibold text-[#FAF3E8]">
                    ${formatINR(slicePrice)}
                    <span className="text-xs font-sans font-normal text-[#FAF3E8]/55 ml-1.5">/ 180g slice</span>
                  </span>
                  <button
                    type="button"
                    onClick=${() => {
                      if (onSelectFlavor) onSelectFlavor(fl.id);
                      if (onScrollToOrder) onScrollToOrder();
                    }}
                    className="px-5 py-2.5 rounded-full border border-[#C89B54]/60 text-xs uppercase tracking-[0.18em] font-semibold text-[#FAF3E8] hover:bg-brushed-gold hover:text-[#140D0A] hover:border-transparent transition-all duration-300"
                  >
                    Select Flavour →
                  </button>
                </div>
              </div>
            </div>
          `;
        })}
      </section>
    `;
  };
})();
