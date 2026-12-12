window.Dolce = window.Dolce || {};

(function () {
  const { useState, useRef } = React;
  const html = htm.bind(React.createElement);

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

    return html`
      <section
        id="order"
        className="relative w-full py-24 sm:py-32 px-6 sm:px-10 lg:px-16 overflow-hidden"
        style=${{
          background: 'linear-gradient(180deg, #140D0A 0%, #1D130F 100%)',
        }}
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
          <div className="text-center mb-12">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C89B54] mb-3">
              07 • Patisserie Menu & Tasting Coffret
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#FAF3E8]">
              Menu & <span className="italic text-[#C89B54]">Chilled Coffret</span>
            </h2>
          </div>

          <!-- Patisserie Menu Board (Indian Rupees ₹) -->
          <div className="mb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            ${flavors.map((fl) => {
              const slicePrice = BASE_SLICE_INR + fl.priceDelta;
              const isSelected = fl.id === activeFlavor.id;
              return html`
                <div
                  key=${fl.id}
                  onClick=${() => onSelectFlavor(fl.id)}
                  className=${`cursor-pointer rounded-2xl p-5 border transition-all duration-300 flex flex-col justify-between gap-4 ${
                    isSelected
                      ? 'border-[#C89B54] bg-[rgba(200,155,84,0.12)] shadow-[0_12px_30px_rgba(200,155,84,0.12)]'
                      : 'border-[rgba(200,155,84,0.18)] bg-[#19100C]/80 hover:border-[#C89B54]/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.22em] text-[#C89B54] font-semibold">
                        ${fl.num} • 180g Cut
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
                </div>
              `;
            })}
          </div>

          <div className="glass-card-dark rounded-[2rem] p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <!-- Left Live Product Preview -->
            <div className="lg:col-span-5 flex flex-col items-center justify-center relative py-4">
              <div
                aria-hidden="true"
                className="absolute w-64 h-64 rounded-full"
                style=${{
                  background: `radial-gradient(circle, ${activeFlavor.glowColor} 0%, transparent 72%)`,
                  filter: 'blur(20px)',
                }}
              />
              <div className="animate-dolce-float relative z-10">
                <img
                  src=${activeFlavor.image}
                  alt=${activeFlavor.name}
                  className="tiramisu-cutout-shadow w-[230px] sm:w-[290px] h-auto object-contain select-none"
                  draggable="false"
                />
              </div>
              <div className="mt-4 text-center">
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#C89B54] block mb-1">
                  Selected Edition
                </span>
                <p className="font-editorial text-2xl text-[#FAF3E8]">${activeFlavor.name}</p>
              </div>
            </div>

            <!-- Right Interactive Configurator -->
            <div className="lg:col-span-7 space-y-7">
              <!-- Edition Quick Switch -->
              <div>
                <label className="block text-[10px] uppercase tracking-[0.24em] text-[#FAF3E8]/55 mb-3">
                  1. Choose Signature Edition
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  ${flavors.map((fl) => {
                    const active = fl.id === activeFlavor.id;
                    return html`
                      <button
                        key=${fl.id}
                        type="button"
                        onClick=${() => onSelectFlavor(fl.id)}
                        className=${`px-3 py-2.5 rounded-xl text-xs text-left border transition-all duration-300 ${
                          active
                            ? 'border-[#C89B54] bg-[rgba(200,155,84,0.16)] text-[#FAF3E8]'
                            : 'border-[rgba(200,155,84,0.16)] bg-[#140D0A]/50 text-[#FAF3E8]/65 hover:border-[#C89B54]/45'
                        }`}
                      >
                        <span className="block text-[10px] text-[#C89B54] font-semibold">${fl.num}</span>
                        <span className="block truncate font-medium mt-0.5">${fl.name.split(' ')[0]}</span>
                      </button>
                    `;
                  })}
                </div>
              </div>

              <!-- Box Size Selector -->
              <div>
                <label className="block text-[10px] uppercase tracking-[0.24em] text-[#FAF3E8]/55 mb-3">
                  2. Select Box Format (INR ₹)
                </label>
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
                          <div className="flex items-center gap-2">
                            <span className="font-editorial text-xl font-semibold text-[#FAF3E8]">
                              ${box.name}
                            </span>
                          </div>
                          <span className="block text-[11px] text-[#FAF3E8]/58 mt-0.5">${box.servings}</span>
                        </div>
                        <span className="text-sm font-semibold text-[#C89B54] shrink-0">
                          ${formatINR(boxPrice)}
                        </span>
                      </button>
                    `;
                  })}
                </div>
                <p className="text-xs text-[#FAF3E8]/65 mt-3 leading-relaxed">
                  ${activeBox.detail}
                </p>
              </div>

              <!-- Price Display & Magnetic Gold CTA -->
              <div className="pt-4 border-t border-[rgba(200,155,84,0.2)] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.24em] text-[#FAF3E8]/50">
                    Chilled 4°C Total (Incl. Taxes)
                  </span>
                  <div className="flex items-baseline gap-2.5 mt-1">
                    <span
                      key=${totalPrice}
                      className="font-editorial text-4xl sm:text-5xl font-semibold text-[#FAF3E8] transition-all duration-300"
                    >
                      ${formatINR(totalPrice)}
                    </span>
                    <span className="text-xs text-[#C89B54]">• Complimentary Gift Ribbon</span>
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
                  ${justAdded ? 'Added to Your Coffret ✓' : 'Reserve Your Box'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  };
})();
