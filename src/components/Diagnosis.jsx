import { useEffect, useRef, useState } from "react";

import { problems, systemNodes } from "../content/site";
import LineIcon from "./LineIcon";
import Pop from "./Pop";
import Section from "./Section";

const openingMessage = (label) =>
  `Hi Umair, I'd like help with our AI project. The main problem: ${label.charAt(0).toLowerCase()}${label.slice(1)}.\n\nSome background: `;

// Same order as systemNodes.
const blocks = [
  {
    colour: "bg-yellow text-ink",
    icon: "M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 3h6v4H9zM9 14l2 2 4-4",
  },
  {
    colour: "bg-pink text-ink",
    icon: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3ZM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  },
  {
    colour: "bg-violet text-white",
    icon: "M7 5h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM10 10h4v4h-4zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3",
  },
  { colour: "bg-mint text-ink", icon: "M12 3 5 6v5c0 4.5 2.9 8.3 7 10 4.1-1.7 7-5.5 7-10V6zM9 12l2 2 4-4" },
  {
    colour: "bg-ink text-white",
    icon: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1M16 3.3a4 4 0 0 1 0 7.4M18.5 14.5A6 6 0 0 1 22 20v1",
  },
];

const Chain = ({ broken, fixed }) => {
  const reach = fixed ? systemNodes.length - 1 : Math.max(broken - 1, 0);

  return (
    <div data-loop className="relative px-1 pt-16 sm:px-4 sm:pt-20 short:!pt-12">
      {/* As wide as one column, so each 100% moves the ball one block along. */}
      <div
        aria-hidden="true"
        className="absolute left-1 top-7 w-[calc((100%-0.5rem)/5)] transition-transform duration-1000 ease-in-out sm:left-4 sm:top-9 short:!top-2 sm:w-[calc((100%-2rem)/5)]"
        style={{ transform: `translateX(${reach * 100}%)` }}
      >
        <span className="hop mx-auto block h-7 w-7 rounded-full bg-ink sm:h-9 sm:w-9" />
      </div>

      <ol className="grid grid-cols-5">
        {systemNodes.map(({ name, detail }, index) => {
          const stuck = index === broken && !fixed;
          const waiting = index > broken && !fixed;
          return (
            <li key={name} className="text-center">
              <div
                aria-hidden="true"
                className={`mx-auto grid h-12 w-12 place-items-center rounded-2xl transition-[transform,background-color,color] duration-700 ease-smooth sm:h-24 sm:w-24 sm:rounded-[1.75rem] short:!h-16 short:!w-16 short:!rounded-2xl ${
                  waiting ? "bg-line text-muted/70" : blocks[index].colour
                } ${stuck ? "translate-y-3 rotate-[24deg] sm:translate-y-5" : ""}`}
              >
                <LineIcon d={blocks[index].icon} className="h-6 w-6 sm:h-11 sm:w-11 short:!h-8 short:!w-8" />
              </div>
              <p className="mt-7 text-[0.8125rem] font-bold leading-tight sm:mt-10 sm:text-xl short:!mt-7 short:!text-lg">
                {name}
                {index === broken && <span className="sr-only">{fixed ? " (fixed)" : " (broken here)"}</span>}
              </p>
              <p className="mt-1 hidden text-muted sm:block">{detail}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
};

// How much of the screen height to scroll for each problem.
const STEP = 0.45;

// Holds the panel in place and picks the next problem as the page scrolls. Where the panel doesn't fit
// on the screen, such as on phones, nothing is held and the buttons do the work.
const useScrollSteps = (count, onStep) => {
  const track = useRef(null);
  const panel = useRef(null);
  const report = useRef(onStep);
  report.current = onStep;
  const [length, setLength] = useState(0);

  useEffect(() => {
    const wide = matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const measure = () => {
      const top = parseFloat(getComputedStyle(panel.current).top);
      const fits = panel.current.offsetHeight + top <= window.innerHeight;
      setLength(wide.matches && fits ? Math.round(window.innerHeight * STEP) : 0);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(panel.current);
    window.addEventListener("resize", measure);
    wide.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      wide.removeEventListener("change", measure);
    };
  }, []);

  useEffect(() => {
    if (!length) return undefined;
    let shown = null;
    const onScroll = () => {
      const passed = panel.current.getBoundingClientRect().top - track.current.getBoundingClientRect().top;
      const step = Math.min(Math.floor(passed / length), count - 1);
      if (step === shown) return;
      shown = step;
      report.current(step);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [length, count]);

  // A click scrolls to that problem, so the page and the choice never disagree.
  const goTo = (step) => {
    if (!length) return report.current(step);
    const start = track.current.getBoundingClientRect().top + window.scrollY;
    const top = parseFloat(getComputedStyle(panel.current).top);
    return window.scrollTo({ top: start - top + (step + 0.5) * length, behavior: "smooth" });
  };

  return { track, panel, goTo, room: length * count };
};

const Diagnosis = ({ onDiscuss }) => {
  const [activeId, setActiveId] = useState(problems[0].id);
  const [fixed, setFixed] = useState(false);
  const active = problems.find(({ id }) => id === activeId);

  const { track, panel, goTo, room } = useScrollSteps(problems.length, (step) => {
    setActiveId(problems[step].id);
    setFixed(false);
  });

  return (
    <Section
      id="diagnosis"
      title="What's wrong with your AI?"
      intro="Pick the problem you're seeing. I'll show you which part is probably broken, and how I'd fix it."
    >
      <div ref={track}>
        <div ref={panel} className="top-24 grid gap-3.5 lg:sticky lg:grid-cols-12">
          <Pop className="tile on-dark bg-ink !p-4 text-white sm:!p-5 lg:col-span-4">
            <div role="group" aria-label="Your problem" className="grid h-full gap-2">
              {problems.map(({ id, label }, index) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={id === activeId}
                  onClick={() => goTo(index)}
                  className={`min-h-[3.5rem] rounded-[1.25rem] px-5 py-3 text-left text-xl font-bold leading-tight tracking-tight transition-colors duration-300 ${
                    id === activeId ? "bg-yellow text-ink" : "hover:bg-white/10"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </Pop>

          <Pop
            delay={80}
            className="tile flex flex-col justify-between gap-8 bg-white short:!gap-4 short:!p-4 lg:col-span-8"
          >
            <Chain broken={active.node} fixed={fixed} />

            <div
              className={`rounded-3xl p-5 transition-colors duration-300 sm:p-7 short:!p-4 ${fixed ? "bg-mint" : "bg-pink"}`}
            >
              {/* All the texts share one cell, so switching never changes the height. */}
              <div aria-live="polite" className="grid">
                {problems.flatMap((problem) =>
                  [false, true].map((isFix) => {
                    const shown = problem.id === activeId && isFix === fixed;
                    return (
                      <div
                        key={`${problem.id}-${isFix}`}
                        aria-hidden={!shown}
                        className={`col-start-1 row-start-1 ${shown ? "show" : "invisible"}`}
                      >
                        <p className="font-bold">{isFix ? "What I'd build" : "What's probably wrong"}</p>
                        <p className="mt-1.5 max-w-3xl text-2xl font-semibold leading-tight tracking-tight short:!text-xl">
                          {isFix ? problem.build : problem.cause}
                        </p>
                        {!isFix && <p className="mt-3 max-w-2xl text-lg leading-snug">First check: {problem.check}</p>}
                      </div>
                    );
                  }),
                )}
              </div>
              <div className="mt-6 flex flex-wrap gap-2.5 short:!mt-4">
                <button type="button" onClick={() => setFixed(!fixed)} className="btn min-w-[11rem] bg-ink text-white">
                  {fixed ? "Show the problem" : "Fix it"}
                </button>
                <a
                  href="#contact-form"
                  onClick={() => onDiscuss("Free AI check", openingMessage(active.label))}
                  className="btn bg-white text-ink"
                >
                  Talk to me about this
                </a>
              </div>
            </div>
          </Pop>
        </div>
        {/* Room to scroll while the panel is held. Padding would not count for a sticky element. */}
        <div style={{ height: room }} />
      </div>
    </Section>
  );
};

export default Diagnosis;
