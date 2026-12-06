(() => {
  "use strict";
  const frame = document.getElementById("product-frame");
  const picker = document.getElementById("product-select");
  picker.addEventListener("change", () => {
    frame.src = picker.value;
  });
})();
