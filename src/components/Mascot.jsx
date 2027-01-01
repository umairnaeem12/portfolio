import { useEffect, useId, useRef } from "react";

const Gradient = ({ id, stops, ...rest }) => (
  <linearGradient id={id} x1="0" y1="0" x2="0" y2="1" {...rest}>
    {stops.map(([offset, colour, opacity = 1]) => (
      <stop key={offset} offset={offset} stopColor={colour} stopOpacity={opacity} />
    ))}
  </linearGradient>
);

// The head turns to the pointer. Each layer moves a different distance, which gives the depth.
const Mascot = ({ className = "" }) => {
  const svg = useRef(null);
  const prefix = useId().replace(/:/g, "");
  const id = (name) => `${prefix}-${name}`;
  const fill = (name) => `url(#${id(name)})`;

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return undefined;
    const look = ({ clientX, clientY }) => {
      const box = svg.current.getBoundingClientRect();
      if (box.bottom < 0) return;
      const x = clientX - (box.left + box.width / 2);
      const y = clientY - (box.top + box.height * 0.45);
      const reach = Math.max(Math.hypot(x, y), 320);
      svg.current.style.setProperty("--look-x", (x / reach).toFixed(3));
      svg.current.style.setProperty("--look-y", (y / reach).toFixed(3));
    };
    window.addEventListener("pointermove", look, { passive: true });
    return () => window.removeEventListener("pointermove", look);
  }, []);

  return (
    <svg
      ref={svg}
      viewBox="0 0 340 340"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
      className={`mascot ${className}`}
    >
      <defs>
        <Gradient
          id={id("shell")}
          x2="0.35"
          stops={[
            [0, "#ffffff"],
            [0.55, "#efeafd"],
            [1, "#b9abe6"],
          ]}
        />
        <Gradient
          id={id("body")}
          x2="0.3"
          stops={[
            [0, "#8d6bff"],
            [0.45, "#5a2bff"],
            [1, "#3510b8"],
          ]}
        />
        <Gradient
          id={id("glass")}
          x2="0.25"
          stops={[
            [0, "#35206b"],
            [0.5, "#1b1038"],
            [1, "#0e0722"],
          ]}
        />
        <Gradient
          id={id("pink")}
          x2="0.3"
          stops={[
            [0, "#ffd6e7"],
            [0.5, "#ffa6ca"],
            [1, "#e8699f"],
          ]}
        />
        <Gradient
          id={id("glow")}
          stops={[
            [0, "#f2fff9"],
            [1, "#8ff0c6"],
          ]}
        />
        <Gradient
          id={id("shine")}
          x2="0.6"
          stops={[
            [0, "#ffffff", 0.34],
            [1, "#ffffff", 0],
          ]}
        />
        <radialGradient id={id("halo")}>
          <stop offset="0" stopColor="#8ff0c6" stopOpacity="0.55" />
          <stop offset="1" stopColor="#8ff0c6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id("shade")}>
          <stop offset="0" stopColor="#1b0a5c" stopOpacity="0.6" />
          <stop offset="1" stopColor="#1b0a5c" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g className="breathe">
        <path d="M42 352c0-86 48-120 123-120s123 34 123 120z" fill={fill("body")} />
        <path
          d="M62 304c12-38 44-58 88-60"
          fill="none"
          stroke="#fff"
          strokeOpacity="0.35"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <ellipse cx="165" cy="240" rx="76" ry="22" fill={fill("shade")} />
        <circle cx="206" cy="298" r="17" fill="#2b0c9c" />
        <circle className="core" cx="206" cy="298" r="9" fill={fill("glow")} />
      </g>

      <g className="wave">
        <path
          d="M270 298c24-12 32-34 30-62"
          fill="none"
          stroke={fill("shell")}
          strokeWidth="24"
          strokeLinecap="round"
        />
        <path d="M288.5 232h23" stroke="#5a2bff" strokeWidth="8" strokeLinecap="round" />
        <rect x="273" y="199" width="22" height="13" rx="6.5" transform="rotate(28 284 205)" fill={fill("pink")} />
        <rect x="283" y="181" width="35" height="46" rx="17" fill={fill("pink")} />
        <path
          d="M294.5 184v13M306 184v13"
          stroke="#d95b92"
          strokeOpacity="0.55"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>

      <g className="float">
        <rect x="145" y="208" width="40" height="34" rx="12" fill="#2a1a57" />
        <path d="M149 222h32M149 230h32" stroke="#6a51b5" strokeWidth="2.5" />

        <g className="turn-back">
          <rect x="54" y="112" width="30" height="54" rx="15" fill={fill("pink")} />
          <rect x="246" y="112" width="30" height="54" rx="15" fill={fill("pink")} />
          <path d="M165 62V38" stroke="#8b7cc0" strokeWidth="7" />
          <circle className="signal" cx="165" cy="29" r="12" fill="none" stroke="#fff" strokeWidth="3" />
          <circle cx="165" cy="29" r="12" fill={fill("pink")} />
          <circle cx="161" cy="25" r="3.5" fill="#fff" fillOpacity="0.85" />
        </g>

        <g className="turn-head">
          <rect x="70" y="56" width="190" height="160" rx="66" fill={fill("shell")} />
          <path d="M92 100c8-20 24-31 46-33" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
        </g>

        <g className="turn-visor">
          <rect
            x="87"
            y="82"
            width="156"
            height="112"
            rx="48"
            fill={fill("glass")}
            stroke="#a897dc"
            strokeWidth="2.5"
          />
          <path d="M104 126c2-22 14-34 36-34h40c-32 8-54 26-62 62-9-6-14-16-14-28z" fill={fill("shine")} />
        </g>

        <g className="turn-face">
          <circle cx="134" cy="130" r="32" fill={fill("halo")} />
          <circle cx="196" cy="130" r="32" fill={fill("halo")} />
          <g className="eyes-open">
            <g className="blink">
              <rect x="123" y="114" width="22" height="32" rx="11" fill={fill("glow")} />
              <rect x="185" y="114" width="22" height="32" rx="11" fill={fill("glow")} />
            </g>
          </g>
          <path
            className="eyes-happy"
            d="M121 136c4-15 22-15 26 0M183 136c4-15 22-15 26 0"
            fill="none"
            stroke="#a9f5d5"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path d="M150 162c8 9 22 9 30 0" fill="none" stroke="#a9f5d5" strokeWidth="6" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
};

export default Mascot;
