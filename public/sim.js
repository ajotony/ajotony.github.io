(() => {
  const reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sims = {};

  document.querySelectorAll("[data-sim]").forEach((root) => {
    const scenarios = JSON.parse(root.querySelector(".sim-data").textContent);
    const log = root.querySelector(".sim-log");
    const packet = root.querySelector(".d-packet");
    const buttons = [...root.querySelectorAll(".scenario")];
    const pauseBtn = root.querySelector('[data-act="pause"]');
    let current = null, index = -1, timer = 0, frame = 0, paused = reduced;

    const nodes = () => root.querySelectorAll("[data-node]");
    const edge = (id) => root.querySelector(`[data-edge="${id}"]`);

    function halt() { clearTimeout(timer); cancelAnimationFrame(frame); packet.setAttribute("cx", -20); }

    function travel(path) {
      if (paused || !path || !path.getTotalLength) return;
      const length = path.getTotalLength(), start = performance.now();
      const move = (now) => {
        const t = Math.min(1, (now - start) / 900);
        const p = path.getPointAtLength(t * length);
        packet.setAttribute("cx", p.x); packet.setAttribute("cy", p.y);
        if (t < 1) frame = requestAnimationFrame(move); else packet.setAttribute("cx", -20);
      };
      frame = requestAnimationFrame(move);
    }

    // Draw the state after step n by replaying every step up to it.
    function show(n) {
      halt();
      index = Math.max(0, Math.min(n, current.steps.length - 1));
      const state = {};
      log.textContent = "";
      current.steps.slice(0, index + 1).forEach((step, i) => {
        Object.assign(state, step.nodes);
        const li = document.createElement("li");
        li.textContent = step.log;
        li.dataset.tone = Object.values(step.nodes).includes("fail") ? "fail" : Object.values(step.nodes).includes("warn") ? "warn" : "ok";
        if (i === index) li.className = "latest";
        log.appendChild(li);
      });
      nodes().forEach((g) => { g.dataset.state = state[g.dataset.node] || ""; });
      root.querySelectorAll("[data-edge]").forEach((p) => p.classList.remove("hot"));
      const step = current.steps[index];
      if (step.edge) { const p = edge(step.edge); if (p) { p.classList.add("hot"); travel(p); } }
    }

    function autoplay() {
      clearTimeout(timer);
      if (!paused && index < current.steps.length - 1) timer = setTimeout(() => { show(index + 1); autoplay(); }, 2100);
    }

    function start(id) {
      current = scenarios.find((s) => s.id === id) || scenarios[0];
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.scenario === current.id)));
      // With motion off, show the whole story at once.
      show(paused ? current.steps.length - 1 : 0);
      autoplay();
    }

    buttons.forEach((b) => b.addEventListener("click", () => start(b.dataset.scenario)));
    root.querySelectorAll("[data-act]").forEach((b) => b.addEventListener("click", () => {
      const act = b.dataset.act;
      if (act === "pause") {
        paused = !paused;
        pauseBtn.setAttribute("aria-pressed", String(paused));
        pauseBtn.textContent = paused ? "Resume motion" : "Pause motion";
        root.classList.toggle("still", paused);
        if (current) { if (paused) halt(); else autoplay(); }
        return;
      }
      if (!current) { start(scenarios[0].id); return; }
      clearTimeout(timer);
      if (act === "replay") start(current.id);
      else show(index + (act === "next" ? 1 : -1));
    }));
    if (reduced) { pauseBtn.textContent = "Resume motion"; pauseBtn.setAttribute("aria-pressed", "true"); root.classList.add("still"); }
    sims[root.dataset.sim] = { start, root, idle: () => !current };

    // Play the first scenario once when the diagram first comes into view.
    if ("IntersectionObserver" in window) {
      const seen = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) { if (!current) start(scenarios[0].id); seen.disconnect(); }
      }, { threshold: 0.45 });
      seen.observe(root.querySelector(".sim-stage"));
    }
  });

  document.querySelectorAll("[data-run]").forEach((a) => a.addEventListener("click", () => {
    const [sim, scenario] = a.dataset.run.split(":");
    if (sims[sim]) setTimeout(() => sims[sim].start(scenario), 350);
  }));
})();
