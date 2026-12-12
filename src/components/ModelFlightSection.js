window.Dolce = window.Dolce || {};

(function () {
  const { useEffect, useRef } = React;
  const html = htm.bind(React.createElement);

  /**
   * 3D Scroll-Flight Scenes modeled after Webild's FeaturesModelFlight:
   * Three alternating editorial beats where the transparent 3D tiramisu slice turns,
   * rotates in perspective, and glides across left/right lanes as you scroll.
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
        image: 'assets/tiramisu-classico.png',
        glow: 'rgba(200, 155, 84, 0.28)',
        side: 'right',
        fromPose: { x: -40, y: 30, rotateY: -24, rotateX: 8, rotateZ: -10, scale: 0.88 },
        toPose: { x: 18, y: -18, rotateY: 16, rotateX: -4, rotateZ: 6, scale: 1.06 },
      },
      {
        id: 'flight-2',
        tag: '02 • Venetian Zabaglione',
        title: 'Soft where it melts. Crisp where it grounds.',
        description:
          'Air-whipped Lombardy mascarpone suspended over Savoiardi sponge steeped 24 hours in cold-extracted Arabica—anchored by caramelized biscuit.',
        image: 'assets/tiramisu-nocciola.png',
        glow: 'rgba(196, 124, 62, 0.28)',
        side: 'left',
        fromPose: { x: 40, y: 26, rotateY: 24, rotateX: 6, rotateZ: 10, scale: 0.9 },
        toPose: { x: -18, y: -16, rotateY: -18, rotateX: -5, rotateZ: -6, scale: 1.08 },
      },
      {
        id: 'flight-3',
        tag: '03 • Sicilian Emerald',
        title: 'Light on the palate. Unforgettable finish.',
        description:
          'Volcanic Bronte pistachio praline folded into chilled cream layers—zero stabilizers, zero preservatives, crafted in numbered micro-batches.',
        image: 'assets/tiramisu-pistacchio.png',
        glow: 'rgba(130, 175, 92, 0.24)',
        side: 'right',
        fromPose: { x: -34, y: 28, rotateY: -20, rotateX: 10, rotateZ: -8, scale: 0.9 },
        toPose: { x: 14, y: -20, rotateY: 18, rotateX: -6, rotateZ: 7, scale: 1.06 },
      },
    ];

    useEffect(() => {
      if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
      const ctx = gsap.context(() => {
        beats.forEach((beat) => {
          const wrap = `.flight-scene-${beat.id}`;
          const model = `.flight-model-${beat.id}`;
          const copy = `.flight-copy-${beat.id}`;

          gsap.fromTo(model, beat.fromPose, {
            ...beat.toPose,
            ease: 'none',
            scrollTrigger: {
              trigger: wrap,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          });

          gsap.fromTo(
            copy,
            { opacity: 0, y: 40 },
            {
              opacity: 1,
              y: 0,
              duration: 0.85,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: wrap,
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
        ref=${containerRef}
        aria-label="3D Craft Choreography"
        className="relative w-full overflow-x-clip bg-[#140D0A] text-[#FAF3E8]"
      >
        ${beats.map(
          (beat) => html`
            <div
              key=${beat.id}
              className=${`flight-scene-${beat.id} relative mx-auto max-w-6xl min-h-[82vh] lg:min-h-[88vh] px-6 sm:px-10 lg:px-16 py-16 flex flex-col lg:flex-row items-center justify-between gap-10`}
            >
              <!-- 3D Gliding Product Stage -->
              <div
                className=${`relative w-full lg:w-[55%] flex items-center justify-center ${
                  beat.side === 'left' ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] rounded-full"
                  style=${{
                    background: `radial-gradient(circle, ${beat.glow} 0%, transparent 68%)`,
                    filter: 'blur(26px)',
                  }}
                />
                <div
                  className=${`flight-model-${beat.id} will-change-transform`}
                  style=${{ transformStyle: 'preserve-3d', perspective: '1200px' }}
                >
                  <div className="animate-dolce-float">
                    <img
                      src=${beat.image}
                      alt=${beat.title}
                      className="tiramisu-cutout-shadow w-[260px] sm:w-[370px] lg:w-[440px] h-auto select-none pointer-events-none"
                      draggable="false"
                    />
                  </div>
                </div>
              </div>

              <!-- Sticky Editorial Copy -->
              <div
                className=${`flight-copy-${beat.id} relative z-10 w-full lg:w-[42%] text-center lg:text-left ${
                  beat.side === 'left' ? 'lg:order-1' : 'lg:order-2'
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
