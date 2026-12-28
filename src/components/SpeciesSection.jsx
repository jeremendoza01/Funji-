import { useState, useRef, Fragment } from "react";
import { SPECIES_LIST } from "../data/species";
import { SCIENTIFIC_SOURCES } from "../data/content";
import { Reveal } from "./Reveal";

export function SpeciesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef([]);

  const activeSpecies = SPECIES_LIST[activeIndex];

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
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section id="especies" aria-labelledby="especies-title" className="bg-bg-2 py-[clamp(4rem,9vw,6.75rem)]">
      <div className="mx-auto w-[min(100%-2rem,1180px)]">
        <Reveal className="mx-auto mb-[clamp(2rem,5vw,3.25rem)] max-w-[720px] text-center">
          <p className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-light/35 bg-amber-light/[0.08] px-4 py-[0.45rem] font-mono text-[0.76rem] leading-[1.2] font-semibold tracking-[0.13em] text-amber-light uppercase">
            Guía micológica confiable
          </p>
          <h2
            id="especies-title"
            className="mt-[0.9rem] mb-3 font-brand text-[clamp(1.95rem,5.2vw,3.05rem)] tracking-[-0.015em]"
          >
            Los hongos que cultivamos
          </h2>
          <p className="text-muted">
            Información verificada en literatura científica e instituciones de referencia sobre los compuestos
            bioactivos, propiedades nutricionales y usos de cada especie de nuestro cultivo.
          </p>
        </Reveal>

        <Reveal>
          <div
            role="tablist"
            aria-label="Especies cultivadas por Fungi Concarán"
            className="mb-6 flex flex-wrap justify-center gap-2"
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
                  onClick={() => setActiveIndex(i)}
                  onKeyDown={(e) => handleKeyDown(e, i)}
                  className={`inline-flex min-h-[46px] items-center gap-[0.45rem] rounded-full border px-[1.35rem] py-[0.55rem] font-semibold transition-colors duration-200 ${
                    selected
                      ? sp.activeTabClass
                      : "border-line bg-surface text-ink hover:border-amber-light"
                  }`}
                >
                  {sp.label}
                </button>
              );
            })}
          </div>

          <div
            key={activeSpecies.id}
            role="tabpanel"
            id={`panel-${activeSpecies.id}`}
            aria-labelledby={`tab-${activeSpecies.id}`}
            tabIndex={0}
            className="animate-fade rounded-[20px] border border-line bg-surface p-[clamp(1.35rem,4vw,2.5rem)]"
          >
            <div className="grid items-start gap-8 min-[880px]:grid-cols-[1.45fr_1fr]">
              <div>
                <p className="mb-2 font-mono text-[0.8rem] tracking-[0.06em] text-amber-light uppercase">
                  {activeSpecies.latin}
                </p>
                <h3 className="mb-4 font-brand text-[clamp(1.45rem,3.8vw,1.95rem)]">
                  {activeSpecies.title}
                </h3>
                {activeSpecies.paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className="mb-4 max-w-[66ch] text-[#ded6c9] last:mb-0"
                  >
                    {para}
                  </p>
                ))}
              </div>

              <ul className="grid content-start gap-[0.7rem]">
                {activeSpecies.facts.map((fact) => (
                  <li
                    key={fact.label}
                    className="flex items-start gap-[0.85rem] rounded-[12px] border border-line bg-surface-2 px-[1.05rem] py-[0.95rem] text-[0.94rem]"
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
          </div>
        </Reveal>

        {/* Doble extracción explicada */}
        <Reveal
          className="mt-8 grid items-center gap-6 rounded-[20px] border border-amber-light/25 p-[clamp(1.35rem,3.5vw,2.2rem)] min-[860px]:grid-cols-[1fr_1.25fr]"
          style={{
            background: "linear-gradient(135deg, rgba(212, 140, 62, 0.08), rgba(29, 25, 20, 0.95))",
          }}
        >
          <div>
            <p className="font-mono text-[0.73rem] tracking-[0.09em] text-muted uppercase">
              <i className="fa-solid fa-flask mr-1.5" aria-hidden="true" /> Ciencia detrás de nuestros goteros
            </p>
            <h3 className="mt-[0.35rem] mb-[0.65rem] font-brand text-[clamp(1.3rem,3vw,1.65rem)]">
              ¿Por qué hacemos doble extracción?
            </h3>
            <p className="max-w-[60ch] text-muted">
              Las paredes celulares de los hongos están formadas por <strong className="text-ink">quitina</strong>, una
              fibra que nuestro sistema digestivo no rompe con facilidad en frío. Además, sus compuestos bioactivos no se
              disuelven todos en el mismo medio.
            </p>
          </div>

          <div className="grid gap-[0.9rem] min-[860px]:grid-cols-2">
            <div className="rounded-[12px] border border-line bg-bg/55 px-[1.15rem] py-4">
              <span className="mb-[0.45rem] inline-block rounded-full bg-amber-light/16 px-[0.65rem] py-[0.2rem] font-mono text-[0.72rem] font-semibold tracking-[0.06em] text-amber-light uppercase">
                Fase 1 · Acuosa (caliente)
              </span>
              <p className="text-[0.93rem] text-[#ded6c9]">
                La decocción controlada en agua rompe la quitina y extrae los{" "}
                <strong className="text-ink">polisacáridos β-glucanos</strong> hidrosolubles, clave para la
                inmunomodulación.
              </p>
            </div>

            <div className="rounded-[12px] border border-line bg-bg/55 px-[1.15rem] py-4">
              <span className="mb-[0.45rem] inline-block rounded-full bg-reishi/18 px-[0.65rem] py-[0.2rem] font-mono text-[0.72rem] font-semibold tracking-[0.06em] text-reishi-light uppercase">
                Fase 2 · Hidroalcohólica
              </span>
              <p className="text-[0.93rem] text-[#ded6c9]">
                La maceración en alcohol alimentario extrae{" "}
                <strong className="text-ink">triterpenos (ácidos ganodéricos), hericenonas, esteroles y fenoles</strong>,
                insolubles en agua, y conserva el extracto sin aditivos sintéticos.
              </p>
            </div>
          </div>
        </Reveal>

        <p className="mt-7 text-center text-[0.94rem] text-muted">
          Fuentes científicas de referencia:{" "}
          {SCIENTIFIC_SOURCES.map((source, idx) => (
            <Fragment key={source.href}>
              {idx > 0 ? " · " : null}
              <a
                className="text-amber-light underline underline-offset-[3px] decoration-1 transition-colors duration-200 hover:text-cream"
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
