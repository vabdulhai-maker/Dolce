window.Dolce = window.Dolce || {};

(function () {
  const { useState } = React;
  const html = htm.bind(React.createElement);

  window.Dolce.CartDrawer = function CartDrawer({
    isOpen,
    onClose,
    items,
    onRemoveItem,
    onClearCart,
  }) {
    const [reserved, setReserved] = useState(false);

    if (!isOpen) return null;

    const { formatINR } = window.Dolce;
    const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);

    const handleConfirmReservation = () => {
      setReserved(true);
      setTimeout(() => {
        onClearCart();
        setReserved(false);
        onClose();
      }, 2100);
    };

    return html`
      <div className="fixed inset-0 z-[70] flex justify-end">
        <div
          onClick=${onClose}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        />
        <aside className="relative z-10 w-full max-w-md bg-[#160E0B] border-l border-[rgba(200,155,84,0.28)] h-full flex flex-col justify-between p-6 sm:p-8 text-[#FAF3E8] shadow-2xl">
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-[rgba(200,155,84,0.18)]">
              <div>
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#C89B54] block">
                  Chilled 4°C Dispatch
                </span>
                <h3 className="font-editorial text-2xl font-semibold">Your Tasting Coffret</h3>
              </div>
              <button
                type="button"
                onClick=${onClose}
                className="w-9 h-9 rounded-full border border-[rgba(200,155,84,0.28)] flex items-center justify-center text-[#FAF3E8]/80 hover:text-[#C89B54] transition-colors"
                aria-label="Close Cart"
              >
                ✕
              </button>
            </div>

            ${items.length === 0
              ? html`
                  <div className="py-20 text-center space-y-3">
                    <p className="font-editorial text-2xl text-[#FAF3E8]/75 italic">
                      Your tasting box is currently empty.
                    </p>
                    <p className="text-xs text-[#FAF3E8]/50">
                      Select an edition and box size below to reserve a morning batch.
                    </p>
                  </div>
                `
              : html`
                  <div className="py-6 space-y-4 max-h-[60vh] overflow-y-auto pr-1">
                    ${items.map(
                      (item) => html`
                        <div
                          key=${item.key}
                          className="glass-card-dark rounded-2xl p-4 flex items-center gap-4"
                        >
                          <div
                            className="w-12 h-12 rounded-xl border border-[rgba(200,155,84,0.35)] flex items-center justify-center shrink-0"
                            style=${{
                              background: `radial-gradient(circle, ${item.flavor.glowColor} 0%, #140D0A 90%)`,
                            }}
                          >
                            <span
                              className="w-4 h-4 rounded-full border border-[#FAF3E8]/50"
                              style=${{ backgroundColor: item.flavor.ringColor }}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-editorial text-lg font-semibold truncate">
                              ${item.box.name}
                            </p>
                            <p className="text-xs text-[#C89B54] truncate">${item.flavor.name}</p>
                            <p className="text-[11px] text-[#FAF3E8]/55 mt-0.5">
                              Qty ${item.qty} • ${formatINR(item.unitPrice * item.qty)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick=${() => onRemoveItem(item.key)}
                            className="text-xs text-[#FAF3E8]/45 hover:text-[#C89B54] px-2 py-1"
                          >
                            Remove
                          </button>
                        </div>
                      `
                    )}
                  </div>
                `}
          </div>

          ${items.length > 0 &&
          html`
            <div className="pt-5 border-t border-[rgba(200,155,84,0.2)] space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.2em] text-[#FAF3E8]/60">Subtotal</span>
                <span className="font-editorial text-3xl font-semibold text-[#C89B54]">${formatINR(subtotal)}</span>
              </div>
              <button
                type="button"
                onClick=${handleConfirmReservation}
                className="w-full bg-brushed-gold text-[#140D0A] font-semibold text-xs uppercase tracking-[0.2em] py-4 rounded-full shadow-[0_10px_28px_rgba(200,155,84,0.3)]"
              >
                ${reserved ? 'Batch Reserved — Grazie!' : 'Confirm Morning Reservation'}
              </button>
            </div>
          `}
        </aside>
      </div>
    `;
  };
})();
