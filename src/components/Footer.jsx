import { CONFIG, waLink, scrollToTop } from "../config";
import { SCIENTIFIC_SOURCES } from "../data/content";

const FOOTER_LINKS = [
  { href: "#especies", label: "Guía de especies" },
  { href: "#cultivo", label: "Cómo cultivamos" },
  { href: "#productos", label: "Catálogo" },
  { href: "#faq", label: "Preguntas frecuentes" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-[#090806] pt-14 pb-6 text-[0.94rem] text-muted">
      <div className="mx-auto grid w-[min(100%-2rem,1180px)] grid-cols-1 justify-items-center gap-8 text-center min-[720px]:grid-cols-[1.35fr_1fr_1fr] min-[720px]:justify-items-start min-[720px]:text-left">
        <div>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToTop();
            }}
            className="inline-flex items-center gap-[0.7rem] rounded-full no-underline transition-transform duration-[160ms] ease-ui-out active:scale-[0.97]"
          >
            <img
              src="/images/logo-mark.jpg"
              alt=""
              width={44}
              height={44}
              loading="lazy"
              className="h-11 w-11 shrink-0 rounded-full border-[1.5px] border-amber-light/45 bg-[#120f0b] object-cover"
            />
            <span className="flex flex-col text-left leading-[1.05]">
              <span className="font-brand text-[1.32rem] font-bold tracking-[-0.01em] text-ink">
                {CONFIG.brand}
              </span>
              <span className="mt-[0.18rem] font-mono text-[0.62rem] tracking-[0.16em] text-amber-light uppercase">
                {CONFIG.tagline}
              </span>
            </span>
          </a>
          <p className="mx-auto mt-4 max-w-[34ch] min-[720px]:mx-0">
            Hongos medicinales, comestibles gourmet y fitoterapia de cultivo 100% agroecológico en Concarán, San Luis.
          </p>
        </div>

        <nav aria-label="Secciones">
          <h2 className="mb-3 font-mono text-[0.82rem] tracking-[0.12em] text-ink uppercase">Secciones</h2>
          <ul>
            {FOOTER_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-block py-[0.38rem] no-underline transition-colors duration-150 ease-out hover-fine:text-amber-light"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-3 font-mono text-[0.82rem] tracking-[0.12em] text-ink uppercase">
            Fuentes confiables
          </h2>
          <ul>
            {SCIENTIFIC_SOURCES.map((src) => (
              <li key={src.href}>
                <a
                  href={src.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-[0.38rem] no-underline transition-colors duration-150 ease-out hover-fine:text-amber-light"
                >
                  {src.shortLabel}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex justify-center gap-2.5 min-[720px]:justify-start">
            <a
              href={CONFIG.instagramFungi}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Fungi Concarán"
              className="grid h-[46px] w-[46px] place-items-center rounded-full border border-line bg-surface text-[1.18rem] text-ink no-underline transition-[transform,background-color,color] duration-[160ms] ease-ui-out hover-fine:-translate-y-[3px] hover-fine:bg-amber hover-fine:text-on-accent active:scale-[0.95]"
            >
              <i className="fa-brands fa-instagram" aria-hidden="true" />
            </a>
            <a
              href={CONFIG.instagramSimbiosis}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Simbiosis Geo"
              className="grid h-[46px] w-[46px] place-items-center rounded-full border border-line bg-surface text-[1.18rem] text-ink no-underline transition-[transform,background-color,color] duration-[160ms] ease-ui-out hover-fine:-translate-y-[3px] hover-fine:bg-amber hover-fine:text-on-accent active:scale-[0.95]"
            >
              <i className="fa-solid fa-seedling" aria-hidden="true" />
            </a>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="grid h-[46px] w-[46px] place-items-center rounded-full border border-line bg-surface text-[1.18rem] text-ink no-underline transition-[transform,background-color,color] duration-[160ms] ease-ui-out hover-fine:-translate-y-[3px] hover-fine:bg-amber hover-fine:text-on-accent active:scale-[0.95]"
            >
              <i className="fa-brands fa-whatsapp" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex w-[min(100%-2rem,1180px)] flex-wrap justify-center gap-x-8 gap-y-3 border-t border-line pt-6 text-center text-[0.84rem] min-[720px]:justify-between min-[720px]:text-left">
        <p>
          La información educativa sobre hongos funcionales y fitoterapia es orientativa y no reemplaza la consulta
          médica profesional.
        </p>
        <p>© {year} {CONFIG.brand} · Concarán, San Luis</p>
      </div>
    </footer>
  );
}
