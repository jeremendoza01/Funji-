export function Toast({ toast, onPause, onResume }) {
  return (
    <div
      id="toast"
      role="status"
      aria-live="polite"
      onMouseEnter={onPause}
      onMouseLeave={onResume}
      className={`fixed top-[calc(76px+0.75rem)] left-1/2 z-[200] flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-2.5 rounded-full bg-ink px-5 py-[0.8rem] font-semibold text-bg shadow-card transition-[opacity,transform,visibility] duration-[260ms] ease-ui-out motion-reduce:transition-[opacity,visibility] ${
        toast.visible
          ? "visible pointer-events-auto translate-y-0 scale-100 opacity-100"
          : "invisible pointer-events-none -translate-y-full scale-[0.96] opacity-0 motion-reduce:translate-y-0 motion-reduce:scale-100"
      }`}
    >
      <i className={`fa-solid ${toast.icon} text-amber`} aria-hidden="true" />
      <span>{toast.message}</span>
    </div>
  );
}
