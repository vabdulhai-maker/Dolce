window.Dolce = window.Dolce || {};

(function () {
  const { useState } = React;
  const html = htm.bind(React.createElement);

  window.Dolce.Footer = function Footer() {
    const [email, setEmail] = useState('');
    const [joined, setJoined] = useState(false);

    const handleSubmit = (e) => {
      e.preventDefault();
      if (!email.trim()) return;
      setJoined(true);
      setEmail('');
    };

    return html`
      <footer className="relative w-full bg-[#0F0907] text-[#FAF3E8] pt-20 pb-8 px-6 sm:px-10 lg:px-16 overflow-hidden border-t border-[rgba(200,155,84,0.16)]">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-[rgba(200,155,84,0.16)]">
            <!-- Brand & Newsletter -->
            <div className="md:col-span-6 space-y-5">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#C89B54]">
                Join the Tasting Club
              </p>
              <h3 className="font-editorial text-3xl sm:text-4xl font-semibold leading-tight">
                Private batch releases & seasonal single-origin editions.
              </h3>
              <form onSubmit=${handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md pt-2">
                <input
                  type="email"
                  required
                  value=${email}
                  onInput=${(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 rounded-full bg-[#1C120E] border border-[rgba(200,155,84,0.28)] px-5 py-3 text-sm text-[#FAF3E8] placeholder-[#FAF3E8]/35 focus:outline-none focus:border-[#C89B54]"
                />
                <button
                  type="submit"
                  className="bg-brushed-gold text-[#140D0A] text-xs font-semibold uppercase tracking-[0.18em] px-6 py-3.5 rounded-full shrink-0"
                >
                  ${joined ? 'Welcome ✓' : 'Join Club'}
                </button>
              </form>
            </div>

            <!-- Patisserie Hours -->
            <div className="md:col-span-3 space-y-3 text-sm">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#C89B54] font-semibold">
                Atelier Hours
              </p>
              <p className="text-[#FAF3E8]/75">Via Brera 28, Milano</p>
              <p className="text-[#FAF3E8]/60 text-xs leading-relaxed">
                Tue – Fri: 09:00 – 21:00<br />
                Sat – Sun: 09:30 – 22:30<br />
                Monday: Closed for Roast Calibration
              </p>
            </div>

            <!-- Social & Direct -->
            <div className="md:col-span-3 space-y-3 text-sm">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#C89B54] font-semibold">
                Connect
              </p>
              <ul className="space-y-2 text-[#FAF3E8]/75 text-xs">
                <li>
                  <a href="#order" className="hover:text-[#C89B54] transition-colors">
                    Instagram • @dolce.milano
                  </a>
                </li>
                <li>
                  <a href="#order" className="hover:text-[#C89B54] transition-colors">
                    Private Events & Catering
                  </a>
                </li>
                <li>
                  <a href="#order" className="hover:text-[#C89B54] transition-colors">
                    Concierge • atelier@dolce.it
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <!-- Legal Row -->
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 text-[11px] text-[#FAF3E8]/42">
            <span>© 2026 DOLCE Patisserie Milano. Crafted fresh every morning.</span>
            <div className="flex gap-6">
              <a href="#hero" className="hover:text-[#C89B54] transition-colors">Privacy</a>
              <a href="#hero" className="hover:text-[#C89B54] transition-colors">Allergens</a>
              <a href="#hero" className="hover:text-[#C89B54] transition-colors">Cold-Chain Terms</a>
            </div>
          </div>
        </div>

        <!-- Oversized Subtle DOLCE Watermark -->
        <div
          aria-hidden="true"
          className="pointer-events-none select-none w-full text-center overflow-hidden -mb-6 sm:-mb-12"
        >
          <span
            className="font-editorial font-bold uppercase tracking-[0.2em] text-[#FAF3E8]/[0.045] leading-none block"
            style=${{ fontSize: 'clamp(5rem, 22vw, 22rem)' }}
          >
            DOLCE
          </span>
        </div>
      </footer>
    `;
  };
})();
