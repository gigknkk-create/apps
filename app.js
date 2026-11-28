(() => {
  const THEME_KEY = "apphub.theme.v1";

  const themeBtn = document.getElementById("theme-btn");
  const switcherEl = document.getElementById("app-switcher");
  const appNameEl = document.getElementById("app-name");
  const appVersionEl = document.getElementById("app-version");
  const appTaglineEl = document.getElementById("app-tagline");
  const specPackageEl = document.getElementById("spec-package");
  const specAndroidEl = document.getElementById("spec-android");
  const specSizeEl = document.getElementById("spec-size");
  const specUpdatedEl = document.getElementById("spec-updated");
  const downloadBtn = document.getElementById("download-btn");
  const downloadLabelEl = document.getElementById("download-label");
  const releaseLinkEl = document.getElementById("release-link");
  const copyShaBtn = document.getElementById("copy-sha-btn");
  const shaLineEl = document.getElementById("sha-line");
  const previewFrameEl = document.getElementById("preview-frame");
  const previewTitleEl = document.getElementById("preview-title");
  const previewListEl = document.getElementById("preview-list");
  const readmeRawLinkEl = document.getElementById("readme-raw-link");
  const readmeBodyEl = document.getElementById("readme-body");

  let currentSha = "";

  function getInitialTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderInline(text) {
    let out = escapeHtml(text);
    out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
    out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    return out;
  }

  function renderMarkdown(md) {
    const lines = md.replace(/\r\n/g, "\n").split("\n");
    const html = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      if (!line.trim()) {
        i++;
        continue;
      }

      if (line.startsWith("```")) {
        const codeLines = [];
        i++;
        while (i < lines.length && !lines[i].startsWith("```")) {
          codeLines.push(escapeHtml(lines[i]));
          i++;
        }
        i++;
        html.push(`<pre><code>${codeLines.join("\n")}</code></pre>`);
        continue;
      }

      const heading = line.match(/^(#{1,3})\s+(.*)$/);
      if (heading) {
        const level = heading[1].length;
        html.push(`<h${level}>${renderInline(heading[2])}</h${level}>`);
        i++;
        continue;
      }

      if (line.startsWith("> ")) {
        const quoteLines = [];
        while (i < lines.length && lines[i].startsWith("> ")) {
          quoteLines.push(renderInline(lines[i].slice(2)));
          i++;
        }
        html.push(`<blockquote><p>${quoteLines.join("<br />")}</p></blockquote>`);
        continue;
      }

      if (/^[-*]\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
          items.push(`<li>${renderInline(lines[i].replace(/^[-*]\s+/, ""))}</li>`);
          i++;
        }
        html.push(`<ul>${items.join("")}</ul>`);
        continue;
      }

      if (/^\d+\.\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
          items.push(`<li>${renderInline(lines[i].replace(/^\d+\.\s+/, ""))}</li>`);
          i++;
        }
        html.push(`<ol>${items.join("")}</ol>`);
        continue;
      }

      const para = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^(#{1,3}\s+|>\s+|[-*]\s+|\d+\.\s+|```)/.test(lines[i])
      ) {
        para.push(renderInline(lines[i].trim()));
        i++;
      }
      html.push(`<p>${para.join(" ")}</p>`);
    }

    return html.join("\n");
  }

  function renderSwitcher(apps, activeSlug) {
    if (!Array.isArray(apps) || apps.length <= 1) {
      switcherEl.classList.add("hidden");
      return;
    }
    switcherEl.classList.remove("hidden");
    switcherEl.innerHTML = "";
    for (const item of apps) {
      const a = document.createElement("a");
      a.className = "app-tab" + (item.slug === activeSlug ? " active" : "");
      a.href = `?app=${encodeURIComponent(item.slug)}`;
      a.textContent = item.name;
      switcherEl.appendChild(a);
    }
  }

  function renderPreview(preview) {
    if (!preview || !Array.isArray(preview.items) || preview.items.length === 0) {
      previewFrameEl.classList.add("hidden");
      return;
    }
    previewFrameEl.classList.remove("hidden");
    previewTitleEl.textContent = preview.title || "Today";
    previewListEl.innerHTML = "";
    for (const row of preview.items) {
      const div = document.createElement("div");
      div.className = "preview-item" + (row.done ? " done" : "");
      const check = document.createElement("span");
      check.className = "preview-check";
      const label = document.createElement("span");
      label.textContent = row.text || "";
      div.appendChild(check);
      div.appendChild(label);
      previewListEl.appendChild(div);
    }
  }

  async function loadApp() {
    try {
      const res = await fetch("apps.json", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to load apps.json");
      const apps = await res.json();
      if (!Array.isArray(apps) || apps.length === 0) {
        throw new Error("No apps configured");
      }

      const params = new URLSearchParams(window.location.search);
      const requested = params.get("app");
      const selected = apps.find((a) => a.slug === requested) || apps[0];

      renderSwitcher(apps, selected.slug);
      renderPreview(selected.preview);

      document.title = `${selected.name} v${selected.version} — Download & Guide`;
      appNameEl.textContent = selected.name;
      appVersionEl.textContent = `v${selected.version}`;
      appTaglineEl.textContent = selected.tagline || "";
      specPackageEl.textContent = selected.packageId || "—";
      specAndroidEl.textContent = selected.minAndroid || "—";
      specSizeEl.textContent = selected.sizeLabel || "—";
      specUpdatedEl.textContent = selected.updatedAt || "—";

      downloadBtn.href = selected.downloadUrl;
      downloadLabelEl.textContent = `Download APK (${selected.sizeLabel || "APK"})`;
      releaseLinkEl.href = selected.releaseUrl || selected.downloadUrl;

      currentSha = selected.sha256 || "";
      if (currentSha) {
        shaLineEl.textContent = `SHA-256: ${currentSha}`;
        copyShaBtn.classList.remove("hidden");
      } else {
        shaLineEl.textContent = "";
        copyShaBtn.classList.add("hidden");
      }

      readmeRawLinkEl.href = selected.readmePath;
      const mdRes = await fetch(selected.readmePath, { cache: "no-store" });
      if (!mdRes.ok) throw new Error("Could not load README");
      const mdText = await mdRes.text();
      readmeBodyEl.innerHTML = renderMarkdown(mdText);
    } catch (err) {
      appNameEl.textContent = "Unable to load app";
      readmeBodyEl.innerHTML = `<p class="loading-note">${escapeHtml(err.message || "Error loading app details.")}</p>`;
    }
  }

  themeBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(current === "dark" ? "light" : "dark");
  });

  copyShaBtn.addEventListener("click", async () => {
    if (!currentSha) return;
    try {
      await navigator.clipboard.writeText(currentSha);
      const prev = copyShaBtn.textContent;
      copyShaBtn.textContent = "Copied";
      setTimeout(() => {
        copyShaBtn.textContent = prev;
      }, 1600);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  });

  applyTheme(getInitialTheme());
  loadApp();
})();
