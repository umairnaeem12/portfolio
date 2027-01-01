import { useState } from "react";

import { mascotLines, profile } from "../content/site";
import Mascot from "./Mascot";

const bubbleClass =
  "relative rounded-[1.375rem] rounded-bl bg-white shadow-[0_0.75rem_2rem_-0.5rem_rgb(27_16_56/0.45)] px-5 py-3 text-left text-lg font-bold leading-tight";

const Orbits = () => (
  <svg
    viewBox="0 0 400 400"
    aria-hidden="true"
    className="absolute left-1/2 top-[46%] w-[40rem] max-w-none -translate-x-1/2 -translate-y-1/2"
  >
    {[
      { r: 128, colour: "#5a2bff", size: 6, seconds: 18 },
      { r: 162, colour: "#ff7fb2", size: 8, seconds: 28 },
      { r: 196, colour: "#ffffff", size: 7, seconds: 40 },
    ].map(({ r, colour, size, seconds }) => (
      <g key={r} className="orbit" style={{ "--seconds": `${seconds}s` }}>
        <circle cx="200" cy="200" r={r} fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.5" />
        <circle cx={200 + r} cy="200" r={size} fill={colour} />
        <circle cx={200 - r} cy="200" r={size * 0.55} fill={colour} />
      </g>
    ))}
  </svg>
);

const Portrait = ({ className = "", style }) => {
  const [line, setLine] = useState(0);

  if (profile.photo) {
    return (
      <div style={style} className={className}>
        <img
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
        <p className={bubbleClass}>Hi, I'm Umair</p>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setLine((line + 1) % mascotLines.length)}
      style={style}
      className={`group mascot-tile ${className}`}
    >
      <Orbits />
      <Mascot className="absolute inset-x-0 bottom-0 h-full w-full origin-bottom transition-transform duration-500 ease-out group-hover:scale-[1.03] group-active:scale-[0.98]" />
      <span aria-live="polite" key={line} className={`show max-w-[15rem] ${bubbleClass}`}>
        {mascotLines[line]}
      </span>
    </button>
  );
};

export default Portrait;
