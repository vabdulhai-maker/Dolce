window.Dolce = window.Dolce || {};

(function () {
  const { useEffect, useRef } = React;
  const html = htm.bind(React.createElement);

  window.Dolce.CraftBentoSection = function CraftBentoSection() {
    const sectionRef = useRef(null);

    useEffect(() => {
      if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
      const ctx = gsap.context(() => {
        gsap.from('.bento-animate', {
          y: 36,
          opacity: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        });
      }, sectionRef);
      return () => ctx.revert();
    }, []);

    return html`
      <section
        id="craft"
        ref=${sectionRef}
        className="relative w-full py-24 sm:py-32 px-6 sm:px-10 lg:px-16 bg-[#F6EFE6] text-[#1C120C] overflow-hidden"
      >
        <!-- Subtle top gradient transition from dark cocoa into mascarpone cream -->
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#140D0A]/12 to-transparent"
        />

        <div className="max-w-6xl mx-auto">
          <!-- Editorial Header -->
          <div className="bento-animate flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#8B5A2B] font-semibold mb-3">
                03 • Sensory Credentials
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1C120C] leading-[1.04]">
                Crafted Like Fine Watchmaking. <br />
                <span className="italic text-[#8B5A2B]">Meant to Melt.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#1C120C]/72 leading-relaxed">
              Every batch begins before dawn in our Milanese-inspired pastry kitchen—zero shortcuts, zero stabilizers, only temperature and time.
            </p>
          </div>

          <!-- Bento Grid -->
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
            <!-- Card 1 (Large): 24-Hour Cold Steep -->
            <div
              className="bento-animate bento-card md:col-span-7 rounded-3xl p-8 sm:p-10 bg-[#140D0A] text-[#FAF3E8] border border-[rgba(200,155,84,0.28)] shadow-[0_24px_60px_rgba(28,18,12,0.16)] relative overflow-hidden flex flex-col justify-between min-h-[290px]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 w-64 h-64 rounded-full"
                style=${{
                  background: 'radial-gradient(circle, rgba(200,155,84,0.24) 0%, transparent 70%)',
                }}
              />
              <div className="flex items-center justify-between mb-8">
                <span className="text-[10px] uppercase tracking-[0.26em] text-[#C89B54] font-semibold">
                  Extraction Protocol
                </span>
                <span className="font-editorial text-3xl sm:text-4xl italic text-[#C89B54]">24h</span>
              </div>
              <div>
                <h3 className="font-editorial text-3xl sm:text-4xl font-semibold mb-3">
                  24-Hour Cold Steep
                </h3>
                <p className="text-sm sm:text-[15px] text-[#FAF3E8]/75 leading-relaxed max-w-lg">
                  Single-origin roasted Ethiopian & Brazilian Arabica beans are coarsely ground and steeped in chilled Alpine spring water for twenty-four hours—capturing velvety dark chocolate aromatics with zero burnt bitterness.
                </p>
              </div>
            </div>

            <!-- Card 2: Zero Preservatives -->
            <div
              className="bento-animate bento-card md:col-span-5 rounded-3xl p-8 sm:p-10 bg-[#FAF3E8] text-[#1C120C] border border-[rgba(139,90,43,0.22)] shadow-[0_16px_40px_rgba(28,18,12,0.06)] flex flex-col justify-between min-h-[290px] hover:border-[#C89B54]"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="text-[10px] uppercase tracking-[0.26em] text-[#8B5A2B] font-semibold">
                  Daily Micro-Batch
                </span>
                <span className="w-10 h-10 rounded-full border border-[#C89B54]/45 flex items-center justify-center text-[#8B5A2B] font-editorial italic text-lg">
                  0%
                </span>
              </div>
              <div>
                <h3 className="font-editorial text-3xl font-semibold mb-3">
                  Zero Preservatives
                </h3>
                <p className="text-sm text-[#1C120C]/72 leading-relaxed">
                  Whipped fresh each morning in small artisanal batches using pasture-raised golden yolks and pure Lombardy cream—never frozen, never stabilized.
                </p>
              </div>
            </div>

            <!-- Card 3: 68% Dark Cocoa -->
            <div
              className="bento-animate bento-card md:col-span-5 rounded-3xl p-8 sm:p-10 bg-[#241610] text-[#FAF3E8] border border-[rgba(200,155,84,0.24)] flex flex-col justify-between min-h-[260px]"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="text-[10px] uppercase tracking-[0.26em] text-[#C89B54] font-semibold">
                  Finishing Veil
                </span>
                <span className="font-editorial text-3xl text-[#C89B54]">68%</span>
              </div>
              <div>
                <h3 className="font-editorial text-3xl font-semibold mb-3">
                  68% Dark Cocoa
                </h3>
                <p className="text-sm text-[#FAF3E8]/74 leading-relaxed">
                  Stone-ground Dutch-process Valrhona cocoa sifted delicately to order, preserving a dry velvet canopy until the very first spoonful.
                </p>
              </div>
            </div>

            <!-- Card 4 (Wide): Served Chilled at 4°C -->
            <div
              className="bento-animate bento-card md:col-span-7 rounded-3xl p-8 sm:p-10 bg-[#EFE4D6] text-[#1C120C] border border-[rgba(200,155,84,0.35)] flex flex-col justify-between min-h-[260px] relative overflow-hidden"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <span className="text-[10px] uppercase tracking-[0.26em] text-[#8B5A2B] font-semibold">
                  Cold-Chain Luxury Packaging
                </span>
                <span className="px-3.5 py-1 rounded-full bg-[#140D0A] text-[#C89B54] text-xs font-semibold tracking-[0.16em]">
                  4°C OPTIMAL
                </span>
              </div>
              <div>
                <h3 className="font-editorial text-3xl sm:text-4xl font-semibold mb-3">
                  Served Chilled at 4°C
                </h3>
                <p className="text-sm sm:text-[15px] text-[#1C120C]/75 leading-relaxed max-w-xl">
                  Delivered in our insulated, brushed-gold foiled tasting coffret engineered to hold exact patisserie firmness—so every slice arrives with its rosettes intact and cream cloud-light.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  };
})();
