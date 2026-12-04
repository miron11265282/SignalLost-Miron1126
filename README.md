<p align="center"><img src=".github/media/banner.jpg" width="100%" alt="Signal Lost"></p>

# Signal Lost

**Детективная головоломка о стёртых данных.** Вам присылают старые телефоны, а вы достаёте из них то, что люди удалили: фото, переписку, голосовые записи. Из обрывков складывается история Лизы Орловой, пропавшей в ночь Праздника маяка в 2011 году.

[English](README.en.md) · [Сайт](https://miron11265282.github.io/SignalLost-Miron1126/) · [Играть в браузере](https://miron11265282.github.io/SignalLost-Miron1126/play/) · [Скачать](https://github.com/miron11265282/SignalLost-Miron1126/releases/latest) · [Канал в Telegram](https://t.me/Claude_Coding_Miron1126) · [Telegram](https://t.me/miron1126)

![Сборка секторов фото](.github/media/ru_strips.jpg)

## Что внутри

- **5 дел** (Лиза, «Мёртвый эфир», «Чужой номер», «Золотой фонд», «Предыдущий мастер»), в сумме больше 20 устройств: телефоны разных эпох, ноутбуки с паролем, флешки и карты памяти.
- **10 видов головоломок:** дамп памяти, очистка записи, склейка снимков, шифры, сигнатуры файлов, хронология звонков, метаданные на карте, допрос с ограниченным терпением, видеокадр и доска улик.
- **Обвинение:** назови виновного среди ложных подозреваемых. Ошибка стоит доверия.
- **Помощник Лео** (A), **радио** (R) с пятью собственными песнями, озвучка записей, **магазин** (M) с оформлением стола, уровни и необязательный рейтинг, **редактор дел**.
- Нарисованные нуарные портреты и снимки, 14 концовок, достижения, RU и EN. Без таймеров.

| Дамп памяти | Очистка записи | Доска улик |
|---|---|---|
| ![](.github/media/ru_hex.jpg) | ![](.github/media/ru_audio.jpg) | ![](.github/media/ru_board.jpg) |

## Скачать

| Windows | Windows Portable | macOS | Linux |
|---|---|---|---|
| [SignalLost-Setup.exe](https://github.com/miron11265282/SignalLost-Miron1126/releases/latest/download/SignalLost-Setup.exe) | [SignalLost-Portable.exe](https://github.com/miron11265282/SignalLost-Miron1126/releases/latest/download/SignalLost-Portable.exe) | [Apple Silicon](https://github.com/miron11265282/SignalLost-Miron1126/releases/latest/download/SignalLost-Mac-arm64.dmg) · [Intel](https://github.com/miron11265282/SignalLost-Miron1126/releases/latest/download/SignalLost-Mac-x64.dmg) | [AppImage](https://github.com/miron11265282/SignalLost-Miron1126/releases/latest/download/SignalLost-Linux.AppImage) · [deb](https://github.com/miron11265282/SignalLost-Miron1126/releases/latest/download/SignalLost-Linux.deb) |

Установленная версия для Windows обновляется сама. Игра есть в [Miron Hub](https://miron11265282.github.io/hub/).

**Клавиши:** N — блокнот, B — доска улик, A — помощник, R — радио, M — магазин, H — подсказка, Esc — назад, F11 — во весь экран.

## Для разработчиков

- `game/` — сама игра, чистый HTML/CSS/JS без зависимостей и без файлов картинок: все снимки рисуются процедурно (`js/photo.js`), звук синтезируется (`js/audio.js`).
- `desktop/` — обёртка Electron. Релиз: поднять `version` в `desktop/package.json` и запушить в `main` — workflow **Build** соберёт Windows, macOS и Linux и опубликует релиз.
- `docs/` — сайт на GitHub Pages (Settings → Pages → main, /docs), `docs/play` — копия `game/`.

Все люди, места и устройства вымышлены.

---

**Другие проекты:** [PhoneLogy](https://github.com/miron11265282/PhoneLogy-Miron1126) · [Flash Lab 7](https://github.com/miron11265282/FlashLab-Miron1126) · [TechShop](https://github.com/miron11265282/TechShop-Miron1126) · [Нумерология](https://github.com/miron11265282/Numerology-miron1126) · [miron1126mess](https://github.com/miron11265282/miron1126mess) · [TechVerse](https://github.com/miron11265282/TechVerse-Miron1126) · [Miron Hub](https://miron11265282.github.io/hub/) · [Сайт](https://miron11265282.github.io/) · [Telegram](https://t.me/miron1126)
