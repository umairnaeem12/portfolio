// Glides the page to where the wheel points. Touch, keyboard and scrollbar stay native.
const smoothWheel = () => {
  let position = 0;
  let target = 0;
  let frame = 0;
  let last = 0;

  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  const glide = (now) => {
    // Something else moved the page, such as a link, so let it win.
    if (Math.abs(window.scrollY - position) > 2) return stop();
    const passed = Math.min(now - last, 50);
    last = now;
    position += (target - position) * (1 - Math.exp(-passed / 95));
    const done = Math.abs(target - position) < 0.5;
    if (done) position = target;
    window.scrollTo({ top: position, behavior: "instant" });
    frame = done ? 0 : requestAnimationFrame(glide);
    return undefined;
  };

  const onWheel = (event) => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    const field = event.target.closest?.("textarea");
    if (field && field.scrollHeight > field.clientHeight) return;

    event.preventDefault();
    if (!frame) {
      position = window.scrollY;
      target = position;
      last = performance.now();
      frame = requestAnimationFrame(glide);
    }
    const unit = [1, 40, window.innerHeight][event.deltaMode];
    const end = document.documentElement.scrollHeight - window.innerHeight;
    target = Math.min(Math.max(target + event.deltaY * unit, 0), end);
  };

  window.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("pointerdown", stop);
  window.addEventListener("keydown", stop);
  return () => {
    stop();
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("pointerdown", stop);
    window.removeEventListener("keydown", stop);
  };
};

// Endless animations rest while they are off screen, which keeps scrolling light.
const restOffscreen = () => {
  const observer = new IntersectionObserver(
    (entries) => entries.forEach(({ target, isIntersecting }) => target.toggleAttribute("data-rest", !isIntersecting)),
    { rootMargin: "100px" },
  );
  document.querySelectorAll("[data-loop]").forEach((element) => observer.observe(element));
  return () => observer.disconnect();
};

export const startMotion = () => {
  const wheel = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches;
  const stops = [restOffscreen(), wheel && smoothWheel()].filter(Boolean);
  return () => stops.forEach((stop) => stop());
};
