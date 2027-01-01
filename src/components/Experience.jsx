import { experience, skills } from "../content/site";
import LineIcon from "./LineIcon";
import Pop from "./Pop";
import Section from "./Section";

const chips = ["bg-yellow text-ink", "bg-pink text-ink", "bg-mint text-ink", "bg-violet text-white"];

const SkillRow = ({ hidden }) => (
  <ul aria-hidden={hidden} className="flex shrink-0 gap-3 pr-3">
    {skills.map((skill, index) => (
      <li
        key={skill}
        className={`whitespace-nowrap rounded-full px-6 py-3.5 text-xl font-bold ${chips[index % chips.length]}`}
      >
        {skill}
      </li>
    ))}
  </ul>
);

// Same order as `experience`.
const tiles = ["bg-violet text-white on-dark", "bg-pink", "bg-mint"];

const Dot = ({ icon }) => (
  <span
    aria-hidden="true"
    className="career-dot relative grid h-11 w-11 place-items-center rounded-full border-2 border-violet bg-violet text-white lg:col-start-2 lg:row-start-1 lg:mt-8"
  >
    <LineIcon name={icon} />
  </span>
);

const Experience = () => (
  <Section
    id="experience"
    title="Building products since 2020"
    intro="I built web and mobile products first. Now I put AI inside them, so it works where people already are."
  >
    <ol>
      {experience.map(({ company, role, dates, summary, work }, index) => (
        <li
          key={company}
          className="relative grid grid-cols-[2.75rem_1fr] gap-x-3 pb-8 last:pb-0 lg:grid-cols-[13rem_2.75rem_1fr] lg:items-start lg:gap-x-6 lg:pb-3.5"
        >
          {index < experience.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-[1.3125rem] top-11 w-0.5 bg-line lg:-bottom-8 lg:left-[15.8125rem] lg:top-[4.75rem]"
            >
              <span className="career-line block h-full w-full bg-violet" />
            </span>
          )}
          <Dot icon={work[0].icon} />
          <p className="self-center text-lg font-bold lg:col-start-1 lg:row-start-1 lg:mt-8 lg:self-start lg:py-2 lg:text-right">
            {dates}
          </p>
          <Pop
            className={`tile col-start-2 mt-3 grid gap-7 lg:col-start-3 lg:row-start-1 lg:mt-0 lg:grid-cols-2 lg:items-center lg:gap-10 ${tiles[index]}`}
          >
            <div>
              <h3 className="text-3xl font-extrabold leading-none tracking-[-0.03em] sm:text-4xl">{company}</h3>
              <p className="mt-2 text-xl font-bold">{role}</p>
              <p className="mt-4 max-w-md text-lg leading-snug">{summary}</p>
            </div>
            <ul className="divide-y divide-line rounded-[1.25rem] bg-white px-5 text-ink">
              {work.map(({ icon, text }) => (
                <li key={text} className="flex items-center gap-3.5 py-3.5 font-semibold leading-snug">
                  <LineIcon name={icon} className="h-6 w-6 shrink-0 text-violet" />
                  {text}
                </li>
              ))}
            </ul>
          </Pop>
        </li>
      ))}
    </ol>

    <Pop data-loop className="marquee-frame mt-3.5 overflow-hidden rounded-tile bg-ink py-7">
      <h3 className="sr-only">What I work with</h3>
      <div className="marquee flex w-max">
        <SkillRow />
        <SkillRow hidden />
        <SkillRow hidden />
        <SkillRow hidden />
      </div>
    </Pop>
  </Section>
);

export default Experience;
