import { HERO_TRUST } from "../data/content";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="hero-bg relative isolate grid min-h-[100svh] place-items-center overflow-hidden pt-[calc(76px+3rem)] pb-20 text-center"
    >
      {/* Resplandor orgánico inferior */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-[20%] -bottom-[30%] -z-10 h-[68%] animate-glow blur-[36px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(212, 140, 62, 0.22), transparent 65%)",
        }}
      />

      <div className="mx-auto w-[min(100%-2rem,880px)]">
        <p
          className="inline-flex animate-rise items-center justify-center gap-2 rounded-full border border-amber-light/35 bg-amber-light/[0.08] px-4 py-[0.45rem] font-mono text-[0.76rem] leading-[1.2] font-semibold tracking-[0.13em] text-amber-light uppercase"
          style={{ animationDelay: "80ms" }}
        >
          <i className="fa-solid fa-seedling" aria-hidden="true" />
          Concarán, San Luis · Flora · Funga · Fauna
        </p>

        <h1
          id="hero-title"
          className="mt-5 mb-[1.1rem] animate-rise font-brand text-[clamp(2.45rem,7.6vw,4.9rem)] leading-[1.15] font-semibold tracking-[-0.02em] text-balance"
          style={{ animationDelay: "200ms" }}
        >
          Hongos medicinales y gourmet de{" "}
          <span className="bg-gradient-to-r from-amber-light via-cream to-moss-light bg-clip-text text-transparent">
            cultivo propio
          </span>
        </h1>

        <p
          className="mx-auto max-w-[62ch] animate-rise text-[clamp(1.04rem,2.8vw,1.24rem)] text-[#e4dccf]"
          style={{ animationDelay: "320ms" }}
        >
          Cultivamos especies adaptógenas y comestibles de manera 100% agroecológica en el Valle del Conlara. Elaboramos
          dobles extractos, hongos frescos de estación, conservas artesanales en aceite de oliva y fitoterapia regional.
        </p>

        <div
          className="mt-[2.2rem] flex animate-rise flex-wrap justify-center gap-4"
          style={{ animationDelay: "440ms" }}
        >
          <a
            href="#productos"
            className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full border-[1.5px] border-transparent bg-amber px-[1.8rem] py-[0.9rem] text-[1.03rem] font-semibold tracking-[0.015em] text-on-accent no-underline transition-all duration-200 ease-smooth hover:-translate-y-0.5 hover:bg-amber-light hover:shadow-[0_10px_28px_rgba(212,140,62,0.32)] active:translate-y-px sm:w-auto"
          >
            <i className="fa-solid fa-basket-shopping" aria-hidden="true" /> Explorar catálogo
          </a>
          <a
            href="#especies"
            className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full border-[1.5px] border-ink/35 bg-bg/35 px-[1.8rem] py-[0.9rem] text-[1.03rem] font-semibold tracking-[0.015em] text-ink no-underline transition-all duration-200 ease-smooth hover:-translate-y-0.5 hover:border-amber-light hover:text-amber-light active:translate-y-px sm:w-auto"
          >
            <i className="fa-solid fa-book-open" aria-hidden="true" /> Guía de especies y cultivo
          </a>
        </div>

        <ul
          className="mt-10 flex animate-rise flex-col flex-wrap items-center justify-center gap-x-6 gap-y-[0.65rem] text-[0.94rem] text-[#d7cec0] sm:flex-row"
          style={{ animationDelay: "560ms" }}
        >
          {HERO_TRUST.map((item) => (
            <li key={item.label}>
              <i className={`${item.icon} mr-[0.45rem] text-amber-light`} aria-hidden="true" />
              {item.label}
            </li>
          ))}
        </ul>
      </div>

      <a
        href="#nosotros"
        aria-label="Bajar a la siguiente sección"
        className="absolute bottom-6 left-1/2 hidden h-[46px] w-[46px] -translate-x-1/2 animate-float place-items-center rounded-full border border-ink/28 text-ink no-underline transition-colors duration-200 hover:border-amber-light hover:text-amber-light sm:grid"
      >
        <i className="fa-solid fa-chevron-down" aria-hidden="true" />
      </a>
    </section>
  );
}
