import { useRef } from "react";
import { TALLER_ITEMS } from "../data/taller";
import { Reveal } from "./Reveal";

export function TallerSection({ onOpenLightbox }) {
  const videoRefs = useRef([]);

  const handleVideoPlay = (playingIndex) => {
    videoRefs.current.forEach((video, idx) => {
      if (video && idx !== playingIndex && !video.paused) {
        video.pause();
      }
    });
  };

  return (
    <section id="taller" aria-labelledby="taller-title" className="py-[clamp(4rem,9vw,6.75rem)]">
      <div className="mx-auto w-[min(100%-2rem,1180px)]">
        <Reveal className="mx-auto mb-[clamp(2rem,5vw,3.25rem)] max-w-[720px] text-center">
          <p className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-light/35 bg-amber-light/[0.08] px-4 py-[0.45rem] font-mono text-[0.76rem] leading-[1.2] font-semibold tracking-[0.13em] text-amber-light uppercase">
            Producción real · @fungi.concaran_adaptogenos
          </p>
          <h2
            id="taller-title"
            className="mt-[0.9rem] mb-3 font-brand text-[clamp(1.95rem,5.2vw,3.05rem)] tracking-[-0.015em]"
          >
            Desde nuestro taller en Concarán
          </h2>
          <p className="text-muted">
            Mirá nuestras fichas audiovisuales, el frasco real de conserva regional y nuestra nueva identidad visual
            inspirada en la red de micelio y la flora serrana.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 min-[1080px]:grid-cols-4">
          {TALLER_ITEMS.map((item, idx) => (
            <Reveal
              key={item.id}
              as="article"
              delay={idx}
              className="flex flex-col overflow-hidden rounded-[20px] border border-line bg-surface transition-all duration-[250ms] ease-smooth hover:-translate-y-1 hover:border-amber-light/45"
            >
              {item.type === "video" ? (
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#120f0b]">
                  <video
                    ref={(el) => {
                      videoRefs.current[idx] = el;
                    }}
                    controls
                    playsInline
                    preload="metadata"
                    poster={item.poster}
                    onPlay={() => handleVideoPlay(idx)}
                    className="h-full w-full bg-[#0b0907] object-cover"
                  >
                    <source src={item.src} type="video/mp4" />
                    Tu navegador no soporta la reproducción de video.
                  </video>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      src: item.src,
                      alt: item.lightboxAlt,
                      caption: item.caption,
                    })
                  }
                  className="group relative block aspect-[4/5] w-full overflow-hidden border-0 bg-[#120f0b] p-0 text-left"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[550ms] ease-smooth group-hover:scale-105"
                  />
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-[0.4rem] rounded-full border border-ink/25 bg-bg/82 px-3 py-[0.4rem] font-mono text-[0.72rem] text-ink backdrop-blur-[6px]">
                    <i className="fa-solid fa-magnifying-glass-plus" aria-hidden="true" /> {item.zoomLabel}
                  </span>
                </button>
              )}

              <div className="flex flex-1 flex-col gap-[0.45rem] p-[1.15rem]">
                <p className="font-mono text-[0.73rem] tracking-[0.09em] text-muted uppercase">
                  {item.kicker}
                </p>
                <h3 className="font-brand text-[1.16rem]">{item.title}</h3>
                <p className="text-[0.92rem] text-muted">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
