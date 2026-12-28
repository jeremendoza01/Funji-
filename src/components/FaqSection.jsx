import { FAQ_ITEMS } from "../data/content";
import { Reveal } from "./Reveal";

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-[clamp(4rem,9vw,6.75rem)]">
      <div className="mx-auto w-[min(100%-2rem,1180px)]">
        <Reveal className="mx-auto mb-[clamp(2rem,5vw,3.25rem)] max-w-[720px] text-center">
          <p className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-light/35 bg-amber-light/[0.08] px-4 py-[0.45rem] font-mono text-[0.76rem] leading-[1.2] font-semibold tracking-[0.13em] text-amber-light uppercase">
            Dudas frecuentes
          </p>
          <h2
            id="faq-title"
            className="mt-[0.9rem] mb-3 font-brand text-[clamp(1.95rem,5.2vw,3.05rem)] tracking-[-0.015em]"
          >
            Preguntas frecuentes
          </h2>
        </Reveal>

        <div className="mx-auto grid max-w-[840px] gap-3">
          {FAQ_ITEMS.map((item) => (
            <Reveal key={item.question}>
              <details className="group rounded-[12px] border border-line bg-surface transition-colors duration-200 open:border-amber-light/48">
                <summary className="flex min-h-[58px] cursor-pointer list-none items-center justify-between gap-4 rounded-[12px] px-5 py-4 font-semibold transition-colors duration-200 hover:text-amber-light">
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="flex-none text-[1.6rem] leading-none font-normal text-amber-light transition-transform duration-[250ms] ease-smooth group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="animate-fade-fast px-5 pb-5 text-muted">
                  <p>{item.answer}</p>
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
