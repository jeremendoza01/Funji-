import { useState, useRef, useEffect, useLayoutEffect, useCallback, Fragment } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { SPECIES_LIST } from "../data/species";
import { SCIENTIFIC_SOURCES } from "../data/content";
import { Reveal } from "./Reveal";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const panelVariants = {
  enter: ({ dir, reduced }) => ({
    opacity: 0,
    x: reduced ? 0 : dir * 18,
    filter: reduced ? "blur(0px)" : "blur(2px)",
  }),
  center: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
  },
  exit: ({ dir, reduced }) => ({
    opacity: 0,
    x: reduced ? 0 : dir * -14,
    filter: reduced ? "blur(0px)" : "blur(2px)",
  }),
};

export function SpeciesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [clipInset, setClipInset] = useState("inset(0 100% 0 0 round 999px)");
  const [clipReady, setClipReady] = useState(false);

  const reduceMotion = useReducedMotion();
  const listRef = useRef(null);
  const tabRefs = useRef([]);

  const activeSpecies = SPECIES_LIST[activeIndex];

  const measureClip = useCallback((index) => {
    const container = listRef.current;
    const activeEl = tabRefs.current[index];
    if (!container || !activeEl) return;

    const containerW = container.offsetWidth;
    const containerH = container.offsetHeight;
    if (!containerW || !containerH) return;

    const top = activeEl.offsetTop;
    const left = activeEl.offsetLeft;
    const right = Math.max(0, containerW - (left + activeEl.offsetWidth));
    const bottom = Math.max(0, containerH - (top + activeEl.offsetHeight));

    setClipInset(`inset(${top}px ${right}px ${bottom}px ${left}px round 999px)`);
  }, []);

  useIsomorphicLayoutEffect(() => {
    measureClip(activeIndex);
    const raf = requestAnimationFrame(() => setClipReady(true));
    return () => cancelAnimationFrame(raf);
  }, [activeIndex, measureClip]);

  useEffect(() => {
    const container = listRef.current;
    if (!container || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => measureClip(activeIndex));
    observer.observe(container);
    return () => observer.disconnect();
  }, [activeIndex, measureClip]);

  const selectTab = (nextIndex) => {
    if (nextIndex === activeIndex) return;
    setDirection(nextIndex > activeIndex ? 1 : -1);
    setActiveIndex(nextIndex);
  };

  const handleKeyDown = (e, index) => {
    const keyMap = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: SPECIES_LIST.length - 1,
    };
    if (!(e.key in keyMap)) return;
    e.preventDefault();
    const nextIndex = (keyMap[e.key] + SPECIES_LIST.length) % SPECIES_LIST.length;
    selectTab(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  const customState = { dir: direction, reduced: Boolean(reduceMotion) };

  return (
    <section id="especies" aria-labelledby="especies-title" className="bg-bg-2 py-[clamp(4rem,9vw,6.75rem)]">
      <div className="mx-auto w-[min(100%-2rem,1180px)]">
        <Reveal className="mx-auto mb-[clamp(2rem,5vw,3.25rem)] max-w-[720px] text-center">
          <p className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-light/35 bg-amber-light/[0.08] px-4 py-[0.45rem] font-mono text-[0.76rem] leading-[1.2] font-semibold tracking-[0.13em] text-amber-light uppercase">
            Guía micológica confiable
          </p>
          <h2
            id="especies-title"
            className="mt-[0.9rem] mb-3 font-brand text-[clamp(1.95rem,5.2vw,3.05rem)] tracking-[-0.02em]"
          >
            Los hongos que cultivamos
          </h2>
          <p className="text-muted">
            Lo esencial de cada especie en un vistazo, con papers abiertos y fuentes institucionales si querés
            profundizar.
          </p>
        </Reveal>

        <Reveal>
          {/* Tabs con indicador clip-path sincronizado */}
          <div className="mb-6 flex justify-center">
            <div
              ref={listRef}
              role="tablist"
              aria-label="Especies cultivadas por Fungi Concarán"
              className="relative flex flex-wrap justify-center gap-2"
            >
              {SPECIES_LIST.map((sp, i) => {
                const selected = i === activeIndex;
                return (
                  <button
                    key={sp.id}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`tab-${sp.id}`}
                    aria-controls={`panel-${sp.id}`}
                    aria-selected={selected}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => selectTab(i)}
                    onKeyDown={(e) => handleKeyDown(e, i)}
                    className="inline-flex min-h-[46px] items-center gap-[0.45rem] rounded-full border border-line bg-surface px-[1.35rem] py-[0.55rem] font-semibold text-ink transition-[transform,border-color] duration-[160ms] ease-ui-out hover-fine:border-amber-light active:scale-[0.97]"
                  >
                    {sp.label}
                  </button>
                );
              })}

              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 flex flex-wrap justify-center gap-2 ${
                  clipReady
                    ? "transition-[clip-path] duration-[250ms] ease-ui-in-out motion-reduce:transition-none"
                    : ""
                }`}
                style={{ clipPath: clipInset }}
              >
                {SPECIES_LIST.map((sp) => (
                  <span
                    key={sp.id}
                    className={`inline-flex min-h-[46px] items-center gap-[0.45rem] rounded-full border px-[1.35rem] py-[0.55rem] font-semibold ${sp.activeTabClass}`}
                  >
                    {sp.label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Crossfade direccional con AnimatePresence popLayout */}
          <div className="relative overflow-hidden rounded-[20px] border border-line bg-surface">
            <AnimatePresence mode="popLayout" initial={false} custom={customState}>
              <motion.div
                key={activeSpecies.id}
                custom={customState}
                variants={panelVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                role="tabpanel"
                id={`panel-${activeSpecies.id}`}
                aria-labelledby={`tab-${activeSpecies.id}`}
                tabIndex={0}
                className="p-[clamp(1.35rem,3.6vw,2.2rem)]"
              >
                <div className="grid items-center gap-7 min-[880px]:grid-cols-[1.2fr_1fr]">
                  <div>
                    <p className="mb-2 font-mono text-[0.78rem] tracking-[0.06em] text-amber-light uppercase">
                      {activeSpecies.latin}
                    </p>
                    <h3 className="mb-3 font-brand text-[clamp(1.45rem,3.6vw,1.9rem)]">
                      {activeSpecies.title}
                    </h3>
                    <p className="max-w-[58ch] text-[#ded6c9]">{activeSpecies.summary}</p>

                    {activeSpecies.paper ? (
                      <a
                        href={activeSpecies.paper.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-4 py-2 text-[0.86rem] text-amber-light no-underline transition-[transform,border-color,color] duration-[160ms] ease-ui-out hover-fine:border-amber-light/60 hover-fine:text-cream active:scale-[0.98]"
                      >
                        <i className="fa-solid fa-file-lines text-[0.85em]" aria-hidden="true" />
                        <span>{activeSpecies.paper.label}</span>
                        <i className="fa-solid fa-arrow-up-right-from-square text-[0.72em]" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>

                  <ul className="grid content-start gap-2.5">
                    {activeSpecies.facts.map((fact) => (
                      <li
                        key={fact.label}
                        className="flex items-start gap-3 rounded-[12px] border border-line bg-surface-2 px-4 py-3 text-[0.92rem]"
                      >
                        <i
                          className={`${fact.icon} mt-1 w-5 shrink-0 text-center ${activeSpecies.factIconClass}`}
                          aria-hidden="true"
                        />
                        <span>
                          <strong className="text-ink">{fact.label}</strong> {fact.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        {/* Doble extracción resumida */}
        <Reveal
          className="mt-7 grid items-center gap-5 rounded-[20px] border border-amber-light/25 p-[clamp(1.25rem,3vw,1.85rem)] min-[860px]:grid-cols-[0.95fr_1.35fr]"
          style={{
            background: "linear-gradient(135deg, rgba(212, 140, 62, 0.08), rgba(29, 25, 20, 0.95))",
          }}
        >
          <div>
            <p className="font-mono text-[0.72rem] tracking-[0.09em] text-muted uppercase">
              <i className="fa-solid fa-flask mr-1.5" aria-hidden="true" /> Ciencia detrás de los goteros
            </p>
            <h3 className="mt-1 mb-2 font-brand text-[clamp(1.25rem,2.8vw,1.55rem)]">
              ¿Por qué doble extracción?
            </h3>
            <p className="text-[0.94rem] text-muted">
              La <strong className="text-ink">quitina</strong> fúngica no se digiere en frío y cada activo se disuelve
              en un medio distinto.
            </p>
          </div>

          <div className="grid gap-3 min-[860px]:grid-cols-2">
            <div className="rounded-[12px] border border-line bg-bg/55 px-4 py-3.5">
              <span className="mb-1.5 inline-block rounded-full bg-amber-light/16 px-2.5 py-[0.18rem] font-mono text-[0.7rem] font-semibold tracking-[0.06em] text-amber-light uppercase">
                Fase 1 · Acuosa
              </span>
              <p className="text-[0.9rem] text-[#ded6c9]">
                El calor rompe la quitina y libera los <strong className="text-ink">β-glucanos</strong> hidrosolubles.
              </p>
            </div>

            <div className="rounded-[12px] border border-line bg-bg/55 px-4 py-3.5">
              <span className="mb-1.5 inline-block rounded-full bg-reishi/18 px-2.5 py-[0.18rem] font-mono text-[0.7rem] font-semibold tracking-[0.06em] text-reishi-light uppercase">
                Fase 2 · Hidroalcohólica
              </span>
              <p className="text-[0.9rem] text-[#ded6c9]">
                Extrae <strong className="text-ink">triterpenos, hericenonas y fenoles</strong>, y conserva el extracto
                sin aditivos.
              </p>
            </div>
          </div>
        </Reveal>

        <p className="mt-6 text-center text-[0.92rem] text-muted">
          Documentación y fuentes institucionales:{" "}
          {SCIENTIFIC_SOURCES.map((source, idx) => (
            <Fragment key={source.href}>
              {idx > 0 ? " · " : null}
              <a
                className="text-amber-light underline underline-offset-[3px] decoration-1 transition-colors duration-150 ease-out hover-fine:text-cream"
                href={source.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {source.label}{" "}
                <i className="fa-solid fa-arrow-up-right-from-square text-[0.75em]" aria-hidden="true" />
              </a>
            </Fragment>
          ))}
        </p>
      </div>
    </section>
  );
}
