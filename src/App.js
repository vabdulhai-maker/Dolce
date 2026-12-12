window.Dolce = window.Dolce || {};

(function () {
  const { useState, useEffect, useRef } = React;
  const html = htm.bind(React.createElement);

  function App() {
    const [selectedFlavorId, setSelectedFlavorId] = useState('classico');
    const [cartItems, setCartItems] = useState([]);
    const [cartOpen, setCartOpen] = useState(false);
    const [introReady, setIntroReady] = useState(false);
    const lenisRef = useRef(null);

    useEffect(() => {
      if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
      }

      if (typeof Lenis !== 'undefined') {
        const lenis = new Lenis({
          duration: 1.25,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        });
        lenisRef.current = lenis;

        if (typeof ScrollTrigger !== 'undefined') {
          lenis.on('scroll', ScrollTrigger.update);
          gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
          });
          gsap.ticker.lagSmoothing(0);
        } else {
          const raf = (time) => {
            lenis.raf(time);
            requestAnimationFrame(raf);
          };
          requestAnimationFrame(raf);
        }

        return () => {
          lenis.destroy();
        };
      }
    }, []);

    const handleNavigate = (targetSelector) => {
      const el = document.querySelector(targetSelector);
      if (!el) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el, { offset: 0 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    };

    const handleReserveFlavor = (flavorId) => {
      setSelectedFlavorId(flavorId);
      handleNavigate('#order');
    };

    const handleAddToCart = ({ box, flavor, unitPrice }) => {
      const key = `${box.id}-${flavor.id}`;
      setCartItems((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
        }
        return [...prev, { key, box, flavor, unitPrice, qty: 1 }];
      });
      setCartOpen(true);
    };

    const handleRemoveItem = (key) => {
      setCartItems((prev) => prev.filter((i) => i.key !== key));
    };

    const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

    const {
      OrbitLoader,
      Navbar,
      HeroSection,
      ModelFlightSection,
      AnatomySection,
      HighlightRailSection,
      AromaRingSection,
      CraftBentoSection,
      FlavorEditionsSection,
      SensoryRitualSection,
      ReviewsSection,
      TastingConfigurator,
      CartDrawer,
      Footer,
    } = window.Dolce;

    return html`
      <div className="min-h-screen w-full bg-[#140D0A] text-[#FAF3E8] selection:bg-[#C89B54] selection:text-[#140D0A]">
        <${OrbitLoader} onComplete=${() => setIntroReady(true)} />

        <${Navbar}
          cartCount=${totalCount}
          onOpenCart=${() => setCartOpen(true)}
          onNavigate=${handleNavigate}
        />

        <main>
          <${HeroSection}
            introReady=${introReady}
            onScrollToAnatomy=${() => handleNavigate('#anatomy')}
            onNavigate=${handleNavigate}
          />
          <${ModelFlightSection} />
          <${AnatomySection} />
          <${HighlightRailSection} />
          <${AromaRingSection} />
          <${CraftBentoSection} />
          <${FlavorEditionsSection}
            selectedFlavorId=${selectedFlavorId}
            onSelectFlavor=${setSelectedFlavorId}
            onReserveFlavor=${handleReserveFlavor}
          />
          <${SensoryRitualSection} />
          <${ReviewsSection} />
          <${TastingConfigurator}
            selectedFlavorId=${selectedFlavorId}
            onSelectFlavor=${setSelectedFlavorId}
            onAddToCart=${handleAddToCart}
          />
        </main>

        <${Footer} />

        <${CartDrawer}
          isOpen=${cartOpen}
          onClose=${() => setCartOpen(false)}
          items=${cartItems}
          onRemoveItem=${handleRemoveItem}
          onClearCart=${() => setCartItems([])}
        />
      </div>
    `;
  }

  const rootEl = document.getElementById('root');
  if (rootEl) {
    ReactDOM.createRoot(rootEl).render(html`<${App} />`);
  }
})();
