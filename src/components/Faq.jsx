import { faqs } from "../content/site";
import LineIcon from "./LineIcon";
import Pop from "./Pop";
import Section from "./Section";

const Faq = () => (
  <Section id="faq" title="Questions people ask first">
    <Pop className="tile bg-white !py-2 sm:!px-10">
      <div className="divide-y divide-line">
        {faqs.map(({ question, answer }) => (
          <details key={question} className="faq group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-bold leading-tight tracking-tight sm:text-2xl [&::-webkit-details-marker]:hidden">
              {question}
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-page text-violet transition-transform duration-500 ease-smooth group-open:rotate-45">
                <LineIcon name="plus" />
              </span>
            </summary>
            <p className="max-w-3xl pb-7 pr-12 text-lg leading-snug sm:text-xl">{answer}</p>
          </details>
        ))}
      </div>
    </Pop>
  </Section>
);

export default Faq;
