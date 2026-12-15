(() => {
  "use strict";

  const frame = document.getElementById("product-frame");
  const picker = document.getElementById("product-select");

  // Điền sẵn thông tin dự phòng để khi test offline/localhost vẫn quét được từ GitHub
  const FALLBACK_USER = "TEN_USER_GITHUB";
  const FALLBACK_REPO = "TEN_REPO_GITHUB";
  const FOLDER_PATH = "product_pages";

  // Lắng nghe sự kiện đổi sản phẩm
  picker.addEventListener("change", () => {
    if (picker.value) {
      frame.src = picker.value;
    }
  });

  // Hàm tự động lấy danh sách file .html từ GitHub
  async function syncProductsFromGitHub() {
    let user = FALLBACK_USER;
    let repo = FALLBACK_REPO;
    const host = window.location.hostname;

    // Tự động nhận diện User & Repo từ đường dẫn GitHub Pages
    if (host.endsWith(".github.io")) {
      user = host.split(".")[0];
      const pathSegments = window.location.pathname.split("/").filter(Boolean);
      repo = pathSegments.length > 0 ? pathSegments[0] : `${user}.github.io`;
    }

    try {
      const response = await fetch(`https://github.com{user}/${repo}/contents/${FOLDER_PATH}`);
      if (!response.ok) return; // Giữ nguyên danh sách mặc định trong HTML nếu gọi API lỗi

      const files = await response.json();
      const htmlFiles = files.filter(f => f.type === "file" && f.name.endsWith(".html"));

      if (htmlFiles.length > 0) {
        const currentSrc = frame.getAttribute("src");
        picker.innerHTML = "";

        htmlFiles.forEach((file) => {
          const filePath = `${FOLDER_PATH}/${file.name}`;
          const option = document.createElement("option");
          option.value = filePath;

          // Định dạng tên hiển thị (VD: cad_rebuild.html -> Cad Rebuild)
          option.textContent = file.name
            .replace(".html", "")
            .replace(/[-_]/g, " ")
            .replace(/\b\w/g, char => char.toUpperCase());

          // Giữ trạng thái chọn đúng nếu trang này đang mở sẵn trong iframe
          if (filePath === currentSrc) {
            option.selected = true;
          }

          picker.appendChild(option);
        });

        // Nếu trang mặc định ban đầu không còn tồn tại, tự động nạp trang đầu tiên
        if (!htmlFiles.some(f => `${FOLDER_PATH}/${f.name}` === currentSrc)) {
          picker.selectedIndex = 0;
          frame.src = picker.value;
        }
      }
    } catch (err) {
      console.warn("Không thể tải danh sách động từ GitHub, đang dùng danh sách mặc định.", err);
    }
  }

  // Khởi chạy
  syncProductsFromGitHub();
})();
