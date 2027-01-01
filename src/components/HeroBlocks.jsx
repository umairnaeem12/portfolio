import Block from "./Block";

// Dropped in this order: sources at the bottom, then the AI, then the answer.
// The row spacing leaves room for the side of each block, so they rest on each other.
const blocks = [
  { icon: "documents", label: "Documents", look: "yellow", spot: "bottom-2 left-0" },
  { icon: "emails", label: "Emails", look: "pink", spot: "bottom-2 left-[7rem]" },
  { icon: "data", label: "Your data", look: "mint", spot: "bottom-2 left-[14rem]" },
  { icon: "search", label: "Search", look: "lavender", spot: "bottom-[7.5rem] left-[3.5rem]" },
  { icon: "model", label: "AI model", look: "ink", spot: "bottom-[7.5rem] left-[10.5rem]" },
  { icon: "answer", label: "Answer", look: "mint", spot: "bottom-[14.5rem] left-[7rem]" },
];

const HeroBlocks = () => (
  <div aria-hidden="true" className="absolute right-8 top-10 hidden h-[21rem] w-[20.5rem] xl:block 2xl:right-12">
    <span className="floor absolute -bottom-7 -left-8 -right-8 h-16" />
    {blocks.map(({ icon, label, look, spot }, i) => (
      <span
        key={icon}
        style={{ "--delay": `${500 + i * 170}ms` }}
        className={`drop group absolute h-[6.5rem] w-[6.5rem] ${spot}`}
      >
        <Block
          icon={icon}
          label={label}
          look={look}
          delay={i * 420}
          iconClass="h-12 w-12"
          className="h-full w-full rounded-[1.5rem] transition-transform duration-500 ease-smooth group-hover:-translate-y-2"
        />
      </span>
    ))}
  </div>
);

export default HeroBlocks;
