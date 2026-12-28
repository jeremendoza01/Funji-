import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CONFIG, NAV_ITEMS, scrollToTop } from "../config";

export function Header({
  isScrolled,
  activeSection,
  menuOpen,
  setMenuOpen,
  cartCount,
  bumpKey,
  onOpenCart,
}) {
  const menuBtnRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, setMenuOpen]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => {
      if (e.matches) setMenuOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [setMenuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-[100] h-[76px] bg-gradient-to-b from-bg/75 to-transparent">
      {/* Fondo glassmorphism al scrollear */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 bg-bg/88 backdrop-blur-md shadow-[0_1px_0_rgba(245,239,230,0.1)] transition-opacity duration-200 ease-ui-out ${
          isScrolled ? "opacity-100" : "opacity-0"
        }`}
      />

      <div className="mx-auto flex h-full w-[min(100%-2rem,1180px)] items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            closeMenu();
            scrollToTop();
          }}
          aria-label="Fungi Concarán, volver al inicio"
          className="inline-flex items-center gap-2.5 rounded-full no-underline transition-transform duration-[160ms] ease-ui-out active:scale-[0.97] lg:justify-self-start"
        >
          <img
            src="/images/logo-mark.jpg"
            alt=""
            width={48}
            height={48}
            className="h-[42px] w-[42px] shrink-0 rounded-full border-[1.5px] border-amber-light/45 bg-[#120f0b] object-cover sm:h-12 sm:w-12"
          />
          <span className="flex flex-col leading-[1.05]">
            <span className="font-brand text-[1.15rem] font-bold tracking-[-0.01em] text-ink sm:text-[1.32rem]">
              {CONFIG.brand}
            </span>
            <span className="mt-[0.18rem] font-mono text-[0.62rem] tracking-[0.16em] text-amber-light uppercase">
              {CONFIG.tagline}
            </span>
          </span>
        </a>

        {/* Menú móvil: una sola entrada de contenedor (sin stagger en ítems), salida más rápida */}
        <nav
          id="main-nav"
          aria-label="Principal"
          className={`max-lg:fixed max-lg:inset-x-0 max-lg:top-[76px] max-lg:bottom-0 max-lg:overflow-y-auto max-lg:bg-bg/98 max-lg:px-4 max-lg:pt-6 max-lg:pb-8 max-lg:transition-[opacity,transform,visibility] max-lg:ease-ui-out lg:justify-self-center ${
            menuOpen
              ? "max-lg:visible max-lg:translate-y-0 max-lg:opacity-100 max-lg:duration-[240ms]"
              : "max-lg:invisible max-lg:-translate-y-2 max-lg:opacity-0 max-lg:duration-[180ms] motion-reduce:max-lg:translate-y-0"
          }`}
        >
          <ul className="flex flex-col lg:flex-row lg:gap-[0.15rem]">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={closeMenu}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative block font-mono uppercase no-underline transition-[color,background-color] duration-150 ease-out max-lg:border-b max-lg:border-line max-lg:px-2 max-lg:py-[1.05rem] max-lg:text-center max-lg:text-base max-lg:tracking-[0.06em] lg:rounded-full lg:px-[0.8rem] lg:py-[0.55rem] lg:text-[0.8rem] lg:tracking-[0.06em] hover-fine:text-amber-light lg:hover-fine:bg-ink/[0.07] ${
                      isActive ? "text-amber-light" : "text-[#e4dbcd]"
                    }`}
                  >
                    {item.label}
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-dot"
                        aria-hidden="true"
                        transition={{ type: "spring", visualDuration: 0.34, bounce: 0.18 }}
                        className="absolute rounded-full bg-amber-light max-lg:top-1/2 max-lg:right-2 max-lg:h-2 max-lg:w-2 max-lg:-translate-y-1/2 lg:bottom-[2px] lg:left-1/2 lg:h-[5px] lg:w-[5px] lg:-translate-x-1/2"
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href="#contacto"
            onClick={closeMenu}
            className="mx-auto mt-7 flex min-h-12 w-full max-w-[340px] items-center justify-center gap-2.5 rounded-full border-[1.5px] border-transparent bg-amber px-6 py-3 text-center font-semibold tracking-[0.015em] text-on-accent no-underline transition-[transform,background-color,box-shadow] duration-[160ms] ease-ui-out hover-fine:-translate-y-0.5 hover-fine:bg-amber-light active:scale-[0.97] lg:hidden"
          >
            <i className="fa-brands fa-whatsapp" aria-hidden="true" /> Hacer una consulta
          </a>
        </nav>

        <div className="flex gap-2 lg:justify-self-end">
          <button
            type="button"
            onClick={onOpenCart}
            aria-controls="cart"
            aria-haspopup="dialog"
            aria-label={`Abrir mi consulta (${cartCount} producto${cartCount === 1 ? "" : "s"})`}
            className="relative inline-grid h-[46px] w-[46px] place-items-center rounded-full border border-line bg-bg/45 text-[1.08rem] text-ink transition-[transform,border-color,color] duration-[160ms] ease-ui-out hover-fine:border-amber-light hover-fine:text-amber-light active:scale-[0.95]"
          >
            <i className="fa-solid fa-basket-shopping" aria-hidden="true" />
            <AnimatePresence>
              {cartCount > 0 ? (
                <motion.span
                  key="cart-badge"
                  initial={{ scale: 0.72, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.72, opacity: 0 }}
                  transition={{ type: "spring", visualDuration: 0.26, bounce: 0.3 }}
                  className="absolute -top-1 -right-1 grid h-[22px] min-w-[22px] place-items-center rounded-full bg-amber-light px-1.5 text-[0.74rem] leading-none font-bold text-on-accent tabular-nums"
                >
                  <motion.span
                    key={`${cartCount}-${bumpKey}`}
                    initial={{ scale: 1.25 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", visualDuration: 0.24, bounce: 0.25 }}
                  >
                    {cartCount}
                  </motion.span>
                </motion.span>
              ) : null}
            </AnimatePresence>
          </button>

          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-controls="main-nav"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            className="relative inline-grid h-[46px] w-[46px] place-items-center rounded-full border border-line bg-bg/45 text-[1.08rem] text-ink transition-[transform,border-color,color] duration-[160ms] ease-ui-out hover-fine:border-amber-light hover-fine:text-amber-light active:scale-[0.95] lg:hidden"
          >
            <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
