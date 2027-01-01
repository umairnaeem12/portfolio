import { testimonials } from "../content/site";
import Pop from "./Pop";
import Section from "./Section";

const colours = ["bg-mint", "bg-yellow", "bg-pink"];

const Testimonials = () => {
  if (testimonials.length === 0) return null;

  return (
    <Section id="testimonials" title="What clients say">
      <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map(({ quote, name, role, company }, index) => (
          <Pop
            as="figure"
            key={`${name}-${company}`}
            delay={(index % 3) * 80}
            className={`tile flex flex-col justify-between gap-10 md:max-lg:[&:last-child:nth-child(odd)]:col-span-2 ${colours[index % colours.length]}`}
          >
            <blockquote className="text-2xl font-semibold leading-tight tracking-tight">
              <p>{quote}</p>
            </blockquote>
            <figcaption className="text-lg leading-snug">
              <span className="block font-bold">{name}</span>
              {role}, {company}
            </figcaption>
          </Pop>
        ))}
      </div>
    </Section>
  );
};

export default Testimonials;
