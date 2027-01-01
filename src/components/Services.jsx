import { useEffect, useRef } from "react";

import { services } from "../content/site";
import LineIcon from "./LineIcon";
import Section from "./Section";
import { AgentDemo, AssistantDemo, FeatureDemo } from "./ServiceDemos";

// Same order as `services`. The ids are the targets of the hero tiles.
const looks = [
  {
    id: "assistants",
    icon: "chat",
    Demo: AssistantDemo,
    tile: "bg-pink",
    badge: "bg-ink text-white",
    rule: "border-ink/15",
  },
  { id: "agents", icon: "flow", Demo: AgentDemo, tile: "bg-mint", badge: "bg-ink text-white", rule: "border-ink/15" },
  {
    id: "features",
    icon: "app",
    Demo: FeatureDemo,
    tile: "on-dark bg-ink text-white",
    badge: "bg-white text-ink",
    rule: "border-white/20",
  },
];

// The cards stack while scrolling. CSS needs each card's height, so a card taller than the screen
// stops only once its end is visible.
const useStack = () => {
  const stack = useRef(null);

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      entries.forEach(({ target }) => target.style.setProperty("--height", `${target.offsetHeight}px`));
    });
    [...stack.current.children].forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  // Tabbing back into a covered card would leave the focus hidden, so scroll to where that card is on top.
  const uncover = ({ target }) => {
    const cards = [...stack.current.children];
    const index = cards.findIndex((card) => card.contains(target));
    const next = cards[index + 1];
    if (!next || !target.matches(":focus-visible")) return;
    if (next.getBoundingClientRect().top >= target.getBoundingClientRect().bottom) return;
    const gap = parseFloat(getComputedStyle(stack.current).rowGap);
    const above = cards.slice(0, index).reduce((total, card) => total + card.offsetHeight + gap, 0);
    const top = stack.current.getBoundingClientRect().top + window.scrollY + above;
    window.scrollTo({ top: top - parseFloat(getComputedStyle(cards[index]).top) });
  };

  return { ref: stack, onFocus: uncover };
};

const Services = () => {
  const stack = useStack();
  return (
    <Section
      id="services"
      title="Three ways I can help"
      intro="Each one has a small working example. Try the buttons to see how it behaves, including when it isn't sure."
    >
      <div {...stack} className="stack grid">
        {services.map(({ title, description, points }, index) => {
          const { id, icon, Demo, tile, badge, rule } = looks[index];
          return (
            <article
              key={title}
              id={id}
              style={{ "--index": index }}
              className={`tile stack-card grid scroll-mt-4 items-center gap-10 sm:!p-12 lg:grid-cols-2 lg:gap-16 ${tile}`}
            >
              <div className={index % 2 ? "lg:order-2" : ""}>
                <span className={`grid h-16 w-16 place-items-center rounded-[1.25rem] ${badge}`}>
                  <LineIcon name={icon} className="h-8 w-8" />
                </span>
                <h3 className="mt-7 max-w-[14ch] text-4xl font-extrabold leading-none tracking-[-0.035em] sm:text-[3.25rem]">
                  {title}
                </h3>
                <p className="mt-5 max-w-md text-xl leading-snug">{description}</p>
                <ul className="mt-8 max-w-md">
                  {points.map((point) => (
                    <li
                      key={point}
                      className={`flex items-center gap-3.5 border-t py-3.5 text-lg font-semibold ${rule}`}
                    >
                      <LineIcon name="check" className="h-5 w-5 shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <Demo />
            </article>
          );
        })}
      </div>
    </Section>
  );
};

export default Services;
