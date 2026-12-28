import { motion, useReducedMotion } from "motion/react";

// Retrasos decrecientes (no uniformes) según choreograph / motion.dev
const STAGGER_SEC = [0, 0.05, 0.09, 0.12, 0.145];
const MOTION_TAGS = {
  div: motion.div,
  li: motion.li,
  article: motion.article,
  p: motion.p,
};

export function Reveal({
  as = "div",
  delay = 0,
  forceVisible = false,
  className = "",
  style,
  children,
  ...rest
}) {
  const reduceMotion = useReducedMotion();
  const Tag = MOTION_TAGS[as] || motion.div;
  const delaySec = STAGGER_SEC[Math.min(delay, STAGGER_SEC.length - 1)] ?? 0;

  if (forceVisible) {
    return (
      <Tag className={className} style={style} {...rest}>
        {children}
      </Tag>
    );
  }

  return (
    <Tag
      initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: reduceMotion ? 0.2 : 0.46,
        delay: reduceMotion ? 0 : delaySec,
        ease: [0.23, 1, 0.32, 1],
      }}
      className={className}
      style={style}
      {...rest}
    >
      {children}
    </Tag>
  );
}
