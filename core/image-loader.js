(() => {
  "use strict";
  const frame = document.getElementById("product-frame");
  const input = document.getElementById("image-input");
  const slotSelect = document.getElementById("image-slot-select");
  let knownSlots = [];
  let activeObjectUrls = [];

  function refreshSlots(slots) {
    knownSlots = Array.isArray(slots) ? slots : [];
    const previous = slotSelect.value;
    slotSelect.replaceChildren();
    if (!knownSlots.length) {
      const option = new Option("No image slots found", "");
      slotSelect.add(option);
      return;
    }
    knownSlots.forEach(slot => slotSelect.add(new Option(slot.label || slot.id, slot.id)));
    if (knownSlots.some(slot => slot.id === previous)) slotSelect.value = previous;
  }

  window.addEventListener("message", event => {
    if (event.source !== frame.contentWindow) return;
    const message = event.data || {};
    if (message.type === "PHATARIAN_IMAGE_SLOTS") refreshSlots(message.slots);
    if (message.type === "PHATARIAN_READY") frame.contentWindow.postMessage({ type: "PHATARIAN_REQUEST_SLOTS" }, "*");
  });

  input.addEventListener("change", () => {
    const file = input.files && input.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file.");
      input.value = "";
      return;
    }
    const slotId = slotSelect.value;
    if (!slotId) {
      alert("This product page does not have an available image slot.");
      input.value = "";
      return;
    }
    const url = URL.createObjectURL(file);
    activeObjectUrls.push(url);
    frame.contentWindow.postMessage({
      type: "PHATARIAN_SET_IMAGE",
      slotId,
      imageUrl: url,
      fileName: file.name
    }, "*");
    input.value = "";
  });

  frame.addEventListener("load", () => {
    refreshSlots([]);
    frame.contentWindow.postMessage({ type: "PHATARIAN_REQUEST_SLOTS" }, "*");
  });

  window.addEventListener("pagehide", () => activeObjectUrls.forEach(URL.revokeObjectURL));
  window.PHATARIAN_IMAGE_LOADER = { refreshSlots };
})();
