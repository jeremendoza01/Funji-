import { useScrollReveal } from "../hooks/useScrollReveal";

export function Reveal({
  as = "div",
  delay = 0,
  forceVisible = false,
  className = "",
  style,
  children,
  ...rest
}) {
  const [ref, isVisible] = useScrollReveal();
  const shown = forceVisible || isVisible;
  const Tag = as;

  return (
    <Tag
      ref={ref}
      className={`transition-[opacity,transform] duration-700 ease-smooth ${
        shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
      style={{
        transitionDelay: delay ? `${delay * 85}ms` : undefined,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
