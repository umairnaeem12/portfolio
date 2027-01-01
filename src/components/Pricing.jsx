import { freeCheck, packages } from "../content/site";
import LineIcon from "./LineIcon";
import Pop from "./Pop";
import Section from "./Section";

// Same order as `packages`.
const looks = [
  { tile: "bg-pink", icon: "tool" },
  { tile: "bg-yellow", icon: "flow" },
  { tile: "bg-mint", icon: "clock" },
];

const Pricing = ({ onDiscuss }) => (
  <Section
    id="pricing"
    title="Clear prices, small first steps"
    intro="Start free. If we work together, you get a fixed price in writing before anything begins."
  >
    <Pop className="tile on-dark flex flex-col gap-7 bg-violet text-white sm:!p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
      <div>
        <h3 className="text-4xl font-extrabold leading-none tracking-[-0.035em] sm:text-5xl">{freeCheck.name}</h3>
        <p className="mt-4 max-w-2xl text-xl leading-snug">{freeCheck.text}</p>
      </div>
      <a href="#contact-form" onClick={() => onDiscuss(freeCheck.name)} className="btn shrink-0 bg-yellow text-ink">
        Get my free check
      </a>
    </Pop>

    <ul className="mt-3.5 grid gap-3.5 lg:grid-cols-3">
      {packages.map(({ name, bestFor, price, per, time, includes }, index) => (
        <Pop as="li" key={name} delay={index * 80} className={`tile flex flex-col ${looks[index].tile}`}>
          <div className="flex items-center justify-between gap-4">
            <h3 className="tile-title">{name}</h3>
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-ink text-white">
              <LineIcon name={looks[index].icon} className="h-7 w-7" />
            </span>
          </div>
          <p className="mt-4 text-lg leading-snug lg:min-h-[3.1rem]">{bestFor}</p>
          <p className="mt-7 flex flex-wrap items-baseline gap-x-2 text-lg font-semibold">
            From
            <span className="text-6xl font-extrabold leading-none tracking-[-0.045em]">{price}</span>
            {per}
          </p>
          <p className="mt-3 text-lg">{time}</p>
          <ul className="my-7 flex-1 divide-y divide-line rounded-[1.25rem] bg-white px-5">
            {includes.map((item) => (
              <li key={item} className="flex items-center gap-3 py-3.5 font-semibold leading-snug">
                <LineIcon name="check" className="h-5 w-5 shrink-0 text-violet" />
                {item}
              </li>
            ))}
          </ul>
          <a href="#contact-form" onClick={() => onDiscuss(name)} className="btn bg-ink text-white">
            Ask about {name}
          </a>
        </Pop>
      ))}
    </ul>
    <p className="mt-5 px-2 text-lg text-muted sm:px-4">
      Prices are in US dollars. AI model and hosting fees are separate and paid from your own accounts.
    </p>
  </Section>
);

export default Pricing;
