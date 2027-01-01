import LineIcon from "./LineIcon";

const delay = (index) => ({ "--delay": `${120 + index * 130}ms` });

const Avatar = ({ icon, tone }) => (
  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${tone}`}>
    <LineIcon name={icon} />
  </span>
);

const Label = ({ children }) => <p className="mb-3 font-semibold text-muted">{children}</p>;

const Chat = ({ from, message }) => (
  <div className="show">
    <p className="flex items-center gap-3 font-semibold">
      <Avatar icon="person" tone="bg-ink text-white" />
      {from}
    </p>
    <p className="mt-4 rounded-3xl rounded-tl-md bg-violet p-5 text-2xl font-semibold leading-snug tracking-tight text-white sm:p-7 sm:text-[1.75rem]">
      {message}
    </p>
  </div>
);

const Scores = ({ label, items, keep }) => (
  <div>
    <Label>{label}</Label>
    <ul className="divide-y divide-line rounded-2xl border border-line">
      {items.map(({ name, score }, index) => {
        const kept = index < keep;
        return (
          <li key={name} style={delay(index)} className="show px-4 py-3 sm:px-5 sm:py-3.5">
            <div
              className={`flex items-center justify-between gap-4 max-sm:text-sm ${kept ? "font-bold" : "text-muted"}`}
            >
              <span>{name}</span>
              <span className="flex items-center gap-2 tabular-nums">
                {score}%
                <span
                  className={`grid h-5 w-5 place-items-center rounded-full ${kept ? "bg-violet text-white" : "bg-page"}`}
                >
                  {kept && <LineIcon name="check" className="h-3 w-3" />}
                </span>
              </span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-page">
              <div className="h-full" style={{ width: `${score}%` }}>
                <div
                  style={delay(index + 1)}
                  className={`fill h-full rounded-full ${kept ? "bg-violet" : "bg-[#b9aed2]"}`}
                />
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  </div>
);

const Lines = ({ widths }) =>
  widths.map((width) => <span key={width} className={`mt-3 block h-2 rounded-full bg-page ${width}`} />);

const Document = ({ name, before, highlight, after }) => (
  <div className="show rounded-2xl border border-line p-5 sm:p-7">
    <p className="flex items-center gap-2.5 border-b border-line pb-4 font-bold">
      <LineIcon name="document" className="h-5 w-5 text-violet" />
      {name}
    </p>
    <div aria-hidden="true" className="max-sm:hidden">
      <Lines widths={["w-full", "w-4/5"]} />
    </div>
    <p className="mt-5 text-lg leading-relaxed text-muted sm:text-xl sm:leading-relaxed">
      {before}
      <mark className="rounded bg-yellow/60 box-decoration-clone px-1 py-0.5 font-semibold text-ink">{highlight}</mark>
      {after}
    </p>
    <div aria-hidden="true" className="max-sm:hidden">
      <Lines widths={["w-11/12", "w-3/5"]} />
    </div>
  </div>
);

const Fields = ({ label, items }) => (
  <div>
    <Label>{label}</Label>
    <dl className="divide-y divide-line rounded-2xl border border-line">
      {items.map(({ name, value }, index) => (
        <div key={name} style={delay(index)} className="show flex items-center justify-between gap-4 px-5 py-4">
          <dt className="text-muted">{name}</dt>
          <dd className="text-right text-lg font-bold leading-tight">{value}</dd>
        </div>
      ))}
    </dl>
  </div>
);

const Calls = ({ items }) => (
  <ol>
    {items.map(({ name, result }, index) => (
      <li key={name} style={delay(index * 3)} className="show relative flex gap-4 pb-7 last:pb-0">
        {index < items.length - 1 && (
          <span aria-hidden="true" className="absolute bottom-0 left-[1.1875rem] top-10 w-0.5 bg-line" />
        )}
        <Avatar icon="tool" tone="bg-violet/10 text-violet" />
        <div>
          <p className="text-lg font-bold leading-tight">{name}</p>
          <p className="mt-2 flex items-center gap-2 text-muted">
            <LineIcon name="check" className="h-4 w-4 shrink-0 text-violet" />
            {result}
          </p>
        </div>
      </li>
    ))}
  </ol>
);

const Answer = ({ message, note, noteIcon = "document" }) => (
  <div className="show">
    <p className="flex items-center gap-3 font-semibold">
      <Avatar icon="chat" tone="bg-violet text-white" />
      The AI
    </p>
    <p className="mt-4 rounded-3xl rounded-tl-md bg-page p-5 text-xl font-semibold leading-snug tracking-tight sm:p-7 sm:text-2xl sm:leading-snug">
      {message}
    </p>
    <p className="mt-3 flex w-fit items-center gap-2 rounded-xl border border-line px-3.5 py-2.5 font-semibold leading-tight">
      <LineIcon name={noteIcon} className="h-[1.125rem] w-[1.125rem] shrink-0 text-violet" />
      {note}
    </p>
  </div>
);

const views = { chat: Chat, scores: Scores, document: Document, fields: Fields, calls: Calls, answer: Answer };

const ProjectView = ({ type, ...data }) => {
  const View = views[type];
  return <View {...data} />;
};

export default ProjectView;
