window.Dolce = window.Dolce || {};

(function () {
  const { useState, useEffect } = React;
  const html = htm.bind(React.createElement);

  window.Dolce.Navbar = function Navbar({ cartCount, onOpenCart, onNavigate }) {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
      const onScroll = () => {
        setScrolled(window.scrollY > 40);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const navLinks = [
      { label: 'Craft', target: '#craft' },
      { label: 'Layers', target: '#anatomy' },
      { label: 'Flavors', target: '#flavors' },
      { label: 'Story', target: '#ritual' },
    ];

    return html`
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 pt-4 sm:pt-5 pointer-events-none">
        <nav
          className=${`pointer-events-auto mx-auto max-w-6xl rounded-full px-5 sm:px-7 py-3 flex items-center justify-between transition-all duration-500 ${
            scrolled
              ? 'glass-patisserie shadow-[0_14px_40px_rgba(0,0,0,0.55)]'
              : 'bg-[rgba(20,13,10,0.38)] backdrop-blur-md border border-[rgba(200,155,84,0.18)]'
          }`}
        >
          <!-- Brand Wordmark -->
          <a
            href="#hero"
            onClick=${(e) => {
              e.preventDefault();
              onNavigate('#hero');
            }}
            className="flex items-center gap-2.5 group"
          >
            <span className="w-2 h-2 rounded-full bg-[#C89B54] shadow-[0_0_10px_rgba(200,155,84,0.8)] transition-transform duration-300 group-hover:scale-125" />
            <span className="font-editorial text-xl sm:text-2xl font-semibold tracking-[0.26em] text-[#FAF3E8]">
              DOLCE
            </span>
          </a>

          <!-- Center Links -->
          <div className="hidden md:flex items-center gap-8">
            ${navLinks.map(
              (link) => html`
                <a
                  key=${link.target}
                  href=${link.target}
                  onClick=${(e) => {
                    e.preventDefault();
                    onNavigate(link.target);
                  }}
                  className="text-xs uppercase tracking-[0.22em] text-[#FAF3E8]/75 hover:text-[#C89B54] transition-colors duration-300 font-medium"
                >
                  ${link.label}
                </a>
              `
            )}
          </div>

          <!-- CTA + Cart Badge -->
          <div className="flex items-center gap-2">
            ${cartCount > 0 &&
            html`<button
              type="button"
              onClick=${onOpenCart}
              title="View Tasting Box"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-[rgba(200,155,84,0.35)] bg-[#140D0A]/80 text-[#C89B54] hover:border-[#C89B54] text-[11px] font-semibold tracking-wider transition-colors"
            >
              <span>Box</span>
              <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#C89B54] text-[#140D0A] text-[10px] font-bold">
                ${cartCount}
              </span>
            </button>`}
            <button
              type="button"
              onClick=${() => onNavigate('#order')}
              className="bg-brushed-gold text-[#140D0A] text-xs font-semibold uppercase tracking-[0.16em] px-4 sm:px-5 py-2.5 rounded-full shadow-[0_6px_24px_rgba(200,155,84,0.32)] transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              Order Now
            </button>
          </div>
        </nav>
      </header>
    `;
  };
})();
