import { Fragment } from "react";
import { TICKER_ITEMS } from "../data/content";

function TickerTrack() {
  return (
    <div className="flex w-max min-w-full shrink-0 animate-marquee items-center gap-7 pr-7 whitespace-nowrap will-change-transform">
      {TICKER_ITEMS.map((item) => (
        <Fragment key={item}>
          <span className="inline-flex items-center leading-none">{item}</span>
          <span className="inline-flex items-center text-[0.45rem] leading-none opacity-65">
            <i className="fa-solid fa-circle-dot" />
          </span>
        </Fragment>
      ))}
    </div>
  );
}

export function Ticker() {
  return (
    <div
      aria-hidden="true"
      className="flex min-h-12 items-center overflow-hidden bg-amber py-[0.85rem] font-mono text-[0.84rem] leading-none font-semibold tracking-[0.11em] text-on-accent uppercase select-none"
    >
      <TickerTrack />
      <TickerTrack />
    </div>
  );
}
