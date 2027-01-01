import { clientWork } from "../content/site";
import LineIcon from "./LineIcon";
import Pop from "./Pop";
import Section from "./Section";

const tiles = ["bg-pink", "bg-mint", "bg-yellow"];

const ClientWork = () => (
  <Section id="work" title="Work I've done for clients" intro="Real projects. I leave out names to respect privacy.">
    <ul className="grid gap-3.5 lg:grid-cols-2">
      {clientWork.map(({ icon, client, title, problem, work, approach }, index) => (
        <Pop
          as="li"
          key={title}
          delay={index * 80}
          className={`tile flex flex-col sm:!p-10 ${tiles[index % tiles.length]}`}
        >
          <div className="flex items-center gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-ink text-white">
              <LineIcon name={icon} className="h-7 w-7" />
            </span>
            <p className="text-lg font-semibold leading-snug">{client}</p>
          </div>
          <h3 className="mb-8 mt-7 max-w-[16ch] text-4xl font-extrabold leading-none tracking-[-0.035em] sm:text-5xl">
            {title}
          </h3>
          <dl className="mt-auto divide-y divide-line rounded-[1.25rem] bg-white px-5 text-lg leading-snug sm:px-7">
            {[
              ["The need", problem],
              ["What I did", work],
              ["How I work on this", approach],
            ].map(([label, text]) => (
              <div key={label} className="gap-6 py-5 sm:grid sm:grid-cols-[9rem_1fr]">
                <dt className="font-bold">{label}</dt>
                <dd className="mt-1 sm:mt-0">{text}</dd>
              </div>
            ))}
          </dl>
        </Pop>
      ))}
    </ul>
  </Section>
);

export default ClientWork;
