const Section = ({ id, title, intro, children }) => (
  <section id={id} className="mx-auto max-w-site px-4 pt-24 sm:pt-32">
    <div className="grid gap-5 px-2 sm:px-4 lg:grid-cols-[1.7fr_1fr] lg:items-end lg:gap-16">
      <h2 className="heading">{title}</h2>
      {intro && <p className="max-w-lg text-xl leading-snug text-muted">{intro}</p>}
    </div>
    <div className="mt-10 sm:mt-14">{children}</div>
  </section>
);

export default Section;
