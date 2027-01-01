const line = { fill: "none", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" };

const icons = {
  documents: (
    <>
      <path d="M17 5h15l9 9v22a4 4 0 0 1-4 4H17a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4Z" fill="#1b1038" />
      <path d="M11 10h14l9 9v20a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4Z" fill="#fff" />
      <path d="M25 10v6a3 3 0 0 0 3 3h6Z" fill="#5a2bff" />
      <path d="M13 26h15M13 31.5h15M13 37h9" stroke="#1b1038" {...line} strokeWidth={2.6} />
    </>
  ),
  emails: (
    <>
      <rect x="4" y="11" width="37" height="28" rx="5" fill="#fff" />
      <path d="m6 15 14 11.5a4 4 0 0 0 5 0L39 15" stroke="#1b1038" {...line} />
      <circle cx="40" cy="12" r="7" fill="#5a2bff" />
    </>
  ),
  data: (
    <>
      <path d="M7 12v24c0 3.6 7.6 6.5 17 6.5S41 39.6 41 36V12Z" fill="#1b1038" />
      <ellipse cx="24" cy="12" rx="17" ry="6.5" fill="#fff" />
      <path
        d="M7 20.5c0 3.6 7.6 6.5 17 6.5s17-2.9 17-6.5M7 29c0 3.6 7.6 6.5 17 6.5S41 32.6 41 29"
        stroke="#b6f0d6"
        {...line}
        strokeWidth={2.6}
      />
    </>
  ),
  search: (
    <>
      <path d="m31 31 10 10" stroke="#1b1038" {...line} strokeWidth={6} />
      <circle cx="21" cy="21" r="14" fill="#ffd53d" stroke="#1b1038" strokeWidth="4" />
      <path d="M15 18h12M15 24h7" stroke="#1b1038" {...line} />
    </>
  ),
  model: (
    <>
      <path d="M24 11V6" stroke="#fff" {...line} />
      <circle cx="24" cy="5" r="3.5" fill="#ffd53d" />
      <rect x="2" y="21" width="8" height="12" rx="4" fill="#ffb3d1" />
      <rect x="38" y="21" width="8" height="12" rx="4" fill="#ffb3d1" />
      <rect x="6" y="11" width="36" height="32" rx="13" fill="#efeafd" />
      <rect x="10.5" y="16.5" width="27" height="21" rx="9" fill="#3a2475" />
      <path d="M19 23v4M29 23v4" stroke="#a9f5d5" {...line} strokeWidth={4.5} />
      <path d="M21 32.5c2 1.4 4 1.4 6 0" stroke="#a9f5d5" {...line} strokeWidth={2.2} />
    </>
  ),
  answer: (
    <>
      <path d="M12 6h24a8 8 0 0 1 8 8v14a8 8 0 0 1-8 8H22L11 44v-8a8 8 0 0 1-7-8V14a8 8 0 0 1 8-8Z" fill="#5a2bff" />
      <path d="m15 21.5 6.5 6.5L34 15" stroke="#fff" {...line} strokeWidth={4.5} />
    </>
  ),
};

// `edge` is the side of the block.
const looks = {
  yellow: { top: "#ffe588", base: "#ffc524", edge: "#dc9500" },
  pink: { top: "#ffcfe3", base: "#ff9cc4", edge: "#d9658f" },
  mint: { top: "#cffae7", base: "#93e6c3", edge: "#54b18e" },
  lavender: { top: "#f5f0ff", base: "#d3c5ff", edge: "#9c87dd" },
  ink: { top: "#40297f", base: "#1b1038", edge: "#090316", text: "text-white" },
};

const Block = ({ icon, look, label, delay = 0, iconClass = "h-1/2 w-1/2", className = "" }) => {
  const { top, base, edge, text = "text-ink" } = looks[look];
  return (
    <span
      style={{ "--top": top, "--base": base, "--edge": edge, "--delay": `${delay}ms` }}
      className={`block-3d flex flex-col items-center justify-center gap-2 ${text} ${className}`}
    >
      <svg viewBox="0 0 48 48" aria-hidden="true" className={`block-icon overflow-visible ${iconClass}`}>
        {icons[icon]}
      </svg>
      {label && <span className="text-sm font-bold leading-none">{label}</span>}
    </span>
  );
};

export default Block;
