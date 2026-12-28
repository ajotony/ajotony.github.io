// Opens the resume pop-up: choose to view it here or download the PDF.
(() => {
  const box = document.querySelector("[data-cv]");
  if (!box || typeof box.showModal !== "function") return;
  const view = box.querySelector("[data-cv-view]");
  const full = box.querySelector("[data-cv-full]");

  const choose = () => {
    view.hidden = false;
    full.hidden = true;
    box.classList.remove("wide");
  };

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (target.closest("[data-resume]")) {
      // Keep the ordinary link behaviour for "open in a new tab".
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      choose();
      box.showModal();
    } else if (target.closest("[data-cv-view]")) {
      view.hidden = true;
      full.hidden = false;
      box.classList.add("wide");
      full.focus();
    } else if (target.closest("[data-cv-close]") || target === box) {
      box.close();
    }
  });
})();
