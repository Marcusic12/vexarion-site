VEXARION SITE — ИНСТРУКЦИЯ

1. Открой config.js.
2. Замени YOUR_GITHUB_USERNAME на свой GitHub-логин.
3. В githubRepo укажи имя публичного репозитория, где будут лежать релизы лаунчера.
4. В assetName укажи точное имя ZIP-файла в GitHub Release, например VexarionLauncher-win-x64.zip.
5. Загрузи все файлы сайта в корень публичного репозитория vexarion-site.

Включение GitHub Pages:
- Repository → Settings → Pages
- Build and deployment → Deploy from a branch
- Branch: main
- Folder: / (root)
- Save

Через некоторое время сайт появится по адресу:
https://ТВОЙ-ЛОГИН.github.io/vexarion-site/

ВАЖНО:
- Этот репозиторий сайта должен быть Public для GitHub Pages на бесплатном GitHub Free.
- Исходный код самого лаунчера держи в отдельном Private-репозитории.
- Репозиторий с релизами тоже должен быть Public, чтобы посетители сайта могли скачивать файлы без авторизации.
- Для скачивания сайт использует публичный GitHub Release и его Assets.
