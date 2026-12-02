# Signal Lost

**Детективная головоломка о стёртых данных.** Вам присылают старые телефоны, а вы достаёте из них то, что люди удалили: фото, переписку, голосовые записи. Из обрывков складывается история Лизы Орловой, пропавшей в ночь Праздника маяка в 2011 году.

[English](README.en.md) · [Сайт](https://miron11265282.github.io/SignalLost-Miron1126/) · [Играть в браузере](https://miron11265282.github.io/SignalLost-Miron1126/play/) · [Скачать](https://github.com/miron11265282/SignalLost-Miron1126/releases/latest) · [Канал в Telegram](https://t.me/Claude_Coding_Miron1126) · [Telegram](https://t.me/miron1126)

![Сборка секторов фото](.github/media/ru_strips.jpg)

## Что внутри

- **4 телефона** разных эпох: слайдер, раскладушка, кнопочный «кирпич» и смартфон, у каждого своя мини-ОС.
- **5 видов восстановления:** вырезание SMS из шестнадцатеричного дампа, очистка голосовой записи по спектрограмме, сборка перепутанных секторов JPEG, склейка порванного снимка, расшифровка заметки. Плюс PIN-коды и графический ключ.
- **Доска улик:** найденное сводится в выводы «кто, где, когда». Угадать нельзя — только понять.
- **3 концовки**, 10 достижений, полностью на русском и английском.
- Без таймеров. Мышь, ночь, дождь за окном.

| Дамп памяти | Очистка записи | Доска улик |
|---|---|---|
| ![](.github/media/ru_hex.jpg) | ![](.github/media/ru_audio.jpg) | ![](.github/media/ru_board.jpg) |

## Скачать

| Windows | Windows Portable | macOS | Linux |
|---|---|---|---|
| [SignalLost-Setup.exe](https://github.com/miron11265282/SignalLost-Miron1126/releases/latest/download/SignalLost-Setup.exe) | [SignalLost-Portable.exe](https://github.com/miron11265282/SignalLost-Miron1126/releases/latest/download/SignalLost-Portable.exe) | [Apple Silicon](https://github.com/miron11265282/SignalLost-Miron1126/releases/latest/download/SignalLost-Mac-arm64.dmg) · [Intel](https://github.com/miron11265282/SignalLost-Miron1126/releases/latest/download/SignalLost-Mac-x64.dmg) | [AppImage](https://github.com/miron11265282/SignalLost-Miron1126/releases/latest/download/SignalLost-Linux.AppImage) · [deb](https://github.com/miron11265282/SignalLost-Miron1126/releases/latest/download/SignalLost-Linux.deb) |

Установленная версия для Windows обновляется сама. Игра есть в [Miron Hub](https://github.com/miron11265282/MironHub).

**Клавиши:** N — блокнот, B — доска улик, Esc — назад, F11 — во весь экран.

## Для разработчиков

- `game/` — сама игра, чистый HTML/CSS/JS без зависимостей и без файлов картинок: все снимки рисуются процедурно (`js/photo.js`), звук синтезируется (`js/audio.js`).
- `desktop/` — обёртка Electron. Релиз: поднять `version` в `desktop/package.json` и запушить в `main` — workflow **Build** соберёт Windows, macOS и Linux и опубликует релиз.
- `docs/` — сайт на GitHub Pages (Settings → Pages → main, /docs), `docs/play` — копия `game/`.

Все люди, места и устройства вымышлены.

---

**Другие проекты:** [PhoneLogy](https://github.com/miron11265282/PhoneLogy-Miron1126) · [Flash Lab 7](https://github.com/miron11265282/FlashLab-Miron1126) · [TechShop](https://github.com/miron11265282/TechShop-Miron1126) · [Нумерология](https://github.com/miron11265282/Numerology-miron1126) · [miron1126mess](https://github.com/miron11265282/miron1126mess) · [TechVerse](https://github.com/miron11265282/TechVerse-Miron1126) · [Miron Hub](https://github.com/miron11265282/MironHub) · [Сайт](https://miron11265282.github.io/) · [Telegram](https://t.me/miron1126)
