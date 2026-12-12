window.Dolce = window.Dolce || {};

(function () {
  const { useState, useRef, useEffect } = React;
  const html = htm.bind(React.createElement);

  window.Dolce.FlavorEditionsSection = function FlavorEditionsSection({
    selectedFlavorId,
    onSelectFlavor,
    onReserveFlavor,
  }) {
    const flavors = window.Dolce.FLAVORS;
    const { formatINR, BASE_SLICE_INR } = window.Dolce;
    const activeFlavor = flavors.find((f) => f.id === selectedFlavorId) || flavors[0];
    const [displayFlavor, setDisplayFlavor] = useState(activeFlavor);
    const [transitioning, setTransitioning] = useState(false);
    const timerRef = useRef(null);

    useEffect(() => {
      if (activeFlavor.id === displayFlavor.id) return;
      setTransitioning(true);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setDisplayFlavor(activeFlavor);
        setTransitioning(false);
      }, 220);
      return () => clearTimeout(timerRef.current);
    }, [activeFlavor.id]);

    return html`
      <section
        id="flavors"
        className="relative w-full py-24 sm:py-32 px-6 sm:px-10 lg:px-16 overflow-hidden transition-colors duration-700"
        style=${{
          background: 'linear-gradient(180deg, #140D0A 0%, #1C120E 55%, #140D0A 100%)',
        }}
      >
        <!-- Dynamic Flavor Ambient Radial Spotlight -->
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] sm:w-[700px] sm:h-[700px] rounded-full transition-all duration-700"
          style=${{
            background: `radial-gradient(circle, ${displayFlavor.glowColor} 0%, rgba(20, 13, 10, 0) 68%)`,
            filter: 'blur(26px)',
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto">
          <!-- Section Title & Interactive Pill Selector -->
          <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C89B54] mb-3">
              04 • Signature Editions
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#FAF3E8] mb-8">
              Four Expressions of <span className="italic text-[#C89B54]">Silk & Roast</span>
            </h2>

            <!-- Pill Selector -->
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 p-2 rounded-full glass-patisserie">
              ${flavors.map((flavor) => {
                const isSelected = flavor.id === activeFlavor.id;
                return html`
                  <button
                    key=${flavor.id}
                    type="button"
                    onClick=${() => onSelectFlavor(flavor.id)}
                    className=${`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-[13px] font-medium tracking-wide transition-all duration-400 flex items-center gap-2 ${
                      isSelected
                        ? 'bg-brushed-gold text-[#140D0A] font-semibold shadow-[0_6px_22px_rgba(200,155,84,0.35)]'
                        : 'text-[#FAF3E8]/72 hover:text-[#FAF3E8] hover:bg-[#FAF3E8]/5'
                    }`}
                  >
                    <span className=${`text-[10px] font-semibold ${isSelected ? 'text-[#140D0A]/75' : 'text-[#C89B54]'}`}>
                      ${flavor.num}.
                    </span>
                    <span>${flavor.name}</span>
                  </button>
                `;
              })}
            </div>
          </div>

          <!-- Centerpiece & Tasting Profile Grid -->
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
            <!-- Left Editorial Notes -->
            <div className="lg:col-span-4 order-2 lg:order-1 space-y-6">
              <div>
                <span
                  className="inline-block text-[10px] uppercase tracking-[0.26em] px-3 py-1 rounded-full border mb-3 transition-colors duration-500"
                  style=${{
                    color: displayFlavor.ringColor,
                    borderColor: `${displayFlavor.ringColor}44`,
                    backgroundColor: displayFlavor.accentBg,
                  }}
                >
                  ${displayFlavor.subtitle}
                </span>
                <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#FAF3E8] leading-tight">
                  ${displayFlavor.name}
                </h3>
              </div>

              <p className="text-sm sm:text-[15px] text-[#FAF3E8]/76 leading-relaxed">
                ${displayFlavor.description}
              </p>

              <div className="pt-2 border-t border-[rgba(200,155,84,0.18)] space-y-2.5 text-xs">
                <div className="flex justify-between">
                  <span className="uppercase tracking-[0.2em] text-[#FAF3E8]/48">Profile</span>
                  <span className="text-[#FAF3E8]/90 font-medium">${displayFlavor.intensity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="uppercase tracking-[0.2em] text-[#FAF3E8]/48">Pairing</span>
                  <span className="text-[#FAF3E8]/90 font-medium">${displayFlavor.pairing}</span>
                </div>
                <div className="flex justify-between">
                  <span className="uppercase tracking-[0.2em] text-[#FAF3E8]/48">Solo Cut</span>
                  <span className="text-[#C89B54] font-semibold">${formatINR(BASE_SLICE_INR + displayFlavor.priceDelta)}</span>
                </div>
              </div>
            </div>

            <!-- Centerpiece Rotating Transparent Cutout -->
            <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col items-center justify-center relative py-4">
              <!-- Subtle orbital gold ring behind dessert -->
              <div
                aria-hidden="true"
                className="absolute w-[310px] h-[310px] sm:w-[390px] sm:h-[390px] rounded-full border transition-all duration-700"
                style=${{
                  borderColor: `${displayFlavor.ringColor}33`,
                  boxShadow: `0 0 80px ${displayFlavor.glowColor}`,
                }}
              />

              <div
                className="relative z-10 transition-all duration-500 ease-out will-change-transform"
                style=${{
                  opacity: transitioning ? 0 : 1,
                  transform: transitioning
                    ? 'perspective(1100px) rotateY(22deg) scale(0.92)'
                    : 'perspective(1100px) rotateY(0deg) scale(1)',
                }}
              >
                <div className="animate-dolce-float">
                  <img
                    src=${displayFlavor.image}
                    alt=${displayFlavor.name}
                    className="tiramisu-cutout-shadow w-[260px] sm:w-[350px] lg:w-[390px] h-auto object-contain select-none pointer-events-none"
                    draggable="false"
                  />
                </div>
              </div>

              <div
                aria-hidden="true"
                className="animate-dolce-shadow relative left-1/2 mt-2 w-[200px] sm:w-[270px] h-6 rounded-full"
                style=${{
                  background: 'radial-gradient(ellipse at center, rgba(6,3,2,0.85) 0%, transparent 74%)',
                  filter: 'blur(7px)',
                }}
              />
            </div>

            <!-- Right Tasting Notes & Quick Select CTA -->
            <div className="lg:col-span-3 order-3 flex flex-col justify-between gap-6">
              <div className="glass-card-dark rounded-2xl p-5">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#C89B54] mb-2 font-semibold">
                  Tasting Notes
                </p>
                <p className="font-editorial text-xl italic text-[#FAF3E8]/92 leading-snug">
                  ${displayFlavor.notes}
                </p>
              </div>

              <button
                type="button"
                onClick=${() => onReserveFlavor(displayFlavor.id)}
                className="w-full py-3.5 px-6 rounded-full border border-[#C89B54]/60 text-[#FAF3E8] hover:bg-brushed-gold hover:text-[#140D0A] hover:border-transparent text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300"
              >
                Configure This Edition →
              </button>
            </div>
          </div>
        </div>
      </section>
    `;
  };
})();
