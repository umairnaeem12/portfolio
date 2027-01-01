import LineIcon from "./LineIcon";

const Frame = ({ icon, title, label = "Sample data", height = "min-h-[41.5rem] sm:min-h-[33rem]", children }) => (
  <figure
    className={`on-light flex w-full flex-col overflow-hidden rounded-3xl bg-white text-ink shadow-[0_1.5rem_3rem_-1.5rem_rgb(27_16_56/0.35)] ${height}`}
  >
    <figcaption className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
      <span className="flex items-center gap-2.5 font-bold leading-tight">
        <LineIcon name={icon} className="h-5 w-5 shrink-0 text-violet" />
        {title}
      </span>
      <span className="whitespace-nowrap rounded-full bg-page px-3 py-1 text-sm font-medium text-muted">{label}</span>
    </figcaption>
    <div className="flex flex-1 flex-col p-5 sm:p-6">{children}</div>
  </figure>
);

export default Frame;
