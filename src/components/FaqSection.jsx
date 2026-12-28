import { useState, useRef, useEffect } from "react";
import { FAQ_ITEMS } from "../data/content";
import { Reveal } from "./Reveal";

function FaqAccordionItem({ item, index }) {
  const [open, setOpen] = useState(false);
  const [height, setHeight] = useState(0);
  const contentRef = useRef(null);

  useEffect(() => {
    const node = contentRef.current;
    if (!node) return;
    if (open) {
      setHeight(node.scrollHeight);
    } else {
      setHeight(0);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const node = contentRef.current;
    if (!node || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => {
      setHeight(node.scrollHeight);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [open]);

  const btnId = `faq-btn-${index}`;
  const panelId = `faq-panel-${index}`;

  return (
    <div
      className={`rounded-[12px] border bg-surface transition-colors duration-200 ease-ui-out ${
        open ? "border-amber-light/48" : "border-line"
      }`}
    >
      <button
        id={btnId}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((prev) => !prev)}
        className="flex min-h-[58px] w-full items-center justify-between gap-4 rounded-[12px] px-5 py-4 text-left font-semibold text-ink transition-[color,transform] duration-[160ms] ease-ui-out hover-fine:text-amber-light active:scale-[0.99]"
      >
        <span>{item.question}</span>
        <span
          aria-hidden="true"
          className={`flex-none text-[1.6rem] leading-none font-normal text-amber-light transition-transform duration-200 ease-ui-out ${
            open ? "rotate-45" : "rotate-0"
          }`}
        >
          +
        </span>
      </button>

      {/* Acordeón con altura medida: 200ms var(--ease-out) + visibility para tab-order */}
      <div
        id={panelId}
        role="region"
        aria-labelledby={btnId}
        aria-hidden={!open}
        className={`overflow-hidden transition-[height,opacity,visibility] duration-200 ease-ui-out motion-reduce:transition-[opacity,visibility] ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        style={{ height: `${height}px` }}
      >
        <div ref={contentRef} className="px-5 pb-5 text-muted">
          <p>{item.answer}</p>
        </div>
      </div>
    </div>
  );
}

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-bg-2 py-[clamp(4rem,9vw,6.75rem)]">
      <div className="mx-auto w-[min(100%-2rem,1180px)]">
        <Reveal className="mx-auto mb-[clamp(2rem,5vw,3.25rem)] max-w-[720px] text-center">
          <p className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-light/35 bg-amber-light/[0.08] px-4 py-[0.45rem] font-mono text-[0.76rem] leading-[1.2] font-semibold tracking-[0.13em] text-amber-light uppercase">
            Dudas frecuentes
          </p>
          <h2
            id="faq-title"
            className="mt-[0.9rem] mb-3 font-brand text-[clamp(1.95rem,5.2vw,3.05rem)] tracking-[-0.02em]"
          >
            Preguntas frecuentes
          </h2>
        </Reveal>

        <div className="mx-auto grid max-w-[840px] gap-3">
          {FAQ_ITEMS.map((item, idx) => (
            <Reveal key={item.question} delay={Math.min(idx, 3)}>
              <FaqAccordionItem item={item} index={idx} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
