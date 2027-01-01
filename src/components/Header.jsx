import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { navLinks, profile } from "../content/site";
import LineIcon from "./LineIcon";

// The menu link for the section in the middle of the screen, or null when that section has no link.
const useCurrentSection = () => {
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) setCurrent(target.id);
          else setCurrent((id) => (id === target.id ? null : id));
        }),
      { rootMargin: "-45% 0px -54% 0px" },
    );
    navLinks.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return current;
};

const DesktopLinks = ({ current }) => {
  const list = useRef(null);
  const [spot, setSpot] = useState(null);

  // The highlight slides, so it needs the place and width of the current link.
  useLayoutEffect(() => {
    const measure = () => {
      const link = list.current.querySelector("[aria-current]");
      setSpot((last) =>
        link ? { x: link.offsetLeft, width: link.offsetWidth, on: true } : last && { ...last, on: false },
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list.current);
    return () => observer.disconnect();
  }, [current]);

  return (
    <div ref={list} className="relative flex">
      {spot && (
        <span
          aria-hidden="true"
          className={`absolute inset-y-0 left-0 rounded-xl bg-white/15 transition-[transform,width,opacity] duration-500 ease-smooth ${
            spot.on ? "" : "opacity-0"
          }`}
          style={{ width: spot.width, transform: `translateX(${spot.x}px)` }}
        />
      )}
      {navLinks.map(({ id, label }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={id === current ? "true" : undefined}
          className={`relative flex h-11 items-center whitespace-nowrap rounded-full px-4 font-semibold transition-colors duration-300 xl:px-5 ${
            id === current ? "text-white" : "text-white/80 hover:text-white"
          }`}
        >
          {label}
        </a>
      ))}
    </div>
  );
};

const Header = () => {
  const [open, setOpen] = useState(false);
  const header = useRef(null);
  const menuButton = useRef(null);
  const current = useCurrentSection();
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    const onPointerDown = (event) => {
      if (!header.current.contains(event.target)) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    // The bar floats, so clicks beside it must reach the page.
    <header className="pointer-events-none sticky top-0 z-20 mx-auto h-[5.25rem] max-w-site px-4 pt-2.5">
      <div ref={header} className="pointer-events-auto relative">
        <div className="on-dark flex h-16 items-center justify-between gap-4 rounded-[1.375rem] bg-ink pl-4 pr-2.5 text-white shadow-[0_1rem_2rem_-1rem_rgb(27_16_56/0.6)]">
          <a href="#" onClick={close} className="flex items-center gap-3 rounded-full pr-3">
            <svg viewBox="0 0 32 32" aria-hidden="true" className="h-10 w-10">
              <circle cx="16" cy="16" r="16" fill="#5a2bff" />
              <path
                d="M11 9.5v7a5 5 0 0 0 10 0v-7"
                fill="none"
                stroke="#ffd53d"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
            <span className="whitespace-nowrap leading-none">
              <span className="block text-lg font-bold leading-none tracking-tight">{profile.name}</span>
              <span className="mt-1 block text-sm font-medium leading-none text-white/70">AI engineer</span>
            </span>
          </a>

          <nav aria-label="Main" className="hidden lg:block">
            <DesktopLinks current={current} />
          </nav>

          <a
            href="#contact"
            className="btn !hidden !min-h-[2.75rem] !text-base lg:!inline-flex !rounded-xl bg-yellow text-ink"
          >
            Get in touch
          </a>

          <button
            ref={menuButton}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="relative grid h-11 w-11 place-items-center rounded-xl bg-yellow text-ink lg:hidden"
          >
            {[open ? "rotate-45" : "-translate-y-[0.1875rem]", open ? "-rotate-45" : "translate-y-[0.1875rem]"].map(
              (place, index) => (
                <span
                  key={index}
                  className={`absolute h-0.5 w-[1.125rem] rounded-full bg-current transition-transform duration-300 ease-smooth ${place}`}
                />
              ),
            )}
          </button>
        </div>

        <nav
          id="mobile-menu"
          aria-label="Mobile"
          hidden={!open}
          className="show absolute inset-x-0 top-full mt-2 max-h-[calc(100svh-6rem)] overflow-y-auto rounded-tile border border-line bg-white p-3 shadow-[0_1.5rem_3rem_-1rem_rgb(27_16_56/0.35)] lg:hidden"
        >
          <ul>
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={close}
                  aria-current={id === current ? "true" : undefined}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-xl font-bold tracking-tight ${
                    id === current ? "bg-violet/10 text-violet" : ""
                  }`}
                >
                  {label}
                  <LineIcon name="arrow" className="h-5 w-5 text-violet" />
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" onClick={close} className="btn mt-3 w-full bg-ink text-white">
            Get in touch
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
