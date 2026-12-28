import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from "motion/react";
import { HERO_TRUST } from "../data/content";

const UI_OUT = [0.23, 1, 0.32, 1];

export function Hero() {
  const heroRef = useRef(null);
  const reduceMotion = useReducedMotion();

  // Parallax ligado al scroll (estilo motion.dev)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });
  const bgY = useTransform(smoothScroll, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(smoothScroll, [0, 1], [1, 1.08]);
  const contentY = useTransform(smoothScroll, [0, 1], [0, -34]);
  const contentOpacity = useTransform(smoothScroll, [0, 0.85], [1, 0.2]);

  // Spotlight decorativo interpolado con spring (sin re-renders por píxel)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const spotOpacity = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 120, damping: 24 });
  const springY = useSpring(pointerY, { stiffness: 120, damping: 24 });
  const smoothSpotOpacity = useSpring(spotOpacity, { stiffness: 180, damping: 28 });
  const spotlightBg = useMotionTemplate`radial-gradient(520px circle at ${springX}px ${springY}px, rgba(234, 176, 99, 0.16), transparent 68%)`;

  const handlePointerMove = (e) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerX.set(e.clientX - rect.left);
    pointerY.set(e.clientY - rect.top);
    spotOpacity.set(1);
  };

  const handlePointerLeave = () => {
    spotOpacity.set(0);
  };

  return (
    <section
      ref={heroRef}
      aria-labelledby="hero-title"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative isolate grid min-h-[100svh] place-items-center overflow-hidden bg-bg pt-[calc(76px+3rem)] pb-20 text-center"
    >
      {/* Fondo con parallax al scrollear */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { y: bgY, scale: bgScale }}
        className="hero-bg pointer-events-none absolute inset-0 -z-20 will-change-transform"
      />

      {/* Spotlight de puntero con física spring (solo mouse) */}
      {!reduceMotion ? (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg, opacity: smoothSpotOpacity }}
          className="pointer-events-none absolute inset-0 -z-10"
        />
      ) : null}

      {/* Resplandor orgánico inferior */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-[20%] -bottom-[30%] -z-10 h-[68%] animate-glow blur-[36px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(212, 140, 62, 0.22), transparent 65%)",
        }}
      />

      <motion.div
        style={reduceMotion ? undefined : { y: contentY, opacity: contentOpacity }}
        className="mx-auto w-[min(100%-2rem,880px)]"
      >
        {/* Decoration: solo fade junto al lead */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, ease: UI_OUT }}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-light/35 bg-amber-light/[0.08] px-4 py-[0.45rem] font-mono text-[0.76rem] leading-[1.2] font-semibold tracking-[0.13em] text-amber-light uppercase"
        >
          <i className="fa-solid fa-seedling" aria-hidden="true" />
          Concarán, San Luis · Flora · Funga · Fauna
        </motion.p>

        {/* Lead: entra primero (0ms, 600ms, 16px + blur 4px) */}
        <motion.h1
          id="hero-title"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, filter: "blur(4px)" }}
          animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: reduceMotion ? 0.2 : 0.62, ease: UI_OUT }}
          className="mt-5 mb-[1.1rem] font-brand text-[clamp(2.45rem,7.6vw,4.9rem)] leading-[1.15] font-semibold tracking-[-0.02em] text-balance"
        >
          Hongos medicinales y gourmet de{" "}
          <span className="bg-gradient-to-r from-amber-light via-cream to-moss-light bg-clip-text text-transparent">
            cultivo propio
          </span>
        </motion.h1>

        {/* Support: solapa al título (70ms) */}
        <motion.p
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0.2 : 0.5, delay: reduceMotion ? 0 : 0.07, ease: UI_OUT }}
          className="mx-auto max-w-[62ch] text-[clamp(1.04rem,2.8vw,1.24rem)] text-[#e4dccf]"
        >
          Cultivamos especies adaptógenas y comestibles de manera 100% agroecológica en el Valle del Conlara. Elaboramos
          dobles extractos, hongos frescos de estación, conservas artesanales en aceite de oliva y fitoterapia regional.
        </motion.p>

        {/* Support: brecha decreciente (120ms), interactuable de inmediato */}
        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0.2 : 0.48, delay: reduceMotion ? 0 : 0.12, ease: UI_OUT }}
          className="mt-[2.2rem] flex flex-wrap justify-center gap-4"
        >
          <a
            href="#productos"
            className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full border-[1.5px] border-transparent bg-amber px-[1.8rem] py-[0.9rem] text-[1.03rem] font-semibold tracking-[0.015em] text-on-accent no-underline transition-[transform,background-color,box-shadow] duration-[160ms] ease-ui-out hover-fine:-translate-y-0.5 hover-fine:bg-amber-light hover-fine:shadow-[0_10px_28px_rgba(212,140,62,0.32)] active:scale-[0.97] sm:w-auto"
          >
            <i className="fa-solid fa-basket-shopping" aria-hidden="true" /> Explorar catálogo
          </a>
          <a
            href="#especies"
            className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full border-[1.5px] border-ink/35 bg-bg/35 px-[1.8rem] py-[0.9rem] text-[1.03rem] font-semibold tracking-[0.015em] text-ink no-underline transition-[transform,border-color,color] duration-[160ms] ease-ui-out hover-fine:-translate-y-0.5 hover-fine:border-amber-light hover-fine:text-amber-light active:scale-[0.97] sm:w-auto"
          >
            <i className="fa-solid fa-book-open" aria-hidden="true" /> Guía de especies y cultivo
          </a>
        </motion.div>

        {/* Decoration: solo fade (160ms) */}
        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: reduceMotion ? 0 : 0.16, ease: UI_OUT }}
          className="mt-10 flex flex-col flex-wrap items-center justify-center gap-x-6 gap-y-[0.65rem] text-[0.94rem] text-[#d7cec0] sm:flex-row"
        >
          {HERO_TRUST.map((item) => (
            <li key={item.label}>
              <i className={`${item.icon} mr-[0.45rem] text-amber-light`} aria-hidden="true" />
              {item.label}
            </li>
          ))}
        </motion.ul>
      </motion.div>

      <a
        href="#nosotros"
        aria-label="Bajar a la siguiente sección"
        className="absolute bottom-6 left-1/2 hidden h-[46px] w-[46px] -translate-x-1/2 animate-float place-items-center rounded-full border border-ink/28 text-ink no-underline transition-[transform,border-color,color] duration-[160ms] ease-ui-out hover-fine:border-amber-light hover-fine:text-amber-light active:scale-[0.97] sm:grid"
      >
        <i className="fa-solid fa-chevron-down" aria-hidden="true" />
      </a>
    </section>
  );
}
