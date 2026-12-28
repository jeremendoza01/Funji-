import { useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

export function LightboxModal({ media, onClose }) {
  const videoRef = useRef(null);
  const closeBtnRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!media) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        videoRef.current?.pause();
        onClose();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [media, onClose]);

  const handleClose = () => {
    videoRef.current?.pause();
    onClose();
  };

  const isVideo = media?.type === "video";

  return (
    <AnimatePresence>
      {media ? (
        <div
          id="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={isVideo ? "Video del producto" : "Imagen ampliada"}
          className="fixed inset-0 z-[160] grid place-items-center p-4"
        >
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#060504]/82 backdrop-blur-[6px]"
          />

          <motion.figure
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            transition={{
              type: "spring",
              visualDuration: 0.28,
              bounce: 0.12,
            }}
            className="relative z-10 w-fit max-w-[min(96vw,960px)]"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={handleClose}
              aria-label={isVideo ? "Cerrar video" : "Cerrar imagen"}
              className="absolute top-2 right-2 z-10 inline-grid h-[46px] w-[46px] place-items-center rounded-full border border-line bg-bg/88 text-[1.08rem] text-ink transition-[transform,border-color,color] duration-[160ms] ease-ui-out hover-fine:border-amber-light hover-fine:text-amber-light active:scale-[0.95]"
            >
              <i className="fa-solid fa-xmark" aria-hidden="true" />
            </button>

            {isVideo ? (
              <video
                ref={videoRef}
                key={media.src}
                controls
                autoPlay
                playsInline
                poster={media.poster}
                className="mx-auto max-h-[82vh] w-auto max-w-full rounded-[12px] bg-[#0b0907] shadow-card"
              >
                <source src={media.src} type="video/mp4" />
                Tu navegador no soporta la reproducción de video.
              </video>
            ) : (
              <img
                src={media.src}
                alt={media.alt || ""}
                className="mx-auto max-h-[82vh] w-auto max-w-full rounded-[12px] shadow-card"
              />
            )}

            {media.caption ? (
              <figcaption className="mt-3 text-center text-muted">{media.caption}</figcaption>
            ) : null}
          </motion.figure>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
