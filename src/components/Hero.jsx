import { useEffect, useState } from "react";

import { hero } from "../content/site";
import Block from "./Block";
import HeroBlocks from "./HeroBlocks";
import Portrait from "./Portrait";

const delay = (ms) => ({ "--delay": `${ms}ms` });

const Headline = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = setInterval(() => setIndex((current) => (current + 1) % hero.endings.length), 3200);
    return () => clearInterval(timer);
  }, []);

  return (
    <h1 className="relative text-[3.5rem] font-extrabold leading-[0.9] tracking-[-0.045em] sm:text-7xl lg:text-8xl xl:text-[clamp(5.25rem,6.6vw,7.75rem)]">
      <span className="sr-only">
        {hero.title} {hero.endings[0]}
      </span>
      <span aria-hidden="true">
        {hero.title}
        {/* Endings share one cell, so the longest sets the height. */}
        <span className="grid">
          {hero.endings.map((ending, i) => (
            <span
              key={ending}
              className={`col-start-1 row-start-1 max-w-[8ch] pb-3 text-yellow ${i === index ? "swap-in" : "invisible"}`}
            >
              {ending}
            </span>
          ))}
        </span>
      </span>
    </h1>
  );
};

const ServiceTile = ({ href, title, className, order, children }) => (
  <a
    href={href}
    style={delay(160 + order * 80)}
    className={`tile arrive group col-span-12 min-h-[14.5rem] md:col-span-4 md:max-xl:min-h-[18rem] ${className}`}
  >
    <h2 className="tile-title max-w-[11ch] transition-transform duration-300 ease-smooth group-hover:translate-x-1.5">
      {title}
    </h2>
    <div aria-hidden="true">{children}</div>
  </a>
);

const Hero = () => (
  <section data-loop className="mx-auto max-w-site px-4">
    <div className="grid grid-cols-12 gap-3.5 lg:min-h-[min(calc(100svh-6.25rem),62rem)] lg:grid-rows-[1fr_auto]">
      <div className="tile on-dark arrive col-span-12 flex min-h-[28rem] flex-col xl:min-h-[33.5rem] justify-between gap-10 bg-violet text-white sm:!p-12 lg:col-span-8">
        <HeroBlocks />
        <Headline />
        <div className="relative flex flex-wrap items-end justify-between gap-7">
          <p className="max-w-[38ch] text-xl font-medium leading-snug">{hero.intro}</p>
          <a href="#diagnosis" className="btn bg-yellow text-ink">
            Find what's stuck
          </a>
        </div>
      </div>

      <Portrait
        style={delay(80)}
        className="tile arrive col-span-12 flex min-h-[24rem] items-end bg-yellow lg:col-span-4"
      />

      <ServiceTile href="#assistants" order={0} title="Assistants that know your business" className="bg-pink">
        <div className="absolute bottom-5 right-6 grid justify-items-end gap-2 font-semibold">
          <span className="bubble rounded-[1.125rem] rounded-br bg-white px-4 py-2.5">Is this in stock?</span>
          <span style={delay(900)} className="bubble rounded-[1.125rem] rounded-bl bg-ink px-4 py-2.5 text-white">
            Yes, 14 left.
          </span>
        </div>
      </ServiceTile>

      <ServiceTile href="#agents" order={1} title="Agents that do the repeat work" className="bg-mint">
        <div className="absolute inset-x-0 bottom-6 h-16">
          {[
            ["emails", "pink"],
            ["documents", "yellow"],
            ["search", "lavender"],
            ["model", "ink"],
          ].map(([icon, look], i) => (
            <div key={icon} style={delay(i * -3000)} className="belt absolute inset-0">
              <Block icon={icon} look={look} iconClass="h-9 w-9" className="h-16 w-16 rounded-[1.125rem]" />
            </div>
          ))}
        </div>
      </ServiceTile>

      <ServiceTile href="#features" order={2} title="AI features in your product" className="bg-ink text-white">
        <div className="absolute bottom-6 right-7 flex h-28 gap-2.5">
          {["bg-pink", "bg-yellow", "bg-mint", "bg-[#8f6bff]"].map((colour, i) => (
            <span key={colour} style={delay(i * -450)} className={`level h-full w-7 rounded-2xl ${colour}`} />
          ))}
        </div>
      </ServiceTile>
    </div>
  </section>
);

export default Hero;
