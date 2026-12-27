(() => {
  const cfg = window.VEXARION_CONFIG || {};
  const owner = cfg.githubOwner;
  const repo = cfg.githubRepo;
  const configured = owner && owner !== "YOUR_GITHUB_USERNAME" && repo;
  const releasesUrl = configured ? `https://github.com/${owner}/${repo}/releases` : "https://github.com/";
  const latestUrl = configured ? `https://api.github.com/repos/${owner}/${repo}/releases/latest` : null;
  const byId = id => document.getElementById(id);

  byId("year").textContent = new Date().getFullYear();
  byId("releases-link").href = releasesUrl;
  byId("help-link").href = releasesUrl;

  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
  }));

  if (!latestUrl) {
    byId("download-button").href = releasesUrl;
    byId("download-version").textContent = "Ссылка на релизы будет добавлена владельцем сайта";
    return;
  }

  fetch(latestUrl, { headers: { "Accept": "application/vnd.github+json" } })
    .then(r => { if (!r.ok) throw new Error("Release not found"); return r.json(); })
    .then(release => {
      const version = release.tag_name || "Последняя версия";
      byId("version-label").textContent = version;
      byId("update-version").textContent = version;
      byId("update-title").textContent = release.name || `VexarionLauncher ${version}`;
      byId("update-notes").textContent = (release.body || "Описание изменений пока не добавлено.").slice(0, 420);
      byId("download-version").textContent = `Последняя версия — ${version}`;
      byId("releases-link").href = release.html_url || releasesUrl;
      const asset = (release.assets || []).find(a => a.name === cfg.assetName) || (release.assets || []).find(a => /\.(zip|exe)$/i.test(a.name));
      byId("download-button").href = asset ? asset.browser_download_url : (release.html_url || releasesUrl);
      if (!asset) byId("download-button").innerHTML = "<span>↗</span> Открыть страницу загрузки";
    })
    .catch(() => {
      byId("download-button").href = releasesUrl;
      byId("download-version").textContent = "Открой страницу релизов для скачивания";
      byId("update-title").textContent = "Пока нет опубликованных релизов";
      byId("update-notes").textContent = "Когда появится первая версия в GitHub Releases, она автоматически отобразится здесь.";
    });
})();
