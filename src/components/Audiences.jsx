import { audiences, marketFact } from "../content/site";
import LineIcon from "./LineIcon";
import Pop from "./Pop";
import Section from "./Section";

const Audiences = () => (
  <Section
    id="who"
    title="Who I can help most"
    intro="Small and mid-sized teams with a real task to hand over, and no AI engineer of their own."
  >
    <Pop className="tile bg-white !p-0">
      <ul className="grid divide-y divide-line lg:grid-cols-3 lg:divide-x lg:divide-y-0">
        {audiences.map(({ icon, name, who, need, start }) => (
          <li key={name} className="flex flex-col p-6 sm:p-9">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-page text-violet">
              <LineIcon name={icon} className="h-7 w-7" />
            </span>
            <h3 className="tile-title mt-6">{name}</h3>
            <p className="mt-2 text-lg leading-snug text-muted">{who}</p>
            <p className="mb-6 mt-5 text-lg leading-snug">{need}</p>
            <p className="mt-auto border-t border-line pt-5 text-lg leading-snug">
              <span className="block font-bold">Good first step</span>
              {start}
            </p>
          </li>
        ))}
      </ul>
    </Pop>

    <Pop className="tile on-dark mt-3.5 flex flex-col gap-4 bg-ink text-white sm:!p-9 md:flex-row md:items-center md:gap-10">
      <p className="text-7xl font-extrabold leading-none tracking-[-0.04em] text-yellow sm:text-8xl">
        {marketFact.figure}
      </p>
      <p className="max-w-3xl text-xl font-medium leading-snug sm:text-2xl">
        {marketFact.text}{" "}
        <a
          href={marketFact.source}
          target="_blank"
          rel="noreferrer"
          className="whitespace-nowrap text-base text-white/80 underline underline-offset-4 hover:text-white"
        >
          {marketFact.sourceName}
        </a>
      </p>
    </Pop>
  </Section>
);

export default Audiences;
