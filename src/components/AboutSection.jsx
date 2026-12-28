import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "motion/react";
import { CONFIG } from "../config";
import { ABOUT_FEATURES } from "../data/content";
import { Reveal } from "./Reveal";

export function AboutSection() {
  const mediaRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: mediaRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });
  const imgY = useTransform(smoothProgress, [0, 1], [-22, 22]);
  const badgeY = useTransform(smoothProgress, [0, 1], [10, -10]);

  return (
    <section id="nosotros" aria-labelledby="nosotros-title" className="py-[clamp(4rem,9vw,6.75rem)]">
      <div className="mx-auto grid w-[min(100%-2rem,1180px)] items-center gap-[clamp(2rem,6vw,4rem)] min-[900px]:grid-cols-[0.92fr_1.08fr]">
        {/* Clip-path reveal en entrada + parallax sutil de profundidad al scrollear */}
        <motion.div
          ref={mediaRef}
          initial={
            reduceMotion
              ? { opacity: 0 }
              : { clipPath: "inset(0 0 12% 0 round 20px)", opacity: 0 }
          }
          whileInView={
            reduceMotion
              ? { opacity: 1 }
              : { clipPath: "inset(0 0 0% 0 round 20px)", opacity: 1 }
          }
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0.2 : 0.62, ease: [0.77, 0, 0.175, 1] }}
          className="relative mx-auto aspect-[4/5] max-h-[620px] w-full max-w-[500px] overflow-hidden rounded-[20px] border border-line bg-surface shadow-card"
        >
          <motion.img
            src="/images/cultivo-propio.jpg"
            alt="Sala de fructificación artesanal de Fungi Concarán con bloques de sustrato produciendo gírgolas grises, rosadas y melena de león"
            loading="lazy"
            decoding="async"
            style={reduceMotion ? undefined : { y: imgY, scale: 1.09 }}
            className="h-full w-full object-cover will-change-transform"
          />
          <motion.span
            style={reduceMotion ? undefined : { y: badgeY }}
            className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-amber-light px-4 py-[0.55rem] text-[0.88rem] font-bold text-on-accent shadow-[0_8px_20px_rgba(0,0,0,0.35)]"
          >
            <i className="fa-solid fa-seedling" aria-hidden="true" /> 100% Agroecológico
          </motion.span>
        </motion.div>

        <div>
          <Reveal className="mx-auto mb-[clamp(2rem,5vw,3.25rem)] max-w-[720px] text-center min-[900px]:ml-0 min-[900px]:text-left">
            <p className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-light/35 bg-amber-light/[0.08] px-4 py-[0.45rem] font-mono text-[0.76rem] leading-[1.2] font-semibold tracking-[0.13em] text-amber-light uppercase">
              Fungi Concarán · Origen
            </p>
            <h2
              id="nosotros-title"
              className="mt-[0.9rem] mb-3 font-brand text-[clamp(1.95rem,5.2vw,3.05rem)] tracking-[-0.02em]"
            >
              Del micelio al gotero y a tu cocina, sin intermediarios
            </h2>
            <p className="text-muted">
              Nacimos en Concarán, San Luis —en diálogo con nuestro proyecto hermano{" "}
              <a
                className="text-amber-light underline underline-offset-[3px] decoration-1 transition-colors duration-150 ease-out hover-fine:text-cream"
                href={CONFIG.instagramSimbiosis}
                target="_blank"
                rel="noopener noreferrer"
              >
                @simbiosis.geo
              </a>
              — bajo una premisa clara: integrar <strong className="text-ink">Flora, Funga y Fauna</strong> con oficio
              y rigor técnico. Cuidamos cada cepa, cada bloque de sustrato y cada maceración para acercarte hongos vivos
              y extractos reales.
            </p>
          </Reveal>

          <ul className="mx-auto grid max-w-[640px] grid-cols-1 gap-4 min-[520px]:grid-cols-2 min-[900px]:mx-0 min-[900px]:max-w-none">
            {ABOUT_FEATURES.map((feat, idx) => (
              <Reveal
                key={feat.title}
                as="li"
                delay={idx}
                className="rounded-[20px] border border-line bg-surface p-[1.4rem] transition-[transform,border-color] duration-200 ease-ui-out hover-fine:-translate-y-1 hover-fine:border-amber-light/45 max-[519px]:grid max-[519px]:justify-items-center max-[519px]:text-center"
              >
                <span className="mb-[0.9rem] grid h-12 w-12 place-items-center rounded-[14px] bg-amber/[0.14] text-[1.25rem] text-amber-light">
                  <i className={feat.icon} aria-hidden="true" />
                </span>
                <h3 className="mb-[0.35rem] font-brand text-[1.15rem]">{feat.title}</h3>
                <p className="text-[0.95rem] text-muted">{feat.desc}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
