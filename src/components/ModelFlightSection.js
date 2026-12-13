window.Dolce = window.Dolce || {};

(function () {
  const { useEffect, useRef } = React;
  const html = htm.bind(React.createElement);

  /**
   * Persistent 3D Scroll-Flight Choreography modeled directly after Webild's FeaturesModelFlight:
   * Places [data-tiramisu] targets on alternating sides so TiramisuStage smoothly flies, turns,
   * and shifts editions across the screen as the user scrolls.
   */
  window.Dolce.ModelFlightSection = function ModelFlightSection() {
    const containerRef = useRef(null);

    const beats = [
      {
        id: 'flight-1',
        tag: '01 • Hand-Piped Crown',
        title: 'Turn every spoon into pure silk.',
        description:
          'Single-origin espresso mocha rosettes whipped fresh at dawn, resting on a dry veil of stone-ground 68% Valrhona dark cocoa.',
        side: 'right',
        pose: '{"rx":16,"ry":-68,"rz":-10,"scale":1.04,"light":0.95,"flavor":"classico"}',
      },
      {
        id: 'flight-2',
        tag: '02 • Venetian Zabaglione',
        title: 'Soft where it melts. Crisp where it grounds.',
        description:
          'Air-whipped Lombardy mascarpone suspended over Savoiardi sponge steeped 24 hours in cold-extracted Arabica—anchored by caramelized hazelnut biscuit.',
        side: 'left',
        pose: '{"rx":12,"ry":-158,"rz":10,"scale":1.06,"light":0.92,"flavor":"nocciola"}',
      },
      {
        id: 'flight-3',
        tag: '03 • Sicilian Emerald',
        title: 'Light on the palate. Unforgettable finish.',
        description:
          'Volcanic Bronte pistachio praline folded into chilled cream layers—zero stabilizers, zero preservatives, crafted in numbered micro-batches.',
        side: 'right',
        pose: '{"rx":28,"ry":-235,"rz":-7,"scale":1.02,"light":0.95,"flavor":"pistacchio"}',
      },
    ];

    useEffect(() => {
      if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
      const ctx = gsap.context(() => {
        beats.forEach((beat) => {
          gsap.fromTo(
            `.flight-copy-${beat.id}`,
            { opacity: 0, y: 36 },
            {
              opacity: 1,
              y: 0,
              duration: 0.75,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: `.flight-scene-${beat.id}`,
                start: 'top 68%',
                once: true,
              },
            }
          );
        });
      }, containerRef);

      return () => ctx.revert();
    }, []);

    return html`
      <section
        id="craft"
        ref=${containerRef}
        aria-label="3D Tiramisu Design Choreography"
        className="relative w-full overflow-x-clip bg-[#140D0A] text-[#FAF3E8]"
      >
        ${beats.map(
          (beat) => html`
            <div
              key=${beat.id}
              className=${`flight-scene-${beat.id} relative mx-auto flex h-svh lg:h-[92svh] max-w-6xl items-end pb-16 lg:items-center lg:pb-0 px-6 sm:px-10 lg:px-16`}
            >
              <!-- Persistent 3D Model Anchor Slot (Rendered by TiramisuStage) -->
              <div
                aria-hidden="true"
                data-tiramisu=${beat.pose}
                className=${`pointer-events-none absolute inset-x-6 bottom-[36%] top-20 lg:bottom-[15%] lg:top-[10%] lg:w-[54%] xl:w-[58%] ${
                  beat.side === 'right' ? 'lg:left-0 lg:right-auto' : 'lg:left-auto lg:right-0'
                }`}
              />

              <!-- Sticky Editorial Copy -->
              <div
                className=${`flight-copy-${beat.id} relative z-10 w-full text-center lg:w-[40%] lg:text-left ${
                  beat.side === 'right' ? 'lg:ml-auto' : 'lg:mr-auto'
                }`}
              >
                <span className="inline-block text-[10px] uppercase tracking-[0.28em] text-[#C89B54] font-semibold mb-3">
                  ${beat.tag}
                </span>
                <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.05] text-[#FAF3E8] mb-5">
                  ${beat.title}
                </h2>
                <p className="text-sm sm:text-base text-[#FAF3E8]/72 leading-relaxed max-w-md mx-auto lg:mx-0">
                  ${beat.description}
                </p>
              </div>
            </div>
          `
        )}
      </section>
    `;
  };
})();
