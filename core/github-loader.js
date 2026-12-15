(() => {
  "use strict";
  // GitHub Pages auto-detection. Configure owner/repo for localhost or custom domains.
  const CONFIG = { owner: "", repo: "", branch: "main", folder: "product_pages" };
  function resolveRepository() {
    const host = location.hostname;
    if (host.endsWith(".github.io")) {
      const owner = host.slice(0, -".github.io".length);
      const segments = location.pathname.split("/").filter(Boolean);
      return { owner, repo: segments.length ? segments[0] : `${owner}.github.io` };
    }
    return CONFIG.owner && CONFIG.repo ? { owner: CONFIG.owner, repo: CONFIG.repo } : null;
  }
  function displayName(filename) {
    return filename.replace(/\.html$/i, "").replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim().replace(/\b[a-z]/g, c => c.toUpperCase());
  }
  async function discoverProducts() {
    const repository = resolveRepository();
    if (!repository) throw new Error("Configure owner and repo in core/github-loader.js for localhost/custom domains.");
    const url = new URL(`https://api.github.com/repos/${encodeURIComponent(repository.owner)}/${encodeURIComponent(repository.repo)}/contents/${CONFIG.folder}`);
    url.searchParams.set("ref", CONFIG.branch);
    const response = await fetch(url.toString(), { headers: { Accept: "application/vnd.github+json" }, cache: "no-store" });
    if (!response.ok) throw new Error(response.status === 404 ? "Repository/folder not found, or repository is private." : `GitHub API returned ${response.status}.`);
    const entries = await response.json();
    if (!Array.isArray(entries)) throw new Error("product_pages path is not a directory.");
    return entries.filter(item => item.type === "file" && /\.html$/i.test(item.name))
      .sort((a,b) => a.name.localeCompare(b.name, undefined, {sensitivity:"base"}))
      .map(item => ({ name:item.name, label:displayName(item.name), path:`${CONFIG.folder}/${item.name}` }));
  }
  window.PHATARIAN_GITHUB = { discoverProducts };
})();