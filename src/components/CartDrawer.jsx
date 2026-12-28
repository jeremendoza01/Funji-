import { useEffect, useRef } from "react";
import { CONFIG, openWhatsApp } from "../config";

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
  formatCartText,
}) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) {
        if (typeof dialog.showModal === "function") dialog.showModal();
        else dialog.setAttribute("open", "");
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) onClose();
  };

  const handleSend = () => {
    openWhatsApp(
      `¡Hola ${CONFIG.brand}! 🍄 Quiero consultar por estos productos:\n${formatCartText()}\n\n¿Me pasan precio y disponibilidad?`
    );
  };

  const handleClear = () => {
    if (!window.confirm("¿Querés vaciar tu lista de consulta?")) return;
    onClear();
    closeBtnRef.current?.focus();
  };

  const hasItems = items.length > 0;

  return (
    <dialog
      ref={dialogRef}
      id="cart"
      aria-labelledby="cart-title"
      onClose={onClose}
      onClick={handleBackdropClick}
      className="ml-auto h-[100dvh] w-[min(100vw,420px)] border-l border-line bg-bg-2 open:flex open:animate-slide-in open:flex-col"
    >
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <h2 id="cart-title" className="flex items-center gap-2.5 font-brand text-[1.3rem]">
          <i className="fa-solid fa-basket-shopping text-amber-light" aria-hidden="true" /> Mi consulta
        </h2>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="inline-grid h-[46px] w-[46px] place-items-center rounded-full border border-line bg-bg/45 text-[1.08rem] text-ink transition-colors duration-200 hover:border-amber-light hover:text-amber-light"
        >
          <i className="fa-solid fa-xmark" aria-hidden="true" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-5">
        <p className="mb-4 flex gap-2.5 rounded-[12px] bg-surface px-4 py-[0.85rem] text-[0.9rem] text-muted">
          <i className="fa-solid fa-circle-info mt-1 text-amber-light" aria-hidden="true" />
          <span>
            No es un pago online: armá tu lista y envianosla por WhatsApp para confirmar precios, cosecha disponible y
            asesoramiento.
          </span>
        </p>

        {hasItems ? (
          <ul>
            {items.map((item) => (
              <li
                key={item.id}
                className="grid animate-fade-fast grid-cols-[60px_1fr_auto] items-center gap-[0.9rem] border-b border-line py-[0.9rem]"
              >
                <img
                  src={item.img}
                  alt=""
                  width={60}
                  height={60}
                  className="h-[60px] w-[60px] rounded-[12px] object-cover"
                />
                <div>
                  <p className="text-[0.96rem] leading-[1.3] font-semibold">{item.name}</p>
                  <div
                    role="group"
                    aria-label={`Cantidad de ${item.name}`}
                    className="mt-[0.45rem] inline-flex items-center rounded-full border border-line"
                  >
                    <button
                      type="button"
                      aria-label="Restar uno"
                      disabled={item.qty <= 1}
                      onClick={() => onUpdateQty(item.id, -1)}
                      className="grid h-[38px] w-[38px] place-items-center rounded-full border-0 bg-transparent transition-colors duration-200 hover:not-disabled:text-amber-light disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <i className="fa-solid fa-minus" aria-hidden="true" />
                    </button>
                    <output aria-live="polite" className="min-w-[1.8rem] text-center font-bold">
                      {item.qty}
                    </output>
                    <button
                      type="button"
                      aria-label="Sumar uno"
                      disabled={item.qty >= 20}
                      onClick={() => onUpdateQty(item.id, 1)}
                      className="grid h-[38px] w-[38px] place-items-center rounded-full border-0 bg-transparent transition-colors duration-200 hover:not-disabled:text-amber-light disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <i className="fa-solid fa-plus" aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label={`Quitar ${item.name}`}
                  onClick={() => onRemove(item.id)}
                  className="inline-grid h-[46px] w-[46px] place-items-center rounded-full border border-transparent bg-transparent text-[1.08rem] text-muted transition-colors duration-200 hover:text-danger"
                >
                  <i className="fa-solid fa-trash-can" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="grid justify-items-center gap-4 px-4 py-12 text-center text-muted">
            <i className="fa-solid fa-seedling text-[2.7rem] text-amber opacity-65" aria-hidden="true" />
            <p>Todavía no agregaste productos a tu consulta.</p>
            <a
              href="#productos"
              onClick={onClose}
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border-[1.5px] border-ink/35 bg-bg/35 px-6 py-3 font-semibold text-ink no-underline transition-all duration-200 ease-smooth hover:-translate-y-0.5 hover:border-amber-light hover:text-amber-light"
            >
              Ver catálogo
            </a>
          </div>
        )}
      </div>

      {hasItems ? (
        <div className="grid gap-[0.4rem] border-t border-line p-5">
          <button
            type="button"
            onClick={handleSend}
            className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full border-[1.5px] border-transparent bg-amber px-[1.8rem] py-[0.9rem] text-[1.03rem] font-semibold tracking-[0.015em] text-on-accent transition-all duration-200 ease-smooth hover:-translate-y-0.5 hover:bg-amber-light hover:shadow-[0_10px_28px_rgba(212,140,62,0.32)] active:translate-y-px"
          >
            <i className="fa-brands fa-whatsapp" aria-hidden="true" /> Enviar consulta por WhatsApp
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="min-h-[44px] border-0 bg-transparent text-muted underline underline-offset-[3px] transition-colors duration-200 hover:text-danger"
          >
            Vaciar lista
          </button>
        </div>
      ) : null}
    </dialog>
  );
}
