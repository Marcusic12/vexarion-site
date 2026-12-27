
(() => {
    "use strict";

    const config = window.VEXARION_CONFIG || {};

    const owner = config.githubOwner || "luhmanovdimon1-debug";
    const repo = config.githubRepo || "VexarionLauncher-Updates";
    const assetName = config.assetName || "VexarionLauncher-Setup.exe";
    const fallbackTag = config.fallbackTag || "v1.0.0";

    const repositoryUrl = `https://github.com/${owner}/${repo}`;
    const releasesUrl = `${repositoryUrl}/releases`;
    const apiUrl = `https://api.github.com/repos/${owner}/${repo}/releases/latest`;

    const fallbackDownloadUrl =
        `${repositoryUrl}/releases/download/${fallbackTag}/${encodeURIComponent(assetName)}`;

    const elements = {
        downloadButton: document.getElementById("download-button"),
        downloadVersion: document.getElementById("download-version"),
        versionLabel: document.getElementById("version-label"),
        updateVersion: document.getElementById("update-version"),
        updateTitle: document.getElementById("update-title"),
        updateNotes: document.getElementById("update-notes"),
        releasesLink: document.getElementById("releases-link"),
        helpLink: document.getElementById("help-link"),
        year: document.getElementById("year")
    };

    // Ссылки доступны даже без ответа GitHub API.
    if (elements.downloadButton) {
        elements.downloadButton.href = fallbackDownloadUrl;
    }

    if (elements.releasesLink) {
        elements.releasesLink.href = releasesUrl;
    }

    if (elements.helpLink) {
        elements.helpLink.href = releasesUrl;
    }

    if (elements.year) {
        elements.year.textContent = new Date().getFullYear();
    }

    // Получение последней опубликованной версии.
    async function loadLatestRelease() {
        try {
            const response = await fetch(apiUrl, {
                method: "GET",
                cache: "no-store",
                headers: {
                    "Accept": "application/vnd.github+json"
                }
            });

            if (!response.ok) {
                throw new Error(`GitHub API error: ${response.status}`);
            }

            const release = await response.json();

            if (!release || !release.tag_name) {
                throw new Error("Release information not found.");
            }

            // Ищем установщик с указанным именем.
            const assets = Array.isArray(release.assets)
                ? release.assets
                : [];

            let installer = assets.find(asset =>
                asset.name.toLowerCase() === assetName.toLowerCase()
            );

            // Если имя изменилось, ищем другой EXE.
            if (!installer) {
                installer = assets.find(asset =>
                    asset.name.toLowerCase().endsWith(".exe")
                );
            }

            if (!installer || !installer.browser_download_url) {
                throw new Error("Installer EXE not found in latest release.");
            }

            const version = release.tag_name;

            // Обновляем кнопку скачивания.
            if (elements.downloadButton) {
                elements.downloadButton.href = installer.browser_download_url;
            }

            // Отображаем номер версии.
            if (elements.downloadVersion) {
                elements.downloadVersion.textContent =
                    `Последняя версия — ${version}`;
            }

            if (elements.versionLabel) {
                elements.versionLabel.textContent = `Версия ${version}`;
            }

            if (elements.updateVersion) {
                elements.updateVersion.textContent = version;
            }

            // Название обновления.
            if (elements.updateTitle) {
                elements.updateTitle.textContent =
                    release.name || `VexarionLauncher ${version}`;
            }

            // Описание обновления.
            if (elements.updateNotes) {
                elements.updateNotes.textContent =
                    release.body?.trim() ||
                    "Обновление VexarionLauncher опубликовано.";
            }

            console.info("Vexarion: release loaded", version);

        } catch (error) {
            console.error("Vexarion: failed to load release:", error);

            // При ошибке API кнопка продолжает использовать резервную ссылку.
            if (elements.downloadVersion) {
                elements.downloadVersion.textContent =
                    `Версия ${fallbackTag}`;
            }

            if (elements.versionLabel) {
                elements.versionLabel.textContent =
                    `Версия ${fallbackTag}`;
            }
        }
    }

    loadLatestRelease();
})();
