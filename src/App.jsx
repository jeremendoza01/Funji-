import { useState, useEffect, useCallback, useRef } from "react";
import { useCart } from "./hooks/useCart";
import { useActiveSection } from "./hooks/useActiveSection";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Ticker } from "./components/Ticker";
import { AboutSection } from "./components/AboutSection";
import { SpeciesSection } from "./components/SpeciesSection";
import { CultivoSection } from "./components/CultivoSection";
import { CatalogSection } from "./components/CatalogSection";
import { TallerSection } from "./components/TallerSection";
import { HowToBuySection } from "./components/HowToBuySection";
import { FaqSection } from "./components/FaqSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { FloatingControls } from "./components/FloatingControls";
import { CartDrawer } from "./components/CartDrawer";
import { LightboxModal } from "./components/LightboxModal";
import { Toast } from "./components/Toast";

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
  const [lightboxImage, setLightboxImage] = useState(null);
  const [toast, setToast] = useState({ visible: false, message: "", icon: "fa-circle-check" });

  const toastTimerRef = useRef(null);

  const showToast = useCallback((message, icon = "fa-circle-check") => {
    setToast({ visible: true, message, icon });
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2600);
  }, []);

  useEffect(() => () => clearTimeout(toastTimerRef.current), []);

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
    const locked = menuOpen || cartOpen || Boolean(lightboxImage);
    document.body.classList.toggle("overflow-hidden", locked);
    return () => document.body.classList.remove("overflow-hidden");
  }, [menuOpen, cartOpen, lightboxImage]);

  const handleOpenCart = useCallback(() => {
    pauseAllVideos();
    setCartOpen(true);
  }, []);

  const handleOpenLightbox = useCallback((img) => {
    pauseAllVideos();
    setLightboxImage(img);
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

  return (
    <>
      <div id="top" />
      <a
        href="#main"
        className="fixed -top-20 left-4 z-[1000] rounded-[12px] bg-amber-light px-[1.1rem] py-3 font-bold text-on-accent no-underline transition-[top] duration-200 focus:top-4"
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
        <TallerSection onOpenLightbox={handleOpenLightbox} />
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
        onClear={clearCart}
        formatCartText={formatCartText}
      />

      <LightboxModal
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />

      <Toast toast={toast} />
    </>
  );
}
