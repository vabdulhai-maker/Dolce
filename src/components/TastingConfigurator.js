window.Dolce = window.Dolce || {};

(function () {
  const { useState, useRef } = React;
  const html = htm.bind(React.createElement);

  /**
   * Patisserie Menu & Interactive Coffret Configurator (INR ₹) modeled after
   * Webild's PricingProductBuy: live interactive 3D WebGL Tiramisu preview canvas
   * paired with flavor swatches, box size selector, and four value pillar cards.
   */
  window.Dolce.TastingConfigurator = function TastingConfigurator({
    selectedFlavorId,
    onSelectFlavor,
    onAddToCart,
  }) {
    const boxes = window.Dolce.BOX_SIZES;
    const flavors = window.Dolce.FLAVORS;
    const { formatINR, BASE_SLICE_INR } = window.Dolce;
    const [selectedBoxId, setSelectedBoxId] = useState('duo');
    const [magnetOffset, setMagnetOffset] = useState({ x: 0, y: 0 });
    const [justAdded, setJustAdded] = useState(false);
    const btnRef = useRef(null);

    const activeBox = boxes.find((b) => b.id === selectedBoxId) || boxes[1];
    const activeFlavor = flavors.find((f) => f.id === selectedFlavorId) || flavors[0];
    const editionMultiplier = activeBox.id === 'whole' ? 4 : activeBox.id === 'festa' ? 2 : 1;
    const totalPrice = activeBox.price + activeFlavor.priceDelta * editionMultiplier;

    const handleMagnetMove = (e) => {
      if (!btnRef.current) return;
      const rect = btnRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.28;
      setMagnetOffset({ x, y });
    };

    const handleReserve = () => {
      onAddToCart({
        box: activeBox,
        flavor: activeFlavor,
        unitPrice: totalPrice,
      });
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 1600);
    };

    const perks = [
      { title: '24-Hour Cold Steep', desc: 'Zero bitter tannins, pure Arabica chocolate aroma.' },
      { title: 'Zero Preservatives', desc: 'Hand-piped daily in small numbered Milano batches.' },
      { title: '68% Valrhona Cocoa', desc: 'Stone-ground dark cocoa sifted fresh to order.' },
      { title: 'Chilled 4°C Coffret', desc: 'Insulated luxury box keeping every rosette crisp.' },
    ];

    return html`
      <section
        id="order"
        className="relative w-full py-20 sm:py-28 px-6 sm:px-10 lg:px-16 overflow-hidden bg-[#140D0A] text-[#FAF3E8]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-1/3 w-[520px] h-[520px] rounded-full"
          style=${{
            background: `radial-gradient(circle, ${activeFlavor.glowColor} 0%, transparent 70%)`,
            filter: 'blur(36px)',
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="mb-10 sm:mb-12">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C89B54] mb-2">
              Patisserie Menu & Coffret
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#FAF3E8]">
              Pick Your <span className="italic text-[#C89B54]">Signature Cut.</span>
            </h2>
          </div>

          <!-- Patisserie Menu Grid (INR ₹) -->
          <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            ${flavors.map((fl) => {
              const slicePrice = BASE_SLICE_INR + fl.priceDelta;
              const isSelected = fl.id === activeFlavor.id;
              return html`
                <button
                  key=${fl.id}
                  type="button"
                  onClick=${() => onSelectFlavor(fl.id)}
                  className=${`text-left rounded-2xl p-5 border transition-all duration-300 flex flex-col justify-between gap-3 ${
                    isSelected
                      ? 'border-[#C89B54] bg-[rgba(200,155,84,0.13)] shadow-[0_12px_28px_rgba(200,155,84,0.14)]'
                      : 'border-[rgba(200,155,84,0.18)] bg-[#1C120E]/85 hover:border-[#C89B54]/50'
                  }`}
                >
                  <div className="w-full flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.22em] text-[#C89B54] font-semibold">
                        ${fl.num} • 180g Slice
                      </span>
                      <h3 className="font-editorial text-2xl font-semibold text-[#FAF3E8] mt-0.5">
                        ${fl.name}
                      </h3>
                    </div>
                    <span className="font-editorial text-2xl font-semibold text-[#C89B54] shrink-0">
                      ${formatINR(slicePrice)}
                    </span>
                  </div>
                  <p className="text-xs text-[#FAF3E8]/62 leading-relaxed">
                    ${fl.notes}
                  </p>
                </button>
              `;
            })}
          </div>

          <!-- Flagship Product Configurator Card (Live 3D WebGL Preview + Box Selector) -->
          <div className="glass-card-dark rounded-[2rem] p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <!-- Left Live 3D WebGL Tiramisu Canvas -->
            <div className="lg:col-span-5 relative h-[21rem] sm:h-[26rem] w-full flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-64 h-64 rounded-full transition-all duration-500"
                style=${{
                  background: `radial-gradient(circle, ${activeFlavor.glowColor} 0%, transparent 72%)`,
                  filter: 'blur(24px)',
                }}
              />
              <canvas
                data-tiramisu-card='{"rx":22,"ry":-36,"rz":0,"scale":1.08,"light":0.95}'
                className="absolute inset-0 w-full h-full pointer-events-none"
              />
              <div className="absolute inset-6 pointer-events-none" />
            </div>

            <!-- Right Controls -->
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#FAF3E8]">
                  ${activeFlavor.name}
                </h3>
                <p className="text-sm text-[#FAF3E8]/72 mt-2 leading-relaxed max-w-lg">
                  ${activeFlavor.description}
                </p>
              </div>

              <!-- Swatch Radiogroup -->
              <div>
                <span className="block text-[10px] uppercase tracking-[0.24em] text-[#FAF3E8]/50 mb-3">
                  Edition Flavor
                </span>
                <div role="radiogroup" aria-label="Flavor Edition" className="flex items-center gap-3">
                  ${flavors.map((fl) => {
                    const active = fl.id === activeFlavor.id;
                    return html`
                      <button
                        key=${fl.id}
                        type="button"
                        role="radio"
                        aria-checked=${active}
                        aria-label=${fl.name}
                        onClick=${() => onSelectFlavor(fl.id)}
                        style=${{ backgroundColor: fl.ringColor }}
                        className=${`w-8 h-8 rounded-full border-2 border-[#140D0A] transition-all duration-300 ${
                          active ? 'ring-2 ring-[#FAF3E8] scale-110' : 'ring-1 ring-[#C89B54]/40 opacity-75 hover:opacity-100'
                        }`}
                      />
                    `;
                  })}
                  <span className="ml-2 text-xs font-medium text-[#C89B54]">${activeFlavor.subtitle}</span>
                </div>
              </div>

              <!-- Box Size Selector (INR ₹) -->
              <div>
                <span className="block text-[10px] uppercase tracking-[0.24em] text-[#FAF3E8]/50 mb-3">
                  Box Format (INR ₹)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  ${boxes.map((box) => {
                    const active = box.id === activeBox.id;
                    const mult = box.id === 'whole' ? 4 : box.id === 'festa' ? 2 : 1;
                    const boxPrice = box.price + activeFlavor.priceDelta * mult;
                    return html`
                      <button
                        key=${box.id}
                        type="button"
                        onClick=${() => setSelectedBoxId(box.id)}
                        className=${`p-4 rounded-2xl text-left border transition-all duration-300 flex items-start justify-between gap-3 ${
                          active
                            ? 'border-[#C89B54] bg-[rgba(200,155,84,0.14)] shadow-[0_8px_24px_rgba(200,155,84,0.12)]'
                            : 'border-[rgba(200,155,84,0.16)] bg-[#140D0A]/55 hover:border-[#C89B54]/45'
                        }`}
                      >
                        <div>
                          <span className="font-editorial text-xl font-semibold text-[#FAF3E8] block">
                            ${box.name}
                          </span>
                          <span className="block text-[11px] text-[#FAF3E8]/58 mt-0.5">${box.servings}</span>
                        </div>
                        <span className="text-sm font-semibold text-[#C89B54] shrink-0">
                          ${formatINR(boxPrice)}
                        </span>
                      </button>
                    `;
                  })}
                </div>
              </div>

              <!-- Price + CTA -->
              <div className="pt-4 border-t border-[rgba(200,155,84,0.2)] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.24em] text-[#FAF3E8]/50">
                    Chilled 4°C Total
                  </span>
                  <div className="flex items-baseline gap-2.5 mt-0.5">
                    <span className="font-editorial text-4xl sm:text-5xl font-semibold text-[#FAF3E8]">
                      ${formatINR(totalPrice)}
                    </span>
                    <span className="text-xs text-[#C89B54]">• Complimentary Ribbon</span>
                  </div>
                </div>

                <button
                  ref=${btnRef}
                  type="button"
                  onMouseMove=${handleMagnetMove}
                  onMouseLeave=${() => setMagnetOffset({ x: 0, y: 0 })}
                  onClick=${handleReserve}
                  style=${{
                    transform: `translate3d(${magnetOffset.x}px, ${magnetOffset.y}px, 0)`,
                  }}
                  className="bg-brushed-gold text-[#140D0A] font-semibold text-xs sm:text-sm uppercase tracking-[0.2em] px-8 py-4 rounded-full shadow-[0_14px_36px_rgba(200,155,84,0.34)] transition-transform duration-200 active:scale-95"
                >
                  ${justAdded ? 'Added to Coffret ✓' : 'Reserve Your Box'}
                </button>
              </div>
            </div>
          </div>

          <!-- 4 Minimal Craft Pillars (Replacing PricingProductBuy bottom 4 cards) -->
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            ${perks.map(
              (perk) => html`
                <div key=${perk.title} className="glass-card-dark rounded-3xl p-6 sm:p-7">
                  <span className="w-2 h-2 rounded-full bg-[#C89B54] block mb-4" />
                  <h3 className="font-editorial text-2xl font-semibold text-[#FAF3E8] mb-2">
                    ${perk.title}
                  </h3>
                  <p className="text-xs text-[#FAF3E8]/68 leading-relaxed">
                    ${perk.desc}
                  </p>
                </div>
              `
            )}
          </div>
        </div>
      </section>
    `;
  };
})();
