import { planWeeks, steps } from "../content/site";
import LineIcon from "./LineIcon";
import Pop from "./Pop";
import Section from "./Section";

// Same order as `steps`.
const looks = [
  { bar: "bg-yellow text-ink", icon: "search" },
  { bar: "bg-pink text-ink", icon: "check" },
  { bar: "bg-mint text-ink", icon: "person" },
  { bar: "bg-violet text-white", icon: "document" },
];

const columns = "lg:grid-cols-[1.05fr_1.35fr_0.7fr] lg:gap-x-10 xl:gap-x-14";
const weeks = Array.from({ length: planWeeks }, (_, index) => index + 1);
const share = (amount) => `${(amount / planWeeks) * 100}%`;

const Process = () => (
  <Section
    id="process"
    title="From stuck to shipped in four steps"
    intro="An example plan for one AI assistant. You can stop or change direction after any step."
  >
    <Pop className="tile bg-white !px-5 !py-2 sm:!px-10">
      <div
        aria-hidden="true"
        className={`hidden border-b border-line py-5 font-semibold text-muted lg:grid ${columns}`}
      >
        <span>What I do</span>
        <span className="grid grid-cols-4">
          {weeks.map((week) => (
            <span key={week}>Week {week}</span>
          ))}
        </span>
        <span>What I need from you</span>
      </div>

      <ol className="divide-y divide-line">
        {steps.map(({ title, description, result, from, to, time, need }, index) => (
          <li key={title} className={`grid gap-y-6 py-8 lg:items-center lg:py-9 ${columns}`}>
            <div className="flex gap-4 sm:gap-5">
              <span
                aria-hidden="true"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-page text-lg font-bold"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="pt-1.5 text-2xl font-bold leading-tight tracking-tight sm:text-[1.75rem]">{title}</h3>
                <p className="mt-2 max-w-md text-lg leading-snug text-muted">{description}</p>
              </div>
            </div>

            <div className="relative self-stretch lg:-my-9">
              <div aria-hidden="true" className="absolute inset-0 hidden grid-cols-4 lg:grid">
                {weeks.map((week) => (
                  <span key={week} className="border-l border-dashed border-line" />
                ))}
              </div>
              <p className="mb-2 font-semibold text-muted lg:sr-only">{time}</p>
              <Pop className="plan-track relative flex items-center rounded-full bg-page lg:h-full lg:rounded-none lg:bg-transparent">
                <div
                  style={{ marginLeft: share(from), width: share(to - from) }}
                  className={`plan-bar flex h-3 items-center rounded-full lg:h-14 lg:rounded-2xl lg:px-3 min-[1400px]:gap-2.5 xl:px-4 ${looks[index].bar}`}
                >
                  <LineIcon name={looks[index].icon} className="hidden h-5 w-5 shrink-0 min-[1400px]:block" />
                  <span className="hidden whitespace-nowrap text-sm font-bold lg:block xl:text-base">{result}</span>
                </div>
              </Pop>
            </div>

            <dl className="grid gap-4 text-lg leading-snug sm:grid-cols-2 lg:block">
              <div className="lg:hidden">
                <dt className="font-bold">You get</dt>
                <dd className="text-muted">{result}</dd>
              </div>
              <div>
                <dt className="font-bold lg:sr-only">What I need from you</dt>
                <dd className="text-muted lg:text-ink">{need}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>
    </Pop>
  </Section>
);

export default Process;
