import { useRef } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "motion/react";
import { CULTIVO_STEPS, CULTIVO_SPECS, KITCHEN_TIPS } from "../data/cultivo";
import { Reveal } from "./Reveal";

export function CultivoSection() {
  const stepsRef = useRef(null);
  const reduceMotion = useReducedMotion();

  // Progreso de las 5 etapas ligado al scroll
  const { scrollYProgress } = useScroll({
    target: stepsRef,
    offset: ["start 85%", "end 62%"],
  });
  const lineScaleX = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="cultivo" aria-labelledby="cultivo-title" className="py-[clamp(4rem,9vw,6.75rem)]">
      <div className="mx-auto w-[min(100%-2rem,1180px)]">
        <Reveal className="mx-auto mb-[clamp(2rem,5vw,3.25rem)] max-w-[720px] text-center">
          <p className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-light/35 bg-amber-light/[0.08] px-4 py-[0.45rem] font-mono text-[0.76rem] leading-[1.2] font-semibold tracking-[0.13em] text-amber-light uppercase">
            Fungicultura agroecológica
          </p>
          <h2
            id="cultivo-title"
            className="mt-[0.9rem] mb-3 font-brand text-[clamp(1.95rem,5.2vw,3.05rem)] tracking-[-0.02em]"
          >
            Cómo se cultivan nuestros hongos
          </h2>
          <p className="text-muted">
            Los hongos que producimos son <strong className="text-ink">saprófitos primarios</strong>: organismos
            descomponedores que transforman materia vegetal rica en lignina y celulosa en alimento funcional, sin tierra
            fértil ni químicos sintéticos.
          </p>
        </Reveal>

        <div ref={stepsRef} className="relative">
          {/* Línea de progreso del ciclo biológico en desktop */}
          <div
            aria-hidden="true"
            className="mb-4 hidden h-[2px] overflow-hidden rounded-full bg-line min-[1080px]:block"
          >
            <motion.div
              style={reduceMotion ? { scaleX: 1 } : { scaleX: lineScaleX }}
              className="h-full origin-left bg-gradient-to-r from-amber via-amber-light to-moss-light"
            />
          </div>

          <ol className="grid grid-cols-1 gap-4 min-[620px]:grid-cols-2 min-[1080px]:grid-cols-5">
            {CULTIVO_STEPS.map((step, idx) => (
              <Reveal
                key={step.title}
                as="li"
                delay={idx}
                className="relative overflow-hidden rounded-[20px] border border-line bg-surface px-[1.35rem] py-[1.55rem] transition-[transform,border-color] duration-200 ease-ui-out hover-fine:-translate-y-[3px] hover-fine:border-amber-light/40"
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
        </div>

        {/* Tabla técnica verificada */}
        <Reveal className="mt-11 overflow-hidden rounded-[20px] border border-line bg-surface">
          <div className="border-b border-line px-6 pt-[1.4rem] pb-4">
            <h3 className="mb-1 font-brand text-[1.35rem]">Parámetros técnicos de cultivo por especie</h3>
            <p className="text-[0.94rem] text-muted">
              Rangos reales de referencia utilizados en fungicultura controlada sobre sustratos lignocelulósicos.
            </p>
          </div>
          <div
            className="overflow-x-auto"
            role="region"
            aria-label="Tabla de parámetros de cultivo por especie"
            tabIndex={0}
          >
            <table className="w-full min-w-[720px] border-collapse text-left text-[0.94rem]">
              <thead>
                <tr className="bg-surface-2 font-mono text-[0.75rem] font-semibold tracking-[0.09em] text-amber-light uppercase">
                  <th scope="col" className="border-b border-line px-5 py-[0.95rem]">
                    Especie
                  </th>
                  <th scope="col" className="border-b border-line px-5 py-[0.95rem]">
                    Sustrato principal
                  </th>
                  <th scope="col" className="border-b border-line px-5 py-[0.95rem]">
                    Fructificación
                  </th>
                  <th scope="col" className="border-b border-line px-5 py-[0.95rem]">
                    Humedad (HR)
                  </th>
                  <th scope="col" className="border-b border-line px-5 py-[0.95rem]">
                    Ciclo aprox.
                  </th>
                  <th scope="col" className="border-b border-line px-5 py-[0.95rem]">
                    Destino principal
                  </th>
                </tr>
              </thead>
              <tbody>
                {CULTIVO_SPECS.map((row) => (
                  <tr
                    key={row.name}
                    className="border-b border-line transition-colors duration-150 ease-out last:border-b-0 hover-fine:bg-amber-light/[0.04]"
                  >
                    <td className="px-5 py-[0.95rem] align-middle">
                      <strong className="text-ink">{row.name}</strong>
                      <span className="block font-mono text-[0.76rem] text-muted italic">{row.latin}</span>
                    </td>
                    <td className="px-5 py-[0.95rem] align-middle">{row.substrate}</td>
                    <td className="px-5 py-[0.95rem] align-middle">
                      <code className="inline-block rounded-md bg-ink/[0.07] px-2 py-[0.18rem] font-mono text-[0.82rem] text-cream tabular-nums">
                        {row.temp}
                      </code>
                    </td>
                    <td className="px-5 py-[0.95rem] align-middle">
                      <code className="inline-block rounded-md bg-ink/[0.07] px-2 py-[0.18rem] font-mono text-[0.82rem] text-cream tabular-nums">
                        {row.humidity}
                      </code>
                    </td>
                    <td className="px-5 py-[0.95rem] align-middle tabular-nums">{row.cycle}</td>
                    <td className="px-5 py-[0.95rem] align-middle">{row.destination}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* Consejos de cocina y conservación */}
        <Reveal className="mt-8 grid grid-cols-1 gap-4 min-[820px]:grid-cols-3">
          {KITCHEN_TIPS.map((tip) => (
            <article
              key={tip.title}
              className="flex items-start gap-4 rounded-[20px] border border-line bg-surface px-[1.35rem] py-5"
            >
              <span className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-[12px] bg-moss/16 text-[1.1rem] text-moss-light">
                <i className={tip.icon} aria-hidden="true" />
              </span>
              <div>
                <h3 className="mb-[0.3rem] font-brand text-[1.08rem]">{tip.title}</h3>
                <p className="text-[0.92rem] text-muted">{tip.desc}</p>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
