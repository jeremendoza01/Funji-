import { motion, AnimatePresence, useReducedMotion } from "motion/react";

export function Toast({ toast, onPause, onResume, onDismiss }) {
  const reduceMotion = useReducedMotion();

  const handleDragEnd = (_e, info) => {
    if (info.offset.y < -24 || info.velocity.y < -220) {
      onDismiss();
    }
  };

  return (
    <div
      id="toast"
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 top-[calc(76px+0.75rem)] z-[200] flex justify-center px-4"
    >
      <AnimatePresence>
        {toast.visible ? (
          <motion.div
            key={toast.id}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -22, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -18, scale: 0.96 }}
            transition={{ type: "spring", visualDuration: 0.28, bounce: 0.16 }}
            drag={reduceMotion ? false : "y"}
            dragConstraints={{ top: -80, bottom: 0 }}
            dragElastic={{ top: 0.4, bottom: 0.08 }}
            onDragEnd={handleDragEnd}
            onMouseEnter={onPause}
            onMouseLeave={onResume}
            className="pointer-events-auto flex max-w-full cursor-grab items-center gap-2.5 rounded-full bg-ink px-5 py-[0.8rem] font-semibold text-bg shadow-card active:cursor-grabbing"
          >
            <i className={`fa-solid ${toast.icon} text-amber`} aria-hidden="true" />
            <span>{toast.message}</span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
