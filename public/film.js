// The release animation at the top of the page. It plays while on screen and obeys "Pause motion".
(() => {
  const film = document.querySelector("[data-film]");
  if (!film) return;
  const root = document.documentElement;
  const $ = (s) => film.querySelector(s);
  const caption = $("[data-film-caption]"), beat = $("[data-film-beat]");
  const oldState = $("[data-old-state]"), newState = $("[data-new-state]");

  // step, how long it holds, how far along the rail, headline, v41, v42, caption
  const commit = ["commit", 1300, 0, "commit", "serving", "waiting", "A change is merged and the pipeline starts."];
  const build = ["build", 1500, 1, "build", "serving", "waiting", "Tests pass. The image is built and tagged v42."];
  const start = ["start", 1600, 2, "deploy", "serving", "starting", "Swarm starts v42 while v41 keeps serving."];
  const reels = {
    good: [
      commit, build, start,
      ["healthy", 1400, 2, "healthy", "stopped", "healthy", "v42 passes its health check, so v41 stops."],
      ["watch", 2400, 3, "watching", "stopped", "healthy", "Swarm keeps watching v42 for 60 seconds."],
      ["done", 0, 3, "v42 live", "stopped", "live", "v42 passed its health check and stayed healthy, so v41 is gone."],
    ],
    bad: [
      commit, build, start,
      ["fail", 2000, 3, "failed", "serving", "unhealthy", "v42 fails its health check. v41 is still serving."],
      ["rollback", 0, 2, "rolled back", "serving", "removed", "Swarm rolls the service back to v41 by itself."],
    ],
  };

  let timer, kind = "good", auto = true, visible = false;
  const moving = () => !root.classList.contains("no-motion");

  const show = (k, [step, , at, head, a, b, text]) => {
    film.dataset.kind = k;
    film.dataset.step = step;
    film.style.setProperty("--p", at / 3);
    beat.textContent = head;
    oldState.textContent = a;
    newState.textContent = b;
    caption.textContent = text;
  };
  const stop = () => clearTimeout(timer);
  const rest = (k) => { stop(); show(k, reels[k][reels[k].length - 1]); };
  const play = (k, i = 0) => {
    stop();
    const reel = reels[k];
    show(k, reel[i]);
    if (i < reel.length - 1) timer = setTimeout(() => play(k, i + 1), reel[i][1]);
    else if (auto) timer = setTimeout(() => { kind = k === "good" ? "bad" : "good"; play(kind); }, 3200);
  };
  const resume = () => {
    if (auto && visible && moving()) play(kind);
    else if (!moving()) rest(kind);
  };

  $("[data-film-buttons]").hidden = false;
  film.querySelectorAll("[data-film-run]").forEach((button) => {
    button.addEventListener("click", () => {
      auto = false;
      kind = button.dataset.filmRun;
      caption.setAttribute("aria-live", "polite");
      if (moving()) play(kind);
      else rest(kind);
    });
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      const now = entries.some((e) => e.isIntersecting);
      if (now === visible) return;
      visible = now;
      if (!auto) return;
      if (visible) resume();
      else stop();
    }, { threshold: 0.4 }).observe(film);
  }
  new MutationObserver(() => {
    if (!moving()) rest(kind);
    else resume();
  }).observe(root, { attributes: true, attributeFilter: ["class"] });
})();
