export function Toast({ toast }) {
  return (
    <div
      id="toast"
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed top-[calc(76px+0.75rem)] left-1/2 z-[200] flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-2.5 rounded-full bg-ink px-5 py-[0.8rem] font-semibold text-bg shadow-card transition-all duration-300 ease-smooth ${
        toast.visible ? "translate-y-0 opacity-100" : "-translate-y-5 opacity-0"
      }`}
    >
      <i className={`fa-solid ${toast.icon} text-amber`} aria-hidden="true" />
      <span>{toast.message}</span>
    </div>
  );
}
