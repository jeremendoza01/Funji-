import { useEffect, useRef } from "react";

export function LightboxModal({ image, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (image) {
      if (!dialog.open) {
        if (typeof dialog.showModal === "function") dialog.showModal();
        else dialog.setAttribute("open", "");
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [image]);

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      id="lightbox"
      aria-label="Imagen ampliada"
      onClose={onClose}
      onClick={handleBackdropClick}
      className="w-fit max-w-[min(96vw,960px)] open:animate-pop-fast"
    >
      <figure className="relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar imagen"
          className="absolute top-2 right-2 z-10 inline-grid h-[46px] w-[46px] place-items-center rounded-full border border-line bg-bg/88 text-[1.08rem] text-ink transition-colors duration-200 hover:border-amber-light hover:text-amber-light"
        >
          <i className="fa-solid fa-xmark" aria-hidden="true" />
        </button>
        {image ? (
          <>
            <img
              src={image.src}
              alt={image.alt || ""}
              className="mx-auto max-h-[82vh] w-auto max-w-full rounded-[12px] shadow-card"
            />
            {image.caption ? (
              <figcaption className="mt-3 text-center text-muted">{image.caption}</figcaption>
            ) : null}
          </>
        ) : null}
      </figure>
    </dialog>
  );
}
