import { ORDER_STEPS } from "../data/content";
import { Reveal } from "./Reveal";

export function HowToBuySection({ cartCount, bumpKey, onOpenCart }) {
  return (
    <section id="como-comprar" aria-labelledby="pasos-title" className="py-[clamp(4rem,9vw,6.75rem)]">
      <div className="mx-auto w-[min(100%-2rem,1180px)]">
        <Reveal className="mx-auto mb-[clamp(2rem,5vw,3.25rem)] max-w-[720px] text-center">
          <p className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-light/35 bg-amber-light/[0.08] px-4 py-[0.45rem] font-mono text-[0.76rem] leading-[1.2] font-semibold tracking-[0.13em] text-amber-light uppercase">
            Fácil y directo
          </p>
          <h2
            id="pasos-title"
            className="mt-[0.9rem] mb-3 font-brand text-[clamp(1.95rem,5.2vw,3.05rem)] tracking-[-0.02em]"
          >
            Cómo hacer tu pedido
          </h2>
        </Reveal>

        <ol className="mx-auto grid max-w-[440px] grid-cols-1 gap-4 min-[580px]:max-w-[740px] min-[580px]:grid-cols-2 min-[992px]:max-w-none min-[992px]:grid-cols-4">
          {ORDER_STEPS.map((step, idx) => (
            <Reveal
              key={step.title}
              as="li"
              delay={idx}
              className="relative overflow-hidden rounded-[20px] border border-line bg-surface px-[1.35rem] py-[1.55rem] transition-[transform,border-color,opacity] duration-200 ease-ui-out hover-fine:-translate-y-[3px] hover-fine:border-amber-light/40"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-[0.55rem] right-[0.95rem] font-mono text-[2.8rem] leading-none font-semibold text-amber-light/[0.14] tabular-nums"
              >
                0{idx + 1}
              </span>
              <span className="mb-[0.95rem] block text-2xl text-amber-light">
                <i className={step.icon} aria-hidden="true" />
              </span>
              <h3 className="mb-[0.4rem] font-brand text-[1.14rem]">{step.title}</h3>
              <p className="text-[0.94rem] text-muted">{step.desc}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-10 text-center">
          <button
            type="button"
            onClick={onOpenCart}
            aria-controls="cart"
            aria-haspopup="dialog"
            aria-label={`Abrir mi consulta (${cartCount} producto${cartCount === 1 ? "" : "s"})`}
            className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full border-[1.5px] border-transparent bg-amber px-[1.8rem] py-[0.9rem] text-[1.03rem] font-semibold tracking-[0.015em] text-on-accent transition-[transform,background-color,box-shadow] duration-[160ms] ease-ui-out hover-fine:-translate-y-0.5 hover-fine:bg-amber-light hover-fine:shadow-[0_10px_28px_rgba(212,140,62,0.32)] active:scale-[0.97]"
          >
            <i className="fa-solid fa-basket-shopping" aria-hidden="true" /> Ver mi consulta
            {cartCount > 0 ? (
              <span
                key={bumpKey}
                className={`grid h-[22px] min-w-[22px] place-items-center rounded-full bg-amber-light px-1.5 text-[0.74rem] leading-none font-bold text-on-accent tabular-nums ${
                  bumpKey > 0 ? "animate-bump" : ""
                }`}
              >
                {cartCount}
              </span>
            ) : null}
          </button>
        </Reveal>
      </div>
    </section>
  );
}
