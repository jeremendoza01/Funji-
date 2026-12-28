import { useEffect, useRef, useState } from "react";

const MODAL_EXIT_MS = 200;

export function LightboxModal({ media, onClose }) {
  const dialogRef = useRef(null);
  const videoRef = useRef(null);
  const closeTimerRef = useRef(null);

  const [renderedMedia, setRenderedMedia] = useState(media);
  const [visualOpen, setVisualOpen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    clearTimeout(closeTimerRef.current);

    if (media) {
      setRenderedMedia(media);
      if (!dialog.open) {
        if (typeof dialog.showModal === "function") dialog.showModal();
        else dialog.setAttribute("open", "");
      }
      const raf = requestAnimationFrame(() => setVisualOpen(true));
      return () => cancelAnimationFrame(raf);
    }

    videoRef.current?.pause();
    setVisualOpen(false);
    if (dialog.open) {
      closeTimerRef.current = setTimeout(() => {
        if (dialog.open) dialog.close();
        setRenderedMedia(null);
      }, MODAL_EXIT_MS);
    } else {
      setRenderedMedia(null);
    }
    return () => clearTimeout(closeTimerRef.current);
  }, [media]);

  const handleClose = () => {
    videoRef.current?.pause();
    onClose();
  };

  const handleCancel = (e) => {
    e.preventDefault();
    handleClose();
  };

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) handleClose();
  };

  const active = renderedMedia;
  const isVideo = active?.type === "video";

  return (
    <dialog
      ref={dialogRef}
      id="lightbox"
      data-state={visualOpen ? "open" : "closed"}
      aria-label={isVideo ? "Video del producto" : "Imagen ampliada"}
      onCancel={handleCancel}
      onClick={handleBackdropClick}
      className={`w-fit max-w-[min(96vw,960px)] origin-center transition-[opacity,transform] ease-ui-out motion-reduce:transition-opacity ${
        visualOpen
          ? "scale-100 opacity-100 duration-[250ms]"
          : "scale-[0.96] opacity-0 duration-[200ms] motion-reduce:scale-100"
      }`}
    >
      <figure className="relative">
        <button
          type="button"
          onClick={handleClose}
          aria-label={isVideo ? "Cerrar video" : "Cerrar imagen"}
          className="absolute top-2 right-2 z-10 inline-grid h-[46px] w-[46px] place-items-center rounded-full border border-line bg-bg/88 text-[1.08rem] text-ink transition-[transform,border-color,color] duration-[160ms] ease-ui-out hover-fine:border-amber-light hover-fine:text-amber-light active:scale-[0.95]"
        >
          <i className="fa-solid fa-xmark" aria-hidden="true" />
        </button>

        {active ? (
          <>
            {isVideo ? (
              <video
                ref={videoRef}
                key={active.src}
                controls
                autoPlay
                playsInline
                poster={active.poster}
                className="mx-auto max-h-[82vh] w-auto max-w-full rounded-[12px] bg-[#0b0907] shadow-card"
              >
                <source src={active.src} type="video/mp4" />
                Tu navegador no soporta la reproducción de video.
              </video>
            ) : (
              <img
                src={active.src}
                alt={active.alt || ""}
                className="mx-auto max-h-[82vh] w-auto max-w-full rounded-[12px] shadow-card"
              />
            )}
            {active.caption ? (
              <figcaption className="mt-3 text-center text-muted">{active.caption}</figcaption>
            ) : null}
          </>
        ) : null}
      </figure>
    </dialog>
  );
}
