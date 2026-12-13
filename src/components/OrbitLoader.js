window.Dolce = window.Dolce || {};

(function () {
  const { useState, useEffect } = React;
  const html = htm.bind(React.createElement);

  /**
   * Minimalist Orbit Loader modeled after Webild's LoaderMarkOrbit.
   * Stays visible briefly until fonts + 3D binary mesh are loaded (with safety timeout).
   */
  window.Dolce.OrbitLoader = function OrbitLoader({ meshReady = false }) {
    const [visible, setVisible] = useState(true);
    const [fading, setFading] = useState(false);
    const [minTimeElapsed, setMinTimeElapsed] = useState(false);

    useEffect(() => {
      const minTimer = setTimeout(() => setMinTimeElapsed(true), 550);
      const maxTimer = setTimeout(() => {
        setFading(true);
        setTimeout(() => setVisible(false), 420);
      }, 4500);
      return () => {
        clearTimeout(minTimer);
        clearTimeout(maxTimer);
      };
    }, []);

    useEffect(() => {
      if (meshReady && minTimeElapsed && !fading) {
        setFading(true);
        const t = setTimeout(() => setVisible(false), 420);
        return () => clearTimeout(t);
      }
    }, [meshReady, minTimeElapsed, fading]);

    if (!visible) return null;

    return html`
      <div
        role="status"
        aria-label="Loading DOLCE Patisserie"
        className=${`fixed inset-0 z-[100] flex items-center justify-center bg-[#140D0A] transition-opacity duration-500 ${
          fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <div className="relative flex items-center justify-center w-52 h-52 sm:w-64 sm:h-64">
          <svg
            aria-hidden="true"
            viewBox="0 0 363 363"
            fill="none"
            className="absolute inset-0 w-full h-full animate-spin"
            style=${{ animationDuration: '3.4s' }}
          >
            <defs>
              <linearGradient
                id="dolce-loader-orbit"
                x1="209.456"
                y1="333.472"
                x2="48.035"
                y2="333.472"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#C89B54" stopOpacity="0" />
                <stop offset="1" stopColor="#C89B54" />
              </linearGradient>
            </defs>
            <circle cx="181.5" cy="181.5" r="180" stroke="#C89B54" strokeOpacity="0.14" strokeWidth="1" />
            <path
              d="M209.456 360.864C179.949 365.44 149.771 362.637 121.608 352.706C93.4442 342.775 68.1699 326.024 48.0352 303.944"
              stroke="url(#dolce-loader-orbit)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <div className="text-center">
            <span className="font-editorial text-3xl sm:text-4xl font-semibold tracking-[0.28em] text-[#FAF3E8] block">
              DOLCE
            </span>
            <span className="text-[9px] uppercase tracking-[0.34em] text-[#C89B54] mt-1.5 block">
              Loading 3D Atelier
            </span>
          </div>
        </div>
      </div>
    `;
  };
})();
