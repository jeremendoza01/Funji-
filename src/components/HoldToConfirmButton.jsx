import { useState, useRef, useEffect, useCallback } from "react";

const HOLD_DURATION_MS = 1400;

export function HoldToConfirmButton({
  label = "Mantener para vaciar lista",
  holdingLabel = "Soltá para cancelar…",
  onConfirm,
}) {
  const [holding, setHolding] = useState(false);
  const buttonRef = useRef(null);
  const timerRef = useRef(null);
  const activePointerIdRef = useRef(null);

  const cancelHold = useCallback(() => {
    clearTimeout(timerRef.current);
    timerRef.current = null;
    activePointerIdRef.current = null;
    setHolding(false);
  }, []);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const startHold = useCallback(() => {
    clearTimeout(timerRef.current);
    setHolding(true);
    // Disparar siempre por temporizador, nunca por transitionend (RECIPES.md)
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      activePointerIdRef.current = null;
      setHolding(false);
      onConfirm();
    }, HOLD_DURATION_MS);
  }, [onConfirm]);

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    if (activePointerIdRef.current !== null) return;
    activePointerIdRef.current = e.pointerId;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    startHold();
  };

  const handlePointerMove = (e) => {
    if (!holding || activePointerIdRef.current !== e.pointerId) return;
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;
    const inside =
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom;
    if (!inside) cancelHold();
  };

  const handleKeyDown = (e) => {
    if (e.repeat) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      startHold();
    }
  };

  const handleKeyUp = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      cancelHold();
    }
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      data-holding={holding || undefined}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={cancelHold}
      onPointerCancel={cancelHold}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
      onBlur={cancelHold}
      className={`relative min-h-[44px] w-full overflow-hidden rounded-full border border-line bg-surface/60 px-4 py-2 text-[0.9rem] font-medium text-muted select-none transition-[transform,border-color,color] duration-[160ms] ease-ui-out hover-fine:border-danger/45 hover-fine:text-danger ${
        holding ? "scale-[0.97] border-danger/60" : "scale-100"
      }`}
    >
      <span className="relative z-0 flex items-center justify-center gap-2">
        <i className="fa-solid fa-trash-can text-[0.82rem]" aria-hidden="true" />
        <span>{label}</span>
      </span>

      {/* Capa duplicada de alto contraste recortada con clip-path:
          progreso lineal lento al presionar (1.4s), retorno rápido al soltar (200ms ease-out) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center gap-2 bg-danger font-semibold text-on-accent"
        style={{
          clipPath: holding ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
          transition: holding
            ? `clip-path ${HOLD_DURATION_MS}ms linear`
            : "clip-path 200ms var(--ease-out)",
        }}
      >
        <i className="fa-solid fa-trash-can text-[0.82rem]" aria-hidden="true" />
        <span>{holdingLabel}</span>
      </span>
    </button>
  );
}
