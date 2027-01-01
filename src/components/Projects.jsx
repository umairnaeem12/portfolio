import { useEffect, useRef, useState } from "react";

import { aiProjects, liveProject } from "../content/site";
import Frame from "./Frame";
import LineIcon from "./LineIcon";
import Pop from "./Pop";
import ProjectView from "./ProjectViews";
import Section from "./Section";

const STEP_MS = 4200;

// Same order as `aiProjects`.
const looks = [
  { colour: "bg-mint", icon: "chat" },
  { colour: "bg-pink", icon: "person" },
  { colour: "bg-yellow", icon: "search" },
];

const stepIcons = {
  chat: "chat",
  scores: "search",
  document: "document",
  fields: "list",
  calls: "tool",
  answer: "check",
};

const Projects = () => {
  const stage = useRef(null);
  const [projectIndex, setProjectIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  const project = aiProjects[projectIndex];
  const { colour, icon } = looks[projectIndex];
  const last = project.steps.length - 1;

  // Plays once by itself when it comes into view.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setPlaying(true);
        observer.disconnect();
      },
      { threshold: 0.6 },
    );
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setTimeout(() => {
      if (stepIndex < last) setStepIndex(stepIndex + 1);
      else setPlaying(false);
    }, STEP_MS);
    return () => clearTimeout(timer);
  }, [playing, projectIndex, stepIndex, last]);

  const openProject = (index) => {
    setProjectIndex(index);
    setStepIndex(0);
    setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches);
  };

  const openStep = (index) => {
    setStepIndex(index);
    setPlaying(false);
  };

  const togglePlay = () => {
    if (!playing && stepIndex === last) setStepIndex(0);
    setPlaying(!playing);
  };

  return (
    <Section
      id="projects"
      title="See how the AI works inside"
      intro={
        <>
          This is {liveProject.name}, a support agent I designed and built. The demo store is made up, but the agent is
          real and live.
        </>
      }
    >
      <div role="group" aria-label="Parts of the agent" className="grid gap-3.5 lg:grid-cols-3">
        {aiProjects.map(({ id, name, kind }, index) => {
          const active = index === projectIndex;
          return (
            <Pop key={id} delay={index * 80}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => openProject(index)}
                className={`flex h-full w-full items-center gap-4 rounded-tile p-5 text-left transition-colors duration-300 sm:p-6 ${
                  active ? looks[index].colour : "bg-white hover:bg-white/60"
                }`}
              >
                <span
                  className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl transition-colors duration-300 ${
                    active ? "bg-ink text-white" : "bg-page text-ink"
                  }`}
                >
                  <LineIcon name={looks[index].icon} className="h-7 w-7" />
                </span>
                <span>
                  <span className="block text-xl font-bold leading-tight tracking-tight sm:text-2xl">{name}</span>
                  <span className="mt-1 block leading-snug">{kind}</span>
                </span>
              </button>
            </Pop>
          );
        })}
      </div>

      <div ref={stage} className="mt-3.5 grid gap-3.5 lg:grid-cols-12">
        <Pop className="tile on-dark flex flex-col bg-ink text-white max-lg:order-2 lg:col-span-5">
          <p className="text-xl font-medium leading-snug max-sm:min-h-[6.875rem]">{project.summary}</p>

          <ol className="mt-7 flex-1">
            {project.steps.map(({ title, text, view }, index) => {
              const active = index === stepIndex;
              const done = index < stepIndex;
              return (
                <li key={title} className="relative pb-3 last:pb-0 lg:pb-6">
                  {index < last && (
                    <span aria-hidden="true" className="absolute bottom-0 left-[1.3125rem] top-11 w-0.5 bg-white/20">
                      {(done || (active && playing)) && (
                        <span className={`block h-full bg-yellow ${done ? "" : "timer"}`} />
                      )}
                    </span>
                  )}
                  <button
                    type="button"
                    aria-current={active ? "step" : undefined}
                    onClick={() => openStep(index)}
                    className="group flex w-full gap-4 rounded-2xl text-left"
                  >
                    <span
                      aria-hidden="true"
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 transition-colors duration-300 ${
                        active || done
                          ? "border-yellow bg-yellow text-ink"
                          : "border-white/30 text-white/80 group-hover:border-white"
                      }`}
                    >
                      <LineIcon name={stepIcons[view.type]} />
                    </span>
                    <span className="flex-1">
                      <span
                        className={`block py-2 text-xl font-bold leading-7 tracking-tight ${
                          active ? "" : "text-white/80 group-hover:text-white"
                        }`}
                      >
                        {title}
                      </span>
                      <span
                        className={`grid transition-[grid-template-rows,visibility] duration-300 ${
                          active ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
                        }`}
                      >
                        <span className="overflow-hidden">
                          <span className="block min-h-[6.75rem] sm:min-h-[5.25rem] pb-2 text-lg leading-snug text-white/85">
                            {text}
                          </span>
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="mt-6 grid grid-cols-2 gap-2.5">
            <button type="button" onClick={togglePlay} className="btn bg-white !px-4 text-ink">
              {playing ? "Pause" : stepIndex === last ? "Play again" : "Play steps"}
            </button>
            <a href={liveProject.demo} target="_blank" rel="noreferrer" className="btn bg-yellow !px-4 text-ink">
              Try it live
            </a>
          </div>
          <a
            href={liveProject.code}
            target="_blank"
            rel="noreferrer"
            className="mx-auto mt-4 font-semibold text-white/85 underline underline-offset-4 hover:text-white"
          >
            See the code on GitHub
          </a>
        </Pop>

        <Pop
          delay={80}
          className={`tile flex !p-4 transition-colors duration-300 sm:!p-8 lg:col-span-7 lg:!p-10 ${colour}`}
        >
          <Frame icon={icon} title={liveProject.name} label="Live project" height="min-h-[31rem] sm:min-h-[33rem]">
            <div
              key={`${project.id}-${stepIndex}`}
              aria-live={playing ? "off" : "polite"}
              className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center"
            >
              <ProjectView {...project.steps[stepIndex].view} />
            </div>
          </Frame>
        </Pop>
      </div>
    </Section>
  );
};

export default Projects;
