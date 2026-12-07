(() => {
  "use strict";
  const button = document.getElementById("capture-button");
  const frame = document.getElementById("canvas-frame");

  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  const paint = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));

  async function capture() {
    if (button.disabled) return;
    if (!navigator.mediaDevices?.getDisplayMedia) {
      alert("Screen Capture API is unavailable. Use a compatible desktop browser over HTTPS or localhost.");
      return;
    }

    const original = button.innerHTML;
    let stream = null, video = null, canvas = null;
    button.disabled = true;
    button.textContent = "CAPTURING…";

    try {
      document.body.classList.add("capturing");
      await paint();
      stream = await navigator.mediaDevices.getDisplayMedia({
        video: { displaySurface: "browser", frameRate: { ideal: 30, max: 60 } },
        audio: false,
        preferCurrentTab: true,
        selfBrowserSurface: "include",
        surfaceSwitching: "exclude"
      });

      const track = stream.getVideoTracks()[0];
      if (!track || track.readyState !== "live") throw new Error("No active screen capture track.");

      video = document.createElement("video");
      video.muted = true;
      video.autoplay = true;
      video.playsInline = true;
      video.style.cssText = "position:fixed;width:1px;height:1px;opacity:0;pointer-events:none";
      video.srcObject = stream;
      document.body.appendChild(video);
      await video.play();

      if (video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
        await new Promise((resolve, reject) => {
          const timeout = setTimeout(() => reject(new Error("Capture video timed out.")), 10000);
          video.addEventListener("loadeddata", () => { clearTimeout(timeout); resolve(); }, { once:true });
          video.addEventListener("error", () => { clearTimeout(timeout); reject(new Error("Unable to read captured screen.")); }, { once:true });
        });
      }
      if (video.requestVideoFrameCallback) await new Promise(resolve => video.requestVideoFrameCallback(resolve));
      else await wait(150);

      const rect = frame.getBoundingClientRect();
      const sx = video.videoWidth / window.innerWidth;
      const sy = video.videoHeight / window.innerHeight;
      const x = Math.max(0, Math.round(rect.left * sx));
      const y = Math.max(0, Math.round(rect.top * sy));
      const width = Math.min(Math.round(rect.width * sx), video.videoWidth - x);
      const height = Math.min(Math.round(rect.height * sy), video.videoHeight - y);
      if (width <= 0 || height <= 0) throw new Error("Invalid canvas crop dimensions.");

      canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d", { alpha:false });
      if (!context) throw new Error("Unable to initialize image export.");
      context.drawImage(video, x, y, width, height, 0, 0, width, height);

      const blob = await new Promise((resolve, reject) =>
        canvas.toBlob(result => result ? resolve(result) : reject(new Error("PNG export failed.")), "image/png")
      );
      const ratioButton = document.querySelector(".ratio-button.active");
      const ratioName = ratioButton ? ratioButton.textContent.trim().replace(":", "x") : "custom";
      const stamp = new Date().toISOString().replace(/[:.]/g, "-");
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `Phatarian-${ratioName}-${stamp}.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    } catch (error) {
      console.error("Capture failed:", error);
      alert(error.name === "NotAllowedError" ? "Screen capture was cancelled or permission was denied." : `Unable to capture canvas.\n\n${error.message || "Please try again."}`);
    } finally {
      document.body.classList.remove("capturing");
      if (stream) stream.getTracks().forEach(track => track.stop());
      if (video) { video.pause(); video.srcObject = null; video.remove(); }
      if (canvas) { canvas.width = 0; canvas.height = 0; }
      button.disabled = false;
      button.innerHTML = original;
    }
  }

  button.addEventListener("click", capture);
})();
