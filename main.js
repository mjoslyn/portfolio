// mark the chapter you're reading in the spine
(() => {
  const links = [...document.querySelectorAll(".spine nav a")];
  const sections = links.map((a) => document.getElementById(a.getAttribute("href").slice(1)));
  let current = null;

  // the active chapter is the last one whose top has passed 30% of the viewport;
  // above the first chapter (the hero) nothing is marked
  const update = () => {
    const line = window.innerHeight * 0.3;
    let i = -1;
    sections.forEach((s, n) => { if (s && s.getBoundingClientRect().top <= line) i = n; });
    // at the very bottom, a short last chapter may never reach the line
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) i = sections.length - 1;
    const next = links[i] || null;
    if (next === current) return;
    if (current) current.removeAttribute("aria-current");
    if (next) next.setAttribute("aria-current", "true");
    current = next;
  };

  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; update(); });
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  update();
})();
