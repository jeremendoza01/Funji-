export const CONFIG = {
  whatsapp: "5492664175683",
  whatsappDisplay: "2664 175683",
  brand: "Fungi Concarán",
  tagline: "Flora · Funga · Fauna",
  instagramFungi: "https://www.instagram.com/fungi.concaran_adaptogenos/",
  instagramSimbiosis: "https://www.instagram.com/simbiosis.geo/",
};

export const DEFAULT_WA_MESSAGE = `¡Hola ${CONFIG.brand}! 🍄 Quería hacer una consulta sobre sus hongos y extractos.`;

export function waLink(text = DEFAULT_WA_MESSAGE) {
  return `https://wa.me/${CONFIG.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

export function openWhatsApp(text = DEFAULT_WA_MESSAGE) {
  window.open(waLink(text), "_blank", "noopener,noreferrer");
}

export function scrollToTop() {
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
}

export const NAV_ITEMS = [
  { id: "especies", label: "Especies" },
  { id: "cultivo", label: "Cultivo" },
  { id: "productos", label: "Catálogo" },
  { id: "taller", label: "Taller" },
  { id: "faq", label: "Preguntas" },
  { id: "contacto", label: "Contacto" },
];
