import { waLink, scrollToTop } from "../config";

export function FloatingControls({ showToTop }) {
  return (
    <>
      <a
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribinos por WhatsApp"
        className="fixed right-4 bottom-4 z-[90] grid h-[58px] w-[58px] place-items-center rounded-full bg-[#1f8a4c] text-[1.85rem] text-white no-underline shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-all duration-200 ease-smooth hover:scale-[1.08] hover:bg-[#18723e]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 animate-ping-soft rounded-full bg-[#1f8a4c]"
        />
        <i className="fa-brands fa-whatsapp" aria-hidden="true" />
      </a>

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Volver arriba"
        aria-hidden={!showToTop}
        tabIndex={showToTop ? 0 : -1}
        className={`fixed right-[21px] bottom-[5.4rem] z-[90] inline-grid h-[46px] w-[46px] place-items-center rounded-full border border-line bg-surface/92 text-[1.08rem] text-ink transition-all duration-300 ease-smooth hover:border-amber-light hover:text-amber-light ${
          showToTop
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-2.5 opacity-0"
        }`}
      >
        <i className="fa-solid fa-arrow-up" aria-hidden="true" />
      </button>
    </>
  );
}
