import { useState, useEffect, useCallback, useRef } from "react";
import { MotionConfig } from "motion/react";
import { useCart } from "./hooks/useCart";
import { useActiveSection } from "./hooks/useActiveSection";
import { ScrollProgress } from "./components/ScrollProgress";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Ticker } from "./components/Ticker";
import { AboutSection } from "./components/AboutSection";
import { SpeciesSection } from "./components/SpeciesSection";
import { CultivoSection } from "./components/CultivoSection";
import { CatalogSection } from "./components/CatalogSection";
import { HowToBuySection } from "./components/HowToBuySection";
import { FaqSection } from "./components/FaqSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { FloatingControls } from "./components/FloatingControls";
import { CartDrawer } from "./components/CartDrawer";
import { LightboxModal } from "./components/LightboxModal";
import { Toast } from "./components/Toast";

const TOAST_DURATION_MS = 2600;

function pauseAllVideos() {
  document.querySelectorAll("video").forEach((v) => {
    if (!v.paused) v.pause();
  });
}

export default function App() {
  const {
    items,
    totalCount,
    itemIds,
    bumpKey,
    addItem,
    updateQty,
    removeItem,
    clearCart,
    formatCartText,
  } = useCart();

  const activeSection = useActiveSection();

  const [isScrolled, setIsScrolled] = useState(false);
  const [showToTop, setShowToTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [lightboxMedia, setLightboxMedia] = useState(null);
  const [toast, setToast] = useState({ id: 0, visible: false, message: "", icon: "fa-circle-check" });

  // Sonner principle: pausar el timer del toast en hover o si la pestaña queda oculta
  const toastTimerRef = useRef(null);
  const toastDeadlineRef = useRef(0);
  const toastRemainingRef = useRef(TOAST_DURATION_MS);
  const toastVisibleRef = useRef(false);

  const dismissToast = useCallback(() => {
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = null;
    toastVisibleRef.current = false;
    setToast((prev) => ({ ...prev, visible: false }));
  }, []);

  const scheduleToastDismiss = useCallback((ms) => {
    clearTimeout(toastTimerRef.current);
    toastDeadlineRef.current = Date.now() + ms;
    toastRemainingRef.current = ms;
    toastTimerRef.current = setTimeout(() => {
      toastVisibleRef.current = false;
      setToast((prev) => ({ ...prev, visible: false }));
    }, ms);
  }, []);

  const pauseToast = useCallback(() => {
    if (!toastTimerRef.current) return;
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = null;
    toastRemainingRef.current = Math.max(400, toastDeadlineRef.current - Date.now());
  }, []);

  const resumeToast = useCallback(() => {
    if (toastVisibleRef.current && !toastTimerRef.current) {
      scheduleToastDismiss(toastRemainingRef.current);
    }
  }, [scheduleToastDismiss]);

  const showToast = useCallback(
    (message, icon = "fa-circle-check") => {
      toastVisibleRef.current = true;
      setToast((prev) => ({ id: prev.id + 1, visible: true, message, icon }));
      scheduleToastDismiss(TOAST_DURATION_MS);
    },
    [scheduleToastDismiss]
  );

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) pauseToast();
      else resumeToast();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      clearTimeout(toastTimerRef.current);
    };
  }, [pauseToast, resumeToast]);

  // Scroll listener con estados booleanos derivados para evitar re-renders innecesarios
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled((prev) => (prev === (y > 40) ? prev : y > 40));
      setShowToTop((prev) => (prev === (y > 700) ? prev : y > 700));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Bloqueo de scroll del body cuando hay menú móvil o diálogos abiertos
  useEffect(() => {
    const locked = menuOpen || cartOpen || Boolean(lightboxMedia);
    document.body.classList.toggle("overflow-hidden", locked);
    return () => document.body.classList.remove("overflow-hidden");
  }, [menuOpen, cartOpen, lightboxMedia]);

  const handleOpenCart = useCallback(() => {
    pauseAllVideos();
    setCartOpen(true);
  }, []);

  const handleOpenLightbox = useCallback((media) => {
    pauseAllVideos();
    setLightboxMedia(media);
  }, []);

  const handleAddOrOpen = useCallback(
    (product) => {
      if (itemIds.has(product.id)) {
        pauseAllVideos();
        setCartOpen(true);
        return;
      }
      addItem(product);
      showToast("Agregado a tu consulta");
    },
    [itemIds, addItem, showToast]
  );

  const handleRemoveItem = useCallback(
    (id) => {
      removeItem(id);
      showToast("Producto quitado", "fa-trash-can");
    },
    [removeItem, showToast]
  );

  const handleClearCart = useCallback(() => {
    clearCart();
    showToast("Lista vaciada", "fa-trash-can");
  }, [clearCart, showToast]);

  return (
    <MotionConfig reducedMotion="user" transition={{ ease: [0.23, 1, 0.32, 1] }}>
      <div id="top" />
      <ScrollProgress />

      <a
        href="#main"
        className="fixed -top-20 left-4 z-[1000] rounded-[12px] bg-amber-light px-[1.1rem] py-3 font-bold text-on-accent no-underline transition-[top] duration-200 ease-ui-out focus:top-4"
      >
        Saltar al contenido
      </a>

      <Header
        isScrolled={isScrolled}
        activeSection={activeSection}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        cartCount={totalCount}
        bumpKey={bumpKey}
        onOpenCart={handleOpenCart}
      />

      <main id="main">
        <Hero />
        <Ticker />
        <AboutSection />
        <SpeciesSection />
        <CultivoSection />
        <CatalogSection
          itemIds={itemIds}
          onAddOrOpen={handleAddOrOpen}
          onOpenLightbox={handleOpenLightbox}
        />
        <HowToBuySection
          cartCount={totalCount}
          bumpKey={bumpKey}
          onOpenCart={handleOpenCart}
        />
        <FaqSection />
        <ContactSection cartCount={totalCount} formatCartText={formatCartText} />
      </main>

      <Footer />
      <FloatingControls showToTop={showToTop} />

      <CartDrawer
        open={cartOpen}
        items={items}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateQty}
        onRemove={handleRemoveItem}
        onClear={handleClearCart}
        formatCartText={formatCartText}
      />

      <LightboxModal
        media={lightboxMedia}
        onClose={() => setLightboxMedia(null)}
      />

      <Toast
        toast={toast}
        onPause={pauseToast}
        onResume={resumeToast}
        onDismiss={dismissToast}
      />
    </MotionConfig>
  );
}
