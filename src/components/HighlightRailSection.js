window.Dolce = window.Dolce || {};

(function () {
  const { useState, useEffect, useRef } = React;
  const html = htm.bind(React.createElement);

  /**
   * Interactive Highlight Rail modeled after Webild's FeaturesHighlightRail:
   * Horizontal snap cards with Play/Pause control and animated pill progress bar.
   */
  window.Dolce.HighlightRailSection = function HighlightRailSection() {
    const [active, setActive] = useState(0);
    const [playing, setPlaying] = useState(true);
    const railRef = useRef(null);

    const slides = [
      {
        title: 'Air-whipped Lombardy mascarpone that holds featherlight structure.',
        tag: 'Texture Study 01',
        image: 'assets/tiramisu-classico.png',
        bg: 'linear-gradient(145deg, #241610 0%, #140D0A 100%)',
        glow: 'rgba(200, 155, 84, 0.28)',
      },
      {
        title: 'Piedmont gianduja praline swirled directly into espresso-kissed sponge.',
        tag: 'Texture Study 02',
        image: 'assets/tiramisu-nocciola.png',
        bg: 'linear-gradient(145deg, #2A1912 0%, #160D09 100%)',
        glow: 'rgba(196, 124, 62, 0.30)',
      },
      {
        title: 'Volcanic Bronte pistachios stone-milled into emerald cream ribbons.',
        tag: 'Texture Study 03',
        image: 'assets/tiramisu-pistacchio.png',
        bg: 'linear-gradient(145deg, #1E2116 0%, #13110C 100%)',
        glow: 'rgba(130, 175, 92, 0.25)',
      },
      {
        title: 'Ceremonial Uji first-harvest matcha sifted over vanilla bean mascarpone.',
        tag: 'Texture Study 04',
        image: 'assets/tiramisu-matcha.png',
        bg: 'linear-gradient(145deg, #15221B 0%, #110E0B 100%)',
        glow: 'rgba(84, 158, 118, 0.26)',
      },
    ];

    const scrollToSlide = (idx) => {
      setActive(idx);
      const rail = railRef.current;
      if (!rail || !rail.children[idx]) return;
      const card = rail.children[idx];
      const left = card.offsetLeft - (rail.clientWidth - card.offsetWidth) / 2;
      rail.scrollTo({ left, behavior: 'smooth' });
    };

    useEffect(() => {
      if (!playing) return;
      const t = setTimeout(() => {
        const next = (active + 1) % slides.length;
        scrollToSlide(next);
      }, 4200);
      return () => clearTimeout(t);
    }, [active, playing]);

    return html`
      <section id="highlights" className="relative w-full py-20 sm:py-28 bg-[#140D0A] text-[#FAF3E8] overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C89B54] mb-2">
              Inside The Atelier
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold">
              See What <span className="italic text-[#C89B54]">Stands Out.</span>
            </h2>
          </div>
          <span className="text-xs text-[#FAF3E8]/55 uppercase tracking-[0.2em]">
            Swipe or Play Study
          </span>
        </div>

        <div
          ref=${railRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory px-6 sm:px-[calc((100%-72rem)/2+2.5rem)] pb-4"
          style=${{ scrollbarWidth: 'none' }}
        >
          ${slides.map(
            (slide, idx) => html`
              <article
                key=${slide.tag}
                onClick=${() => scrollToSlide(idx)}
                style=${{ background: slide.bg }}
                className="relative shrink-0 w-[86vw] sm:w-[70vw] max-w-4xl h-[27rem] sm:h-[32rem] rounded-[2rem] border border-[rgba(200,155,84,0.22)] snap-center overflow-hidden grid grid-cols-1 lg:grid-cols-2 items-center p-7 sm:p-12 cursor-pointer"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-8 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full"
                  style=${{
                    background: `radial-gradient(circle, ${slide.glow} 0%, transparent 70%)`,
                    filter: 'blur(24px)',
                  }}
                />
                <div className="relative z-10 order-2 lg:order-1 text-center lg:text-left">
                  <span className="text-[10px] uppercase tracking-[0.26em] text-[#C89B54] font-semibold block mb-3">
                    ${slide.tag}
                  </span>
                  <h3 className="font-editorial text-2xl sm:text-4xl font-semibold leading-snug text-[#FAF3E8]">
                    ${slide.title}
                  </h3>
                </div>
                <div className="relative z-10 order-1 lg:order-2 flex items-center justify-center">
                  <img
                    src=${slide.image}
                    alt=${slide.title}
                    className="tiramisu-cutout-shadow w-[180px] sm:w-[270px] lg:w-[320px] h-auto object-contain select-none pointer-events-none transition-transform duration-700 hover:scale-105"
                    draggable="false"
                  />
                </div>
              </article>
            `
          )}
        </div>

        <!-- Webild-style Play/Pause + Animated Pill Controls -->
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            aria-label=${playing ? 'Pause highlights' : 'Play highlights'}
            onClick=${() => setPlaying((p) => !p)}
            className="w-12 h-12 rounded-full border border-[rgba(200,155,84,0.3)] bg-[#1E1410] text-[#C89B54] flex items-center justify-center hover:border-[#C89B54] transition-colors"
          >
            ${playing
              ? html`<svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>`
              : html`<svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>`}
          </button>

          <div className="h-12 px-4 rounded-full border border-[rgba(200,155,84,0.22)] bg-[#1E1410] flex items-center gap-2">
            ${slides.map(
              (s, idx) => html`
                <button
                  key=${s.tag}
                  type="button"
                  aria-label=${`Show highlight ${idx + 1}`}
                  onClick=${() => scrollToSlide(idx)}
                  className="py-2 px-0.5"
                >
                  <span
                    className=${`block h-2 rounded-full transition-all duration-500 ${
                      idx === active ? 'w-10 bg-[#C89B54]' : 'w-2 bg-[#FAF3E8]/30 hover:bg-[#FAF3E8]/60'
                    }`}
                  />
                </button>
              `
            )}
          </div>
        </div>
      </section>
    `;
  };
})();
