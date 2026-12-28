// Scroll and entrance motion. Everything is readable without this file.
(() => {
  if (!("IntersectionObserver" in window)) return;
  const root = document.documentElement;
  const toggle = document.querySelector("[data-motion-toggle]");
  let on = !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);

  // Reveal blocks as they scroll into view. Siblings arrive one after another.
  const reveals = [...document.querySelectorAll("[data-reveal]")];
  reveals.forEach((el) => {
    const peers = [...el.parentElement.children].filter((c) => c.hasAttribute("data-reveal"));
    el.style.setProperty("--d", `${Math.min(peers.indexOf(el), 5) * 90}ms`);
  });
  const seen = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" });
  reveals.forEach((el) => seen.observe(el));

  // Draw each architecture diagram the first time it appears.
  const draw = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      draw.unobserve(e.target);
      e.target.querySelectorAll("[data-node]").forEach((g, i) => g.style.setProperty("--i", i));
      e.target.classList.add("drawing");
      setTimeout(() => e.target.classList.remove("drawing"), 1600);
    });
  }, { threshold: 0.3 });
  document.querySelectorAll(".sim-stage").forEach((s) => draw.observe(s));

  // Reading progress and the current section in the menu.
  const bar = document.querySelector("[data-progress]");
  const links = [...document.querySelectorAll("nav a.nav")];
  const sections = links.map((a) => document.getElementById(a.getAttribute("href").split("#")[1])).filter(Boolean);
  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      const max = root.scrollHeight - innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
      let current = "";
      sections.forEach((s) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = s.id; });
      links.forEach((a) => {
        if (a.getAttribute("href").split("#")[1] === current) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    });
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const apply = () => {
    root.classList.toggle("motion", on);
    root.classList.toggle("no-motion", !on);
    if (toggle) toggle.textContent = on ? "Pause motion" : "Play motion";
  };
  if (toggle) {
    toggle.hidden = false;
    toggle.addEventListener("click", () => {
      on = !on;
      apply();
      // Keep the diagrams' own pause buttons in step.
      document.querySelectorAll('[data-act="pause"]').forEach((b) => {
        if ((b.getAttribute("aria-pressed") === "true") === on) b.click();
      });
    });
  }
  apply();
})();
