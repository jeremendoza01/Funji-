import { useState, useMemo } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from "motion/react";
import { PRODUCT_FILTERS, PRODUCTS, FITOTERAPIA_VARIANTS } from "../data/products";
import { Reveal } from "./Reveal";

const CATEGORY_COUNTS = PRODUCTS.reduce(
  (acc, p) => {
    acc.all += 1;
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  },
  { all: 0 }
);

function ProductCard({
  product,
  inCart,
  activeId,
  activeName,
  selectedVariantId,
  onSelectVariant,
  onAddOrOpen,
  onOpenLightbox,
}) {
  const reduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotBg = useMotionTemplate`radial-gradient(300px circle at ${mouseX}px ${mouseY}px, rgba(234, 176, 99, 0.11), transparent 72%)`;

  const handlePointerMove = (e) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const isVariantProduct = Boolean(product.variants);

  return (
    <article
      onPointerMove={handlePointerMove}
      className="group relative flex h-full w-full flex-col overflow-hidden rounded-[20px] border border-line bg-surface transition-[transform,border-color,box-shadow] duration-[220ms] ease-ui-out hover-fine:-translate-y-1.5 hover-fine:border-amber-light/45 hover-fine:shadow-card"
    >
      {/* Brillo reactivo al cursor estilo motion.dev (solo mouse, sin re-renders) */}
      {!reduceMotion ? (
        <motion.div
          aria-hidden="true"
          style={{ background: spotBg }}
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-200 ease-ui-out group-hover-fine:opacity-100"
        />
      ) : null}

      <div className="relative aspect-[4/3] overflow-hidden bg-surface-2">
        <img
          src={product.image}
          alt={product.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 ease-ui-out group-hover-fine:scale-105"
        />
        <span
          className={`absolute top-[0.85rem] left-[0.85rem] z-20 inline-flex items-center rounded-full border border-current bg-bg/82 px-[0.78rem] py-[0.36rem] font-mono text-[0.7rem] leading-none font-semibold tracking-[0.08em] uppercase backdrop-blur-[6px] ${product.tagClass}`}
        >
          {product.tag}
        </span>
        {product.video ? (
          <button
            type="button"
            onClick={() =>
              onOpenLightbox({
                type: "video",
                src: product.video.src,
                poster: product.video.poster,
                caption: product.video.caption,
              })
            }
            aria-label={product.video.label}
            className="absolute right-[0.85rem] bottom-[0.85rem] z-20 inline-flex items-center gap-1.5 rounded-full border border-ink/25 bg-bg/82 px-3 py-[0.4rem] font-mono text-[0.72rem] leading-none font-semibold text-ink backdrop-blur-[6px] transition-[transform,border-color,color] duration-[160ms] ease-ui-out hover-fine:border-amber-light hover-fine:text-amber-light active:scale-[0.96]"
          >
            <i className="fa-solid fa-play text-[0.68rem] text-amber-light" aria-hidden="true" />
            Ver video
          </button>
        ) : null}
      </div>

      <div className="relative z-20 flex flex-1 flex-col gap-3 p-[1.35rem]">
        <p className="font-mono text-[0.73rem] tracking-[0.09em] text-muted uppercase">
          {product.kicker}
        </p>
        <h3 className="font-brand text-[1.3rem]">{product.title}</h3>
        <p className={`-mt-[0.35rem] text-[0.96rem] font-semibold ${product.ratioClass}`}>
          {product.ratio}
        </p>

        {product.meters ? (
          <div
            role="img"
            aria-label={product.meterLabel}
            className="grid gap-[0.4rem] font-mono text-[0.73rem] text-muted"
          >
            {product.meters.map((m, idx) => (
              <div key={m.label} className="grid grid-cols-[3.4rem_1fr] items-center gap-2.5">
                <span>{m.label}</span>
                <span className="h-[6px] overflow-hidden rounded-full bg-ink/[0.09]">
                  <motion.span
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{
                      duration: 0.65,
                      delay: idx * 0.09,
                      ease: [0.23, 1, 0.32, 1],
                    }}
                    className={`block h-full origin-left rounded-full ${m.barClass}`}
                    style={{ width: m.value }}
                  />
                </span>
              </div>
            ))}
          </div>
        ) : null}

        <ul className="flex flex-wrap gap-[0.4rem]">
          {product.specs.map((spec) => (
            <li
              key={spec.text}
              className="inline-flex items-center gap-[0.4rem] rounded-full border border-line bg-surface-2 px-[0.7rem] py-[0.3rem] text-[0.81rem] text-[#ded6c9]"
            >
              <i className={`${spec.icon} text-amber-light`} aria-hidden="true" />
              {spec.text}
            </li>
          ))}
        </ul>

        <p className="text-[0.95rem] text-muted">{product.desc}</p>

        {isVariantProduct ? (
          <div className="mt-[0.15rem]">
            <label className="sr-only" htmlFor="select-fitoterapia">
              Elegir variedad de fitoterapia
            </label>
            <select
              id="select-fitoterapia"
              value={selectedVariantId}
              onChange={(e) => onSelectVariant(e.target.value)}
              className="select-chevron min-h-[44px] w-full cursor-pointer rounded-[12px] border-[1.5px] border-ink/16 bg-bg py-2 pr-[2.4rem] pl-[0.85rem] text-[0.9rem] text-ink transition-[border-color,box-shadow] duration-[180ms] ease-ui-out hover-fine:border-ink/32 focus:border-amber focus:shadow-[0_0_0_4px_rgba(212,140,62,0.24)] focus:outline-none"
            >
              {product.variants.map((v) => (
                <option key={v.id} value={v.id} className="bg-surface text-ink">
                  {v.label}
                </option>
              ))}
            </select>
          </div>
        ) : null}

        <div className="mt-auto grid gap-[0.55rem] pt-2.5">
          {product.video ? (
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  type: "video",
                  src: product.video.src,
                  poster: product.video.poster,
                  caption: product.video.caption,
                })
              }
              className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full border-[1.5px] border-ink/35 bg-bg/35 px-6 py-3 text-center font-semibold tracking-[0.015em] text-ink transition-[transform,border-color,color] duration-[160ms] ease-ui-out hover-fine:-translate-y-0.5 hover-fine:border-amber-light hover-fine:text-amber-light active:scale-[0.97]"
            >
              <i className={product.video.icon} aria-hidden="true" /> {product.video.label}
            </button>
          ) : null}

          {product.lightbox ? (
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  type: "image",
                  src: product.lightbox.src,
                  alt: product.lightbox.alt,
                  caption: product.lightbox.caption,
                })
              }
              className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full border-[1.5px] border-ink/35 bg-bg/35 px-6 py-3 text-center font-semibold tracking-[0.015em] text-ink transition-[transform,border-color,color] duration-[160ms] ease-ui-out hover-fine:-translate-y-0.5 hover-fine:border-amber-light hover-fine:text-amber-light active:scale-[0.97]"
            >
              <i className={product.lightbox.icon} aria-hidden="true" /> {product.lightbox.label}
            </button>
          ) : null}

          <button
            type="button"
            aria-pressed={inCart}
            onClick={() =>
              onAddOrOpen({
                id: activeId,
                name: activeName,
                img: product.image,
              })
            }
            className={`inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full border-[1.5px] px-6 py-3 text-center font-semibold tracking-[0.015em] transition-[transform,background-color,color,border-color,box-shadow] duration-[160ms] ease-ui-out active:scale-[0.97] ${
              inCart
                ? "border-moss bg-moss/16 text-moss-light hover-fine:-translate-y-0.5 hover-fine:bg-moss/25"
                : "border-transparent bg-amber text-on-accent hover-fine:-translate-y-0.5 hover-fine:bg-amber-light hover-fine:shadow-[0_10px_28px_rgba(212,140,62,0.32)]"
            }`}
          >
            <i className={`fa-solid ${inCart ? "fa-check" : "fa-plus"}`} aria-hidden="true" />
            <span>{inCart ? "En tu consulta · Ver" : "Agregar a mi consulta"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export function CatalogSection({ itemIds, onAddOrOpen, onOpenLightbox }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [hasFiltered, setHasFiltered] = useState(false);
  const [selectedVariantId, setSelectedVariantId] = useState(FITOTERAPIA_VARIANTS[0].id);

  const selectedVariant = useMemo(
    () =>
      FITOTERAPIA_VARIANTS.find((v) => v.id === selectedVariantId) ?? FITOTERAPIA_VARIANTS[0],
    [selectedVariantId]
  );

  const visibleProducts = useMemo(
    () =>
      activeFilter === "all"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === activeFilter),
    [activeFilter]
  );

  const handleFilterClick = (filterId) => {
    if (filterId === activeFilter) return;
    setActiveFilter(filterId);
    setHasFiltered(true);
  };

  return (
    <section
      id="productos"
      aria-labelledby="productos-title"
      className="bg-bg-2 py-[clamp(4rem,9vw,6.75rem)]"
    >
      <div className="mx-auto w-[min(100%-2rem,1180px)]">
        <Reveal className="mx-auto mb-[clamp(2rem,5vw,3.25rem)] max-w-[720px] text-center">
          <p className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-light/35 bg-amber-light/[0.08] px-4 py-[0.45rem] font-mono text-[0.76rem] leading-[1.2] font-semibold tracking-[0.13em] text-amber-light uppercase">
            Catálogo artesanal
          </p>
          <h2
            id="productos-title"
            className="mt-[0.9rem] mb-3 font-brand text-[clamp(1.95rem,5.2vw,3.05rem)] tracking-[-0.02em]"
          >
            Nuestros productos
          </h2>
          <p className="text-muted">
            Sumá lo que te interesa a <strong className="text-ink">tu consulta</strong> y envianos tu lista por
            WhatsApp: te confirmamos stock de cosecha, precios y envío o retiro.
          </p>
        </Reveal>

        {/* Filtros con píldora compartida layoutId (spring FLIP de Motion) */}
        <div role="group" aria-label="Filtrar productos" className="mb-8 flex flex-wrap justify-center gap-2">
          {PRODUCT_FILTERS.map((filter) => {
            const pressed = activeFilter === filter.id;
            const count = CATEGORY_COUNTS[filter.id] || 0;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={pressed}
                onClick={() => handleFilterClick(filter.id)}
                className={`relative inline-flex min-h-[44px] items-center gap-[0.45rem] rounded-full border px-[1.15rem] py-2 font-medium transition-[transform,border-color,color] duration-[160ms] ease-ui-out active:scale-[0.97] ${
                  pressed
                    ? "border-transparent text-bg"
                    : "border-line bg-surface text-ink hover-fine:border-amber hover-fine:text-amber-light"
                }`}
              >
                {pressed ? (
                  <motion.span
                    layoutId="catalog-filter-pill"
                    aria-hidden="true"
                    transition={{ type: "spring", visualDuration: 0.32, bounce: 0.14 }}
                    className="absolute inset-0 -z-0 rounded-full bg-ink"
                  />
                ) : null}
                {filter.icon ? <i className={`${filter.icon} relative z-10`} aria-hidden="true" /> : null}
                <span className="relative z-10">{filter.label}</span>
                <span className="relative z-10 font-mono text-[0.75rem] opacity-72 tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>

        <p className="sr-only" aria-live="polite">
          {hasFiltered
            ? `Mostrando ${visibleProducts.length} producto${visibleProducts.length === 1 ? "" : "s"}`
            : ""}
        </p>

        {/* Grilla con animaciones FLIP automáticas (layout + AnimatePresence mode="popLayout") */}
        <motion.ul layout className="grid grid-cols-1 gap-[1.35rem] sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleProducts.map((product) => {
              const isVariantProduct = Boolean(product.variants);
              const activeId = isVariantProduct ? selectedVariant.id : product.id;
              const activeName = isVariantProduct ? selectedVariant.name : product.cartName;
              const inCart = itemIds.has(activeId);

              return (
                <motion.li
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{
                    layout: { type: "spring", visualDuration: 0.36, bounce: 0.12 },
                    opacity: { duration: 0.2, ease: [0.23, 1, 0.32, 1] },
                    scale: { duration: 0.22, ease: [0.23, 1, 0.32, 1] },
                  }}
                  className="flex"
                >
                  <ProductCard
                    product={product}
                    inCart={inCart}
                    activeId={activeId}
                    activeName={activeName}
                    selectedVariantId={selectedVariantId}
                    onSelectVariant={setSelectedVariantId}
                    onAddOrOpen={onAddOrOpen}
                    onOpenLightbox={onOpenLightbox}
                  />
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>

        <Reveal
          as="p"
          className="mx-auto mt-10 flex max-w-[860px] items-start justify-center gap-[0.9rem] rounded-[12px] border border-amber-light/35 bg-amber-light/[0.07] px-5 py-[1.05rem] text-[0.94rem] text-[#f1e4cf]"
        >
          <i className="fa-solid fa-circle-info mt-1 shrink-0 text-[1.1rem] text-amber-light" aria-hidden="true" />
          <span>
            Nuestros extractos adaptógenos y tinturas madre acompañan el bienestar general, pero{" "}
            <strong className="text-ink">no reemplazan el diagnóstico ni el tratamiento médico</strong>. Consultá con tu
            profesional de la salud ante embarazo, lactancia o medicación crónica.
          </span>
        </Reveal>
      </div>
    </section>
  );
}
