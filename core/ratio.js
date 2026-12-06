(() => {
  "use strict";
  const frame = document.getElementById("canvas-frame");
  const buttons = [...document.querySelectorAll(".ratio-button")];
  let currentRatio = 16 / 9;

  function setRatio(value, activeButton) {
    const ratio = Number(value);
    if (!Number.isFinite(ratio) || ratio <= 0) return;
    currentRatio = ratio;
    document.documentElement.style.setProperty("--page-ratio", String(ratio));
    buttons.forEach(button => button.classList.toggle("active", button === activeButton));
    window.dispatchEvent(new CustomEvent("phatarian:ratiochange", { detail: { ratio } }));
  }

  buttons.forEach(button => button.addEventListener("click", () => setRatio(button.dataset.ratio, button)));
  window.addEventListener("resize", () => {
    document.documentElement.style.setProperty("--page-ratio", String(currentRatio));
  });
  setRatio(currentRatio, buttons.find(button => Number(button.dataset.ratio) === currentRatio));
  window.PHATARIAN_RATIO = { setRatio, getRatio: () => currentRatio, getFrame: () => frame };
})();
