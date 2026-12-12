window.Dolce = window.Dolce || {};

(function () {
  const { useEffect, useRef } = React;
  const html = htm.bind(React.createElement);

  window.Dolce.SensoryRitualSection = function SensoryRitualSection() {
    const sectionRef = useRef(null);

    useEffect(() => {
      if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
      const ctx = gsap.context(() => {
        gsap.utils.toArray('.ritual-parallax-img').forEach((img, idx) => {
          gsap.fromTo(
            img,
            { yPercent: -10, scale: 1.12 },
            {
              yPercent: 10,
              scale: 1.04,
              ease: 'none',
              scrollTrigger: {
                trigger: img.closest('.ritual-frame'),
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        });
      }, sectionRef);
      return () => ctx.revert();
    }, []);

    const frames = [
      {
        src: 'assets/ritual-cocoa.jpg',
        alt: 'Valrhona cocoa powder cascading in golden studio light',
        caption: '01 • The Veil',
        detail: 'Stone-ground cocoa sifted through warm golden air.',
        offsetClass: 'md:translate-y-0',
      },
      {
        src: 'assets/ritual-espresso.jpg',
        alt: 'Rich single-origin Italian espresso pouring with golden crema',
        caption: '02 • The Steep',
        detail: '24-hour cold-extracted Arabica crema.',
        offsetClass: 'md:translate-y-12',
      },
      {
        src: 'assets/ritual-spoon.jpg',
        alt: 'Brushed gold spoon slicing into creamy mascarpone tiramisu layers',
        caption: '03 • The First Spoon',
        detail: 'Velvety mascarpone yielding beneath brushed brass.',
        offsetClass: 'md:translate-y-4',
      },
    ];

    return html`
      <section
        id="ritual"
        ref=${sectionRef}
        className="relative w-full py-28 sm:py-36 px-6 sm:px-10 lg:px-16 overflow-hidden"
        style=${{
          background: 'linear-gradient(180deg, #140D0A 0%, #0D0806 50%, #140D0A 100%)',
        }}
      >
        <div className="max-w-6xl mx-auto">
          <!-- Editorial Quote Hero -->
          <div className="text-center max-w-4xl mx-auto mb-16 sm:mb-24">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#C89B54] mb-5">
              05 • Sensory & Ritual
            </p>
            <h2 className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-medium italic text-[#FAF3E8] leading-[1.06]">
              “Not just dessert. <br />
              <span className="not-italic font-semibold text-gold-gradient">A slow Italian ritual.”</span>
            </h2>
          </div>

          <!-- Parallax 3-Panel Editorial Triptych -->
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 pb-8">
            ${frames.map(
              (frame) => html`
                <figure key=${frame.caption} className=${`ritual-frame group relative ${frame.offsetClass}`}>
                  <div className="relative aspect-[3/4] w-full rounded-3xl overflow-hidden border border-[rgba(200,155,84,0.22)] shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
                    <img
                      src=${frame.src}
                      alt=${frame.alt}
                      className="ritual-parallax-img w-full h-[116%] object-cover -mt-[8%] will-change-transform transition-opacity duration-500"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#140D0A] via-[#140D0A]/15 to-transparent opacity-85"
                    />
                    <figcaption className="absolute bottom-0 left-0 right-0 p-6">
                      <span className="block text-[10px] uppercase tracking-[0.26em] text-[#C89B54] mb-1.5 font-semibold">
                        ${frame.caption}
                      </span>
                      <p className="font-editorial text-xl text-[#FAF3E8] leading-snug">
                        ${frame.detail}
                      </p>
                    </figcaption>
                  </div>
                </figure>
              `
            )}
          </div>
        </div>
      </section>
    `;
  };
})();
