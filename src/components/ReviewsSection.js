window.Dolce = window.Dolce || {};

(function () {
  const html = htm.bind(React.createElement);

  function GoldStars() {
    return html`
      <div className="flex items-center gap-1 text-[#C89B54]" aria-label="5 out of 5 stars">
        ${[0, 1, 2, 3, 4].map(
          (i) => html`
            <svg key=${i} className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
              <path d="M10 1.5l2.47 5.01 5.53.8-4 3.9.94 5.51L10 14.12l-4.94 2.6.94-5.51-4-3.9 5.53-.8L10 1.5z" />
            </svg>
          `
        )}
      </div>
    `;
  }

  window.Dolce.ReviewsSection = function ReviewsSection() {
    const reviews = window.Dolce.REVIEWS;

    return html`
      <section className="relative w-full py-24 sm:py-28 px-6 sm:px-10 lg:px-16 bg-[#F6EFE6] text-[#1C120C] overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#8B5A2B] font-semibold mb-2">
                06 • Critical Acclaim
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#1C120C]">
                Notes From the <span className="italic text-[#8B5A2B]">Tasting Room</span>
              </h2>
            </div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#1C120C]/55">
              4.98 / 5.0 Average • 1,400+ Connoisseurs
            </p>
          </div>

          <!-- 3-Column Luxury Review Cards -->
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            ${reviews.map(
              (r) => html`
                <article
                  key=${r.author}
                  className="bento-card rounded-3xl p-7 sm:p-8 bg-[#FAF3E8] border border-[rgba(200,155,84,0.28)] shadow-[0_14px_36px_rgba(28,18,12,0.06)] flex flex-col justify-between gap-8"
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <${GoldStars} />
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#8B5A2B] font-medium">
                        ${r.edition}
                      </span>
                    </div>
                    <blockquote className="font-editorial text-2xl leading-snug text-[#1C120C]">
                      ${r.quote}
                    </blockquote>
                  </div>

                  <div className="pt-4 border-t border-[rgba(139,90,43,0.16)]">
                    <p className="text-sm font-semibold text-[#1C120C]">${r.author}</p>
                    <p className="text-xs text-[#1C120C]/60 mt-0.5">${r.role}</p>
                  </div>
                </article>
              `
            )}
          </div>
        </div>
      </section>
    `;
  };
})();
