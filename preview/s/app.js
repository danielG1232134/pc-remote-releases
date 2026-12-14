/* PC Remote 2 — приложение для телефона */
"use strict";
const APP_VERSION = "4.8";
/* ═════════════ язык интерфейса RU / EN ═════════════ */
const LANG = (localStorage.getItem("pcr_lang") || (/^ru/i.test(navigator.language || "") ? "ru" : "en"));
function setLang(l) { if (l === LANG) return; localStorage.setItem("pcr_lang", l); location.reload(); }
const I18N = {
  // — главный экран —
  "Мои компьютеры": "My computers",
  "Пока пусто": "Nothing here yet",
  "Введи код с компьютера, и он появится здесь.": "Enter the code from your computer and it'll show up here.",
  "Открой новую версию — работает везде": "Open the new version — works anywhere",
  "Подключиться по коду": "Connect with a code",
  "Скачать для компьютера": "Download for computer",
  "Добавь на экран «Домой»": "Add to Home Screen",
  "Поделиться": "Share",
  " внизу Safari": " at the bottom of Safari",
  "(или «⋯» → «Поделиться»)": "(or “⋯” → “Share”)",
  "Выбери ": "Choose ",
  "«На экран „Домой“»": "“Add to Home Screen”",
  "«Добавить»": "“Add”",
  "Открой ": "Open ",
  " с экрана «Домой» и введи код": " from the Home Screen and enter the code",
  "Займёт пару секунд, и PC Remote откроется как обычное приложение.": "Takes a couple of seconds, and PC Remote opens like a normal app.",
  "Нажми ": "Tap ",
  " внизу Safari": " at the bottom of Safari",
  "Продолжить в браузере": "Continue in browser",
  "Добавь на экран «Домой»: ": "Add to Home Screen: ",
  // — окно кода —
  "Подключиться": "Connect",
  "Введи код с экрана компьютера.": "Enter the code from your computer's screen.",
  "На сколько": "For how long",
  "Один раз": "Once",
  "1 час": "1 hour",
  "24 часа": "24 hours",
  "Навсегда": "Forever",
  "Имя этого устройства": "This device's name",
  "Адрес компьютера вручную ›": "Enter computer address manually ›",
  "Отмена": "Cancel",
  " или ": " or ",
  "Больше код не понадобится.": "You won't need the code again.",
  "Код нужен снова через сутки.": "You'll need the code again in a day.",
  "Код нужен снова через час.": "You'll need the code again in an hour.",
  "Только на этот раз.": "Just this once.",
  // — панель компьютер→компьютер —
  "← Отключиться": "← Disconnect",
  "Звуки и картинки": "Sounds & images",
  "Программы": "Programs",
  "Файлы": "Files",
  "Ещё": "More",
  "Меню": "Menu",
  "Полный экран + захват клавиш": "Fullscreen + key capture",
  "Скрыть": "Hide",
  // — джойстик мыши / пульт —
  "ЛКМ": "LMB",
  "ПКМ": "RMB",
  "Веди пальцем — мышь едет": "Drag your finger — the mouse moves",
  "Тап — клик · Два пальца — прокрутка": "Tap — click · Two fingers — scroll",
  "Тап двумя — правый клик · Удержать — тащить": "Two-finger tap — right-click · Hold — drag",
  "Пробел": "Space",
  "Тёмный экран": "Dark screen",
  "🌑 Тёмный экран": "🌑 Dark screen",
  "Звук на телефон": "Sound to phone",
  "📱 Звук на телефон": "📱 Sound to phone",
  // — игра —
  "⬅ джойстик (WASD)": "⬅ joystick (WASD)",
  "камера: веди пальцем ➡": "camera: drag your finger ➡",
  "Бег": "Run",
  "Присесть": "Crouch",
  "Прицел": "Aim",
  "Прыжок": "Jump",
  "Огонь": "Fire",
  "Поверни телефон горизонтально": "Turn your phone sideways",
  "(выключи «Блокировку ориентации» в Пункте управления)": "(turn off Orientation Lock in Control Center)",
  "Играть так": "Play like this",
  // — верхняя панель —
  "Компьютер": "Computer",
  "подключение…": "connecting…",
  "Экран": "Screen",
  "Игра": "Game",
  "Скрыть панели": "Hide panels",
  "Трекпад": "Trackpad",
  "Точный": "Precise",
  "Джойстик": "Joystick",
  // — нижнее меню —
  "Клавиатура": "Keyboard",
  "Окна": "Windows",
  "Звуки": "Sounds",
  // — Alt-Tab —
  "Выбор окна": "Pick a window",
  " — стрелками или нажми на окно мышкой": " — use arrows or tap a window",
  "✓ Открыть": "✓ Open",
  // — клавиатура —
  "⌨ Вся": "⌨ Full",
  "Клавиатура компьютера": "Computer keyboard",
  "Подключаюсь…": "Connecting…",
  "Назад": "Back",
  // — лист: текст —
  "Написать текст": "Type text",
  "⌨️ Печатать сразу": "⌨️ Type live",
  "Напиши или надиктуй 🎤 — текст напечатается на компьютере": "Type or dictate 🎤 — it'll be typed on the computer",
  "Отправить + Enter": "Send + Enter",
  "Отправить": "Send",
  // — лист: окна —
  "Окна и вкладки": "Windows & tabs",
  "🔽 Свернуть активное": "🔽 Minimize active",
  "🖥 Рабочий стол": "🖥 Desktop",
  "Все окна": "All windows",
  "‹ Вкладка": "‹ Tab",
  "Вкладка ›": "Tab ›",
  "＋ Вкладка": "＋ Tab",
  "✕ Вкладка": "✕ Tab",
  "‹ Стол": "‹ Desktop",
  "Стол ›": "Desktop ›",
  // — лист: кнопки/программы —
  "Мои кнопки": "My buttons",
  "Изменить": "Edit",
  "Скопировал ссылку? Вставь, откроется на компьютере": "Copied a link? Paste it — it'll open on the computer",
  "Нажми сюда → «Вставить»": "Tap here → Paste",
  "Вставить из буфера": "Paste from clipboard",
  "Сайты и ссылки открывать в:": "Open sites & links in:",
  "Здесь будут твои кнопки": "Your buttons will be here",
  "Добавь программы и сайты, которые открываешь чаще всего — они будут только на этом компьютере.": "Add the programs and sites you open most — they stay on this computer only.",
  "＋ Добавить кнопку": "＋ Add button",
  "🖥 Программа": "🖥 Program",
  "🌐 Сайт": "🌐 Site",
  "⚙ Своё": "⚙ Custom",
  "🔍 Найти программу на компьютере": "🔍 Find a program on the computer",
  "Адрес, например youtube.com": "Address, e.g. youtube.com",
  "Название кнопки": "Button name",
  "Кинопоиск": "Kinopoisk",
  "Открывать в браузере": "Open in browser",
  "＋ Добавить сайт": "＋ Add site",
  "Название": "Name",
  "Сайт, видео, программа, файл или папка": "Site, video, program, file or folder",
  "＋ Добавить": "＋ Add",
  "‹ Готово": "‹ Done",
  "Кнопка": "Button",
  "Открыть сейчас в…": "Open now in…",
  "✏️ Переименовать": "✏️ Rename",
  "🗑 Удалить кнопку": "🗑 Delete button",
  // — лист: звук —
  "Звук и приколы": "Sound & fun",
  "📱 Звук компьютера на телефон": "📱 Computer sound to phone",
  "Без звука на компьютере": "Mute on the computer",
  "Без звука на ПК": "Mute PC",
  "Найти": "Find",
  "Сказать": "Say",
  "Фото": "Photo",
  "＋ Загрузить свой звук с телефона": "＋ Upload your own sound from phone",
  "Долгое нажатие на свой звук — удалить": "Long-press your sound to delete",
  "Например: pig, laugh, airhorn, взрыв…": "E.g.: pig, laugh, airhorn, boom…",
  "🐷 Свинья": "🐷 Pig",
  "😂 Смех": "😂 Laugh",
  "📯 Дудка": "📯 Air horn",
  "👏 Аплодисменты": "👏 Applause",
  "🥁 Барабаны": "🥁 Drums",
  "🐱 Кошка": "🐱 Cat",
  "🐶 Собака": "🐶 Dog",
  "💥 Взрыв": "💥 Boom",
  "😱 Крик": "😱 Scream",
  "🎺 Провал": "🎺 Fail",
  "🤪 Мультяшные": "🤪 Cartoon",
  "🦗 Тишина": "🦗 Crickets",
  "Ищи лучше по-английски: airhorn, laugh, fail, pig, wow…": "Search works best in English: airhorn, laugh, fail, pig, wow…",
  "📷 Выбери фото — оно появится на экране компьютера": "📷 Pick a photo — it'll show on the computer screen",
  "На весь экран": "Fullscreen",
  "Окошком": "Windowed",
  "5 сек": "5 sec",
  "15 сек": "15 sec",
  "Пока не закрою": "Until I close it",
  "✕ Убрать": "✕ Remove",
  "🖼 Показать на компьютере": "🖼 Show on computer",
  "На компьютере картинка закрывается кликом или Esc.": "On the computer the image closes with a click or Esc.",
  "Например: Привет, я компьютер!": "E.g.: Hi, I'm your computer!",
  "Всем привет!": "Hello everyone!",
  "Ты проиграл": "You lost",
  "Внимание, внимание!": "Attention, attention!",
  "Я слежу за тобой": "I'm watching you",
  "Иди спать": "Go to sleep",
  // — лист: файлы —
  "Файлы компьютера": "Computer files",
  "Наверх": "Up",
  "Загрузить сюда файл": "Upload a file here",
  "Выбери диск или папку": "Choose a drive or folder",
  // — лист: ещё —
  "Окна компьютера": "Computer windows",
  "Свернуть / закрыть окна": "Minimize / close windows",
  "Клавиши": "Keys",
  "Копировать": "Copy",
  "Вставить": "Paste",
  "Отменить": "Undo",
  "Выделить всё": "Select all",
  "Пуск": "Start",
  "F11 весь экран": "F11 fullscreen",
  "F5 обновить": "F5 refresh",
  "Alt+F4 закрыть": "Alt+F4 close",
  "Диспетчер": "Task Manager",
  "Скриншот": "Screenshot",
  "Буфер обмена (телефон ⇄ компьютер)": "Clipboard (phone ⇄ computer)",
  "Текст или ссылка…": "Text or link…",
  "Отправить на компьютер": "Send to computer",
  "Взять с компьютера": "Take from computer",
  "Открыть на компьютере": "Open on computer",
  "Скопировать на телефон": "Copy to phone",
  "Картинка": "Image",
  "Эконом": "Eco",
  "Обычное": "Normal",
  "Чёткое": "Sharp",
  "🎬 Видео": "🎬 Video",
  "🎮 60 к/с": "🎮 60 fps",
  "⚡ 120 к/с": "⚡ 120 fps",
  "120 к/с — для быстрых игр. Реальная плавность зависит от мощности компьютера и скорости сети.": "120 fps — for fast games. Real smoothness depends on your computer's power and network speed.",
  "Скорость мыши": "Mouse speed",
  "Камера в игре": "In-game camera",
  "Размер курсора": "Cursor size",
  "Скачать PC Remote": "Download PC Remote",
  "Выключить монитор": "Turn off monitor",
  "Заблокировать": "Lock",
  "Сон": "Sleep",
  "Перезагрузить": "Restart",
  "Выключить": "Shut down",
  "Язык": "Language",
  // — динамические сообщения —
  "Код — 6 цифр": "Code — 6 digits",
  "Ищу компьютер через интернет…": "Looking for the computer over the internet…",
  "Ищу компьютер…": "Looking for the computer…",
  "Подключаюсь через интернет…": "Connecting over the internet…",
  "Код не найден. Проверь, что он совпадает с кодом на экране компьютера сейчас (он меняется каждые 10 минут), и что PC Remote там запущен.": "Code not found. Make sure it matches the code on the computer's screen right now (it changes every 10 minutes) and that PC Remote is running there.",
  "Компьютер нашёлся, но сеть, к которой подключён телефон, не пускает к нему (часто так делают школьный, рабочий или гостевой Wi‑Fi и фильтры провайдера). Попробуй другую сеть, например мобильный интернет или домашний Wi‑Fi.": "The computer was found, but the network your device is on won't let it reach the computer (school, work or guest Wi‑Fi and provider filters often do this). Try another network, e.g. mobile data or home Wi‑Fi.",
  "Компьютер не отвечает. Пробую ещё раз…\n(он включён и PC Remote запущен?)": "The computer isn't responding. Trying again…\n(is it on and is PC Remote running?)",
  "Неверный код. Посмотри новый в панели PC Remote на компьютере.": "Wrong code. Check the new one in the PC Remote panel on the computer.",
  "Неверный код": "Wrong code",
  "Нет связи с интернетом (не получилось проверить код). Проверь интернет на телефоне и нажми ещё раз.": "No internet connection (couldn't check the code). Check your phone's internet and try again.",
  "Нет связи с компьютером. Переподключаюсь…": "No connection to the computer. Reconnecting…",
  "Доступ истёк или был отключён на компьютере. Введи новый код.": "Access expired or was turned off on the computer. Enter a new code.",
  "нет связи": "no connection",
  "через интернет": "over the internet",
  "Готово": "Done",
  "Ошибка": "Error",
  "ошибка": "error",
  "Не получилось": "Didn't work",
  "Не получилось загрузить": "Upload failed",
  "Не получилось открыть фото": "Couldn't open the photo",
  "Не получилось отправить фото": "Couldn't send the photo",
  "Не получилось показать фото": "Couldn't show the photo",
  "Не получилось проиграть": "Couldn't play",
  "Отправляю фото…": "Sending photo…",
  "🖼 Фото на экране компьютера!": "🖼 Photo is on the computer screen!",
  "Сначала выбери фото": "Pick a photo first",
  "Сначала вставь или напиши текст": "Paste or type some text first",
  "Отправлено + Enter": "Sent + Enter",
  "Отправлено": "Sent",
  "Убрано": "Removed",
  "Экран компьютера снова виден": "The computer screen is visible again",
  "Тёмный экран: ВКЛ": "Dark screen: ON",
  "🌑 Монитор чёрный, а картинка на телефоне идёт. На компьютере убрать — Ctrl+Alt+B": "🌑 Monitor is black, but the picture still streams to the phone. On the computer press Ctrl+Alt+B to turn it off",
  "Открываю диспетчер задач": "Opening Task Manager",
  "Открываю": "Opening",
  "🔗 Открываю на компьютере: ": "🔗 Opening on the computer: ",
  "🕶 Открываю в режиме инкогнито": "🕶 Opening in incognito",
  " в режиме инкогнито": " in incognito",
  "📋 Скопировано": "📋 Copied",
  "⬇️ Взял текст с компьютера": "⬇️ Took text from the computer",
  "⬆️ Текст в буфере компьютера — там можно нажать Ctrl+V": "⬆️ Text is in the computer's clipboard — you can press Ctrl+V there",
  "Буфер компьютера пустой": "The computer's clipboard is empty",
  "Буфер пустой": "Clipboard is empty",
  "Выдели текст и нажми «Скопировать»": "Select text and tap “Copy”",
  "Нажми в поле и выбери «Вставить» — ссылка сразу откроется": "Tap the field and choose “Paste” — the link will open right away",
  "Напиши адрес сайта": "Type a website address",
  "Нужны название и что запускать": "Name and what to run are required",
  "Добавить кнопку": "Add button",
  "🔊 Играет на компьютере": "🔊 Playing on the computer",
  "Послушать на телефоне": "Listen on the phone",
  "Как назвать звук?": "Name this sound?",
  "Новое название:": "New name:",
  "Сохранить": "Save",
  "Звук на телефоне: <b>ВКЛ</b>": "Sound on the phone: <b>ON</b>",
  "Звук: ВКЛ": "Sound: ON",
  "Звук компьютера на телефон": "Computer sound to phone",
  "Нажми «Звук» ещё раз — iPhone заблокировал воспроизведение": "Tap “Sound” again — iPhone blocked playback",
  "🗣 Говорю…": "🗣 Speaking…",
  "Включить на компьютере": "Turn on at the computer",
  "без звука": "muted",
  "Перетаскивание — веди палец": "Drag — move your finger",
  "Панели скрыты — кнопка ☰ в углу вернёт их": "Panels hidden — the ☰ button in the corner brings them back",
  "Полный захват клавиш включён. Выйти — удерживай Esc": "Full key capture is on. Hold Esc to exit",
  "Управляй мышью и клавиатурой. Полный захват клавиш (Esc, Win, Tab) — кнопка ⛶ сверху": "Control the mouse and keyboard. Full key capture (Esc, Win, Tab) — the ⛶ button on top",
  "🎯 Точный: курсор едет за пальцем как по картинке, медленно — точнее. Лупа показывает цель. Тап — клик туда, где курсор": "🎯 Precise: the cursor follows your finger like on an image; slower is more exact. The loupe shows the target. Tap — click where the cursor is",
  "🕹 Джойстик: веди джойстик — курсор плывёт. Справа ЛКМ, ПКМ и прокрутка": "🕹 Joystick: drag the joystick — the cursor glides. LMB, RMB and scroll are on the right",
  "🖱️ Трекпад: веди пальцем — мышь едет, тап — клик, удержать — тащить": "🖱️ Trackpad: drag your finger — the mouse moves, tap — click, hold — drag",
  "Выбери окно: ◀ ▶ или нажми на него": "Pick a window: ◀ ▶ or tap it",
  "Проверяю обновления…": "Checking for updates…",
  "У тебя последняя версия ✓": "You're on the latest version ✓",
  "Есть обновление ": "Update available ",
  "⬆️ Доступно обновление PC Remote ": "⬆️ PC Remote update available ",
  "Приложение обновилось": "The app has updated",
  "Нажми, чтобы загрузить новую версию": "Tap to load the new version",
  "Доступна версия ": "Version available ",
  "⚠️ PC Remote на компьютере работает без прав администратора — диспетчер задач и игры могут не слушаться. Запусти START.bat ещё раз.": "⚠️ PC Remote on the computer is running without administrator rights — Task Manager and games may not respond. Run START.bat again.",
  "Выключить компьютер? Включить его с телефона потом не получится.": "Shut down the computer? You won't be able to turn it back on from the phone.",
  "Заблокировать? Пока на компьютере не введут пароль, управлять им с телефона не получится.": "Lock it? Until someone enters the password on the computer, you won't be able to control it from the phone.",
  "Отправить компьютер в сон? Разбудить его с телефона не получится.": "Put the computer to sleep? You won't be able to wake it from the phone.",
  "Перезагрузить компьютер?": "Restart the computer?",
  "Телефон": "Phone",
  "Все": "All",
  "Мои": "Mine",
  "Разное": "Other",
  "Монитор ": "Monitor ",
  "удалить": "delete",
  "Удалить звук «": "Delete sound “",
  "Загружаю «": "Uploading “",
  "Звук «": "Sound “",
  "» добавлен 🎵": "” added 🎵",
  "Не удалось отправить «": "Couldn't send “",
  "Отправляю «": "Sending “",
  "✅ Отправлено на компьютер: ": "✅ Sent to the computer: ",
  " из ": " of ",
  "Подключаюсь к «": "Connecting to “",
  "⬇️ Скачиваю «": "⬇️ Downloading “",
  "свёрнуто": "minimized",
  " дома": " at home",
  " ГБ": " GB", " МБ": " MB", " КБ": " KB",
  "к/с": "fps", "Мбит/с": "Mbps",
  "Твой код (действует 10 минут)": "Your code (valid for 10 minutes)",
  " на компьютере · приложение ": " on the computer · app ",
  "Новые возможности и исправления": "New features and fixes",
  "Обновить": "Update",
  "Перезапустить": "Restart",
  "Проверить обновления": "Check for updates",
  "Английский": "English", "Русский": "Russian",
  "«": "“", "»": "”",
  "В сети": "Online", "Не в сети": "Offline", "Проверяю…": "Checking…",
  "навсегда": "forever", "через интернет": "over the internet", "дома": "at home", "до ": "until ",
  "Точно убрать «": "Remove “", "» из избранного?": "” from saved?",
  "Чтобы снова подключиться, понадобится код с этого компьютера.": "To connect again you'll need the code from that computer.",
  "Напиши новое имя, чтобы переименовать,": "Type a new name to rename,",
  "или «удалить», чтобы убрать из избранного:": "or “delete” to remove it from saved:",
};
let _TRL = null;
function _trList() { if (!_TRL) _TRL = Object.keys(I18N).map((k) => [k, I18N[k]]).sort((a, b) => b[0].length - a[0].length); return _TRL; }
function tr(s) {
  if (LANG !== "en" || s == null) return s;
  s = String(s);
  if (!/[А-Яа-яЁё]/.test(s)) return s;
  for (const [ru, en] of _trList()) if (s.indexOf(ru) >= 0) s = s.split(ru).join(en);
  return s;
}
function translateUI() {
  if (LANG !== "en") return;
  document.documentElement.lang = "en";
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
  const nodes = []; let node;
  while ((node = walker.nextNode())) if (/[А-Яа-яЁё]/.test(node.nodeValue)) nodes.push(node);
  for (const n of nodes) { const t2 = tr(n.nodeValue); if (t2 !== n.nodeValue) n.nodeValue = t2; }
  document.querySelectorAll("[placeholder]").forEach((e) => { if (/[А-Яа-яЁё]/.test(e.placeholder)) e.placeholder = tr(e.placeholder); });
  document.querySelectorAll("[title]").forEach((e) => { if (/[А-Яа-яЁё]/.test(e.title)) e.title = tr(e.title); });
}
(function () { const _c = window.confirm.bind(window); window.confirm = (m) => _c(tr(m)); })();
(function () { const _p = window.prompt.bind(window); window.prompt = (m, d) => _p(tr(m), d); })();
if (document.readyState !== "loading") setTimeout(translateUI, 0); else document.addEventListener("DOMContentLoaded", translateUI);
/* Приложение открыто с постоянного адреса в интернете (GitHub Pages), а не с самого компьютера */
const HOSTED = /github\.io$/.test(location.hostname);
const SETUP_URL = "https://github.com/danielG1232134/pc-remote-releases/raw/main/PCRemote-Setup.exe";
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
/* SHA-256 (нужен, чтобы найти компьютер по коду; crypto.subtle недоступен на http) */
function sha256hex(str) {
  const K = new Uint32Array([0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2]);
  const H = new Uint32Array([0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19]);
  const msg = new TextEncoder().encode(str), l = msg.length;
  const n = ((l + 9 + 63) >> 6) << 6, buf = new Uint8Array(n);
  buf.set(msg); buf[l] = 0x80;
  const dv = new DataView(buf.buffer);
  dv.setUint32(n - 4, (l * 8) >>> 0); dv.setUint32(n - 8, Math.floor(l * 8 / 4294967296));
  const W = new Uint32Array(64), r = (x, k) => (x >>> k) | (x << (32 - k));
  for (let i = 0; i < n; i += 64) {
    for (let t = 0; t < 16; t++) W[t] = dv.getUint32(i + t * 4);
    for (let t = 16; t < 64; t++) W[t] = W[t - 16] + (r(W[t - 15], 7) ^ r(W[t - 15], 18) ^ (W[t - 15] >>> 3)) + W[t - 7] + (r(W[t - 2], 17) ^ r(W[t - 2], 19) ^ (W[t - 2] >>> 10));
    let [a, b, c, d, e, f, g, h] = H;
    for (let t = 0; t < 64; t++) {
      const t1 = (h + (r(e, 6) ^ r(e, 11) ^ r(e, 25)) + ((e & f) ^ (~e & g)) + K[t] + W[t]) >>> 0;
      const t2 = ((r(a, 2) ^ r(a, 13) ^ r(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) >>> 0;
      h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
    }
    H[0] += a; H[1] += b; H[2] += c; H[3] += d; H[4] += e; H[5] += f; H[6] += g; H[7] += h;
  }
  return [...H].map((x) => x.toString(16).padStart(8, "0")).join("");
}


const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ═════════════ иконки (единый векторный набор вместо эмодзи) ═════════════ */
const ICONS = {
  keyboard: '<rect x="2.5" y="6" width="19" height="12" rx="2.2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
  windows: '<rect x="3" y="3" width="13" height="13" rx="2"/><path d="M8.5 20.5H19a1.5 1.5 0 0 0 1.5-1.5V8.5"/>',
  apps: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/>',
  sound: '<path d="M4 9.5v5h3.5L13 19V5L7.5 9.5H4z"/><path d="M16.5 9.5a3.5 3.5 0 0 1 0 5"/><path d="M19 7a7 7 0 0 1 0 10"/>',
  folder: '<path d="M3 7.5a2 2 0 0 1 2-2h3.8l2 2H19a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7.5z"/>',
  more: '<path d="M5.5 12h.01M12 12h.01M18.5 12h.01"/>',
  monitor: '<rect x="2.5" y="4" width="19" height="12.5" rx="2.4"/><path d="M8 20.5h8M12 16.5v4"/>',
  game: '<rect x="2.5" y="7" width="19" height="10" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><path d="M15.5 11h.01M18 13.5h.01"/>',
  mouse: '<rect x="7" y="3" width="10" height="18" rx="5"/><path d="M12 7v3"/>',
  expand: '<path d="M8 3.5H5A1.5 1.5 0 0 0 3.5 5v3M16 3.5h3A1.5 1.5 0 0 1 20.5 5v3M8 20.5H5A1.5 1.5 0 0 1 3.5 19v-3M16 20.5h3a1.5 1.5 0 0 0 1.5-1.5v-3"/>',
  home: '<path d="M4 11l8-7 8 7"/><path d="M6 10v9h12v-9"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.6 2.4 2.6 14.6 0 17c-2.6-2.4-2.6-14.6 0-17z"/>',
  star: '<path d="M12 3.5l2.6 5.3 5.8.9-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.6 9.7l5.8-.9z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  laptop: '<rect x="4" y="5" width="16" height="11" rx="1.6"/><path d="M2 20h20"/>',
  download: '<path d="M12 4v10M8 10.5l4 4 4-4"/><path d="M5 19.5h14"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  signal: '<path d="M4.5 11a10.5 10.5 0 0 1 15 0M7.5 14a6.3 6.3 0 0 1 9 0"/><path d="M12 17.5h.01"/>',
  moon: '<path d="M20 13.5A8 8 0 1 1 10.5 4a6.5 6.5 0 0 0 9.5 9.5z"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="9.5" rx="2.2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  restart: '<path d="M20 11a8 8 0 1 0-2 6"/><path d="M20 20v-5h-5"/>',
  power: '<path d="M12 3.5v8"/><path d="M7 6.5a7 7 0 1 0 10 0"/>',
  link: '<path d="M9.5 14.5l5-5"/><path d="M10.5 6.5l1.4-1.4a3.8 3.8 0 0 1 5.4 5.4L15.9 12"/><path d="M13.5 17.5l-1.4 1.4a3.8 3.8 0 0 1-5.4-5.4L8.1 12"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>',
  upload: '<path d="M12 15.5V4.5M8 8.5l4-4 4 4"/><path d="M5 20h14"/>',
  arrowup: '<path d="M12 19V6M6 12l6-6 6 6"/>',
  mute: '<path d="M4 9.5v5h3.5L13 19V5L7.5 9.5H4z"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5"/>',
  file: '<path d="M6 3h7.5L19 8.5V21H6z"/><path d="M13 3v6h6"/>',
  image: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.2"/><circle cx="9" cy="10" r="1.6"/><path d="M4.5 17.5l4.5-4 3.5 2.6L16 13l4 3.5"/>',
  video: '<rect x="3" y="6" width="12.5" height="12" rx="2"/><path d="M15.5 10l5.5-3v10l-5.5-3z"/>',
  music: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
  archive: '<rect x="4" y="4" width="16" height="16" rx="2.2"/><path d="M11 4v4M13 4v4M11 12h2v3.5h-2z"/>',
  doc: '<path d="M6 3h7.5L19 8.5V21H6z"/><path d="M13 3v6h6"/><path d="M9 13h6M9 16.5h6"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3.5v2.3M12 18.2v2.3M4.4 7.5l2 1.1M17.6 15.4l2 1.1M4.4 16.5l2-1.1M17.6 8.6l2-1.1"/>',
  phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.6"/><path d="M10.5 18.5h3"/>',
  speaker: '<path d="M4 9.5v5h3.5L13 19V5L7.5 9.5H4z"/><path d="M16.5 9.5a3.5 3.5 0 0 1 0 5"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0"/><path d="M12 17.5V21M9 21h6"/>',
};
function icon(name, cls) { return `<svg class="ic-svg${cls ? " " + cls : ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ""}</svg>`; }
function hydrateIcons(root) { (root || document).querySelectorAll("[data-ic]").forEach((el) => { el.innerHTML = icon(el.dataset.ic); }); }
hydrateIcons();

/* ═════════════ настройки и избранное ═════════════ */
const store = {
  get(k, d) { try { const v = localStorage.getItem("pcr_" + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem("pcr_" + k, JSON.stringify(v)); } catch {} },
};
function myDeviceId() {
  let id = store.get("device_id");
  if (!id || typeof id !== "string" || id.length !== 8) {
    const c = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    id = Array.from({ length: 8 }, () => c[Math.floor(Math.random() * c.length)]).join("");
    store.set("device_id", id);
  }
  return id;
}
const settings = Object.assign(
  { input: "trackpad", quality: "high", sens: 1.6, gsens: 2.5, csize: 32, view: "screen", phoneName: "" },
  store.get("settings", {})
);
const saveSettings = () => store.set("settings", settings);
const baseOf = (h) => {
  h = String(h || "").trim().replace(/\/+$/, "");
  if (!h) return "";
  if (/^https?:\/\//.test(h)) return h;
  return "http://" + (/:\d+$/.test(h) ? h : h + ":8765");
};
const SECURE = location.protocol === "https:";
const shortHost = (b) => /trycloudflare/.test(b) ? "через интернет" : b.replace(/^https?:\/\//, "");
function candidates(f) {
  const list = [];
  const add = (u) => { u = u && baseOf(u); if (u && !list.includes(u) && !(SECURE && u.startsWith("http:"))) list.push(u); };
  add(f.host); (f.lan || []).forEach(add); add(f.tunnel);
  return list;
}
async function lookupRelay(relay) {
  if (!relay) return null;
  try {
    const t = await (await fetch(`https://ntfy.sh/${relay}/json?poll=1&since=24h`, { cache: "no-store" })).text();
    const msgs = t.trim().split("\n").map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter((m) => m && m.event === "message");
    return msgs.length ? msgs[msgs.length - 1].message.trim() : null;
  } catch { return null; }
}
let lookupNetErr = false;
async function findByCode(code) {
  const topic = "pcr-c-" + sha256hex("pcremote-code:" + code).slice(0, 28);
  lookupNetErr = false;
  for (let i = 0; i < 3; i++) {
    const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 9000);
    try {
      const t = await (await fetch(`https://ntfy.sh/${topic}/json?poll=1&since=20m`, { cache: "no-store", signal: ctl.signal })).text();
      lookupNetErr = false;
      const msgs = t.trim().split("\n").map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter((m) => m && m.event === "message");
      if (msgs.length) return JSON.parse(msgs[msgs.length - 1].message);
      if (i >= 1) return null;
    } catch { lookupNetErr = true; } finally { clearTimeout(to); }
    await new Promise((r) => setTimeout(r, 1200));
  }
  return null;
}
function updateFav(id, patch) {
  const favs = getFavs(), f = favs.find((x) => x.id === id);
  if (f) { Object.assign(f, patch); setFavs(favs); }
}
const getFavs = () => store.get("favs", []).filter((f) => !f.expires || f.expires > Date.now() / 1000);
const setFavs = (f) => store.set("favs", f);

const QUALITY = {
  eco: { maxw: 1280, quality: 60, fps: 12 },
  normal: { maxw: 1920, quality: 80, fps: 24 },
  high: { maxw: 2560, quality: 88, fps: 26 },
  sharp: { maxw: 3840, quality: 92, fps: 30 },   // компьютер по сети — максимальная чёткость
  video: { maxw: 1600, quality: 74, fps: 30 },
  fast: { maxw: 1100, quality: 56, fps: 60 },
  fast120: { maxw: 960, quality: 48, fps: 120 },
};
const MODE_HINT = {
  once: "Только на этот раз.",
  "1h": "Код нужен снова через час.",
  "24h": "Код нужен снова через сутки.",
  forever: "Больше код не понадобится.",
};

let toastT;
function toast(text, ms = 1800) {
  const t = $("#toast");
  t.textContent = tr(text);
  t.classList.add("show");
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove("show"), ms);
}
function showScreen(id) {
  $$(".screen").forEach((s) => s.classList.toggle("active", s.id === id));
  if (window.parent !== window) window.parent.postMessage({ pcr: "controlling", on: id === "control" }, "*");
}

/* ═════════════ мои компьютеры ═════════════ */
function renderFavs() {
  const favs = getFavs();
  setFavs(favs);
  $("#empty").classList.toggle("hidden", favs.length > 0);
  $("#favs").innerHTML = tr(favs.map((f) => {
    const badge = f.mode === "forever"
      ? `<span class="badge">${icon("star", "bi")}навсегда</span>`
      : `<span class="badge tmp">до ${new Date(f.expires * 1000).toLocaleTimeString("ru", { hour: "2-digit", minute: "2-digit" })}</span>`;
    const meta = /trycloudflare/.test(f.host) ? `${icon("globe", "mi")} через интернет`
      : f.tunnel || f.relay ? `${icon("home", "mi")} дома · ${icon("globe", "mi")} через интернет`
      : `${icon("home", "mi")} дома`;
    return `<div class="fav" data-id="${f.id}">
      <div class="pc">${icon("monitor")}<i id="st-${f.id}"></i></div>
      <div class="info"><div class="name"><span>${esc(f.name)}</span>${badge}</div><div class="meta" id="mt-${f.id}"><span class="ostat" id="ost-${f.id}">Проверяю…</span> · ${meta}</div></div>
      <button class="more" data-more="${f.id}">${icon("more")}</button></div>`;
  }).join(""));
  favs.forEach(checkOnline);
  const standalone = navigator.standalone || matchMedia("(display-mode: standalone)").matches;
  $("#installHint").classList.toggle("hidden", !!standalone);
}
async function probe(base, ms = 2500) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), ms);
  try { const r = await fetch(base + "/api/info", { signal: ctl.signal, cache: "no-store" }); return await r.json(); }
  finally { clearTimeout(t); }
}
async function checkOnline(f) {
  const el = document.getElementById("st-" + f.id);
  const ost = document.getElementById("ost-" + f.id);
  try {
    let j = null;
    for (const b of candidates(f)) { try { j = await probe(b); break; } catch {} }
    if (!j) throw 0;
    if (el) el.classList.add("on");
    if (ost) { ost.textContent = tr("В сети"); ost.className = "ostat on"; }
    if (j.pc_name && j.pc_name !== f.name && !f.renamed) {
      const favs = getFavs(), x = favs.find((y) => y.id === f.id);
      if (x) { x.name = j.pc_name; setFavs(favs); }
      const n = document.querySelector(`.fav[data-id="${f.id}"] .name span`);
      if (n) n.textContent = j.pc_name;
    }
  } catch { if (el) el.classList.remove("on"); if (ost) { ost.textContent = tr("Не в сети"); ost.className = "ostat off"; } }
}
$("#favs").addEventListener("click", (e) => {
  const more = e.target.closest("[data-more]");
  const favs = getFavs();
  if (more) {
    const f = favs.find((x) => x.id === more.dataset.more);
    const act = prompt(`«${f.name}»\n\nНапиши новое имя, чтобы переименовать,\nили «удалить», чтобы убрать из избранного:`, f.name);
    if (act == null) return;
    if (["удалить", "delete"].includes(act.trim().toLowerCase())) {
      if (confirm(`Точно убрать «${f.name}» из избранного?\n\nЧтобы снова подключиться, понадобится код с этого компьютера.`)) setFavs(favs.filter((x) => x.id !== f.id));
    }
    else if (act.trim()) { f.name = act.trim(); f.renamed = true; setFavs(favs); }
    renderFavs();
    return;
  }
  const card = e.target.closest(".fav");
  if (card) { const f = favs.find((x) => x.id === card.dataset.id); if (f) connect(f); }
});

/* ═════════════ код ═════════════ */
let pairMode = "forever";
function guessPhoneName() {
  const ua = navigator.userAgent;
  return /iPad/.test(ua) ? "iPad" : /iPhone/.test(ua) ? "iPhone" : /Android/.test(ua) ? "Android" : tr("Телефон");
}
function openPair(host, err) {
  $("#pHost").value = host || "";
  $("#pHost").classList.toggle("hidden", !host);
  $("#pCode").value = "";
  $("#pName").value = settings.phoneName || guessPhoneName();
  $("#pErr").textContent = tr(err || "");
  setPairMode(pairMode);
  $("#pairSheet").classList.remove("hidden");
  setTimeout(() => $("#pCode").focus(), 300);
}
function setPairMode(v) {
  pairMode = v;
  $$("#pMode button").forEach((b) => b.classList.toggle("on", b.dataset.v === v));
  $("#pModeHint").textContent = tr(MODE_HINT[v]);
}
$("#pMode").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) setPairMode(b.dataset.v); });
$("#btnPair").onclick = () => openPair();
$("#pHostToggle").onclick = () => { $("#pHost").classList.toggle("hidden"); if (!$("#pHost").classList.contains("hidden")) $("#pHost").focus(); };
$("#pCancel").onclick = () => $("#pairSheet").classList.add("hidden");
$("#pCode").addEventListener("input", (e) => {
  const d = e.target.value.replace(/\D/g, "").slice(0, 6);
  e.target.value = d.length > 3 ? d.slice(0, 3) + " " + d.slice(3) : d;
});
async function tryPair(base, body) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), /trycloudflare/.test(base) ? 15000 : 5000);
  try {
    const r = await fetch(`${base}/api/pair`, { method: "POST", headers: { "Content-Type": "text/plain" }, body, signal: ctl.signal });
    const j = await r.json();
    return { ok: r.ok, j };
  } catch { return null; } finally { clearTimeout(t); }
}
$("#pGo").onclick = async () => {
  const code = $("#pCode").value.replace(/\D/g, "");
  const name = $("#pName").value.trim() || guessPhoneName();
  const manual = $("#pHost").classList.contains("hidden") ? "" : $("#pHost").value.trim();
  if (code.length !== 6) return ($("#pErr").textContent = tr("Код — 6 цифр"));
  settings.phoneName = name; saveSettings();
  $("#pGo").disabled = true; $("#pGo").textContent = tr("Ищу компьютер…");
  $("#pErr").textContent = "";
  try {
    const bases = [];
    const add = (u) => { u = u && baseOf(u); if (u && !bases.includes(u) && !(SECURE && u.startsWith("http:"))) bases.push(u); };
    if (manual) add(manual.replace(/^(https?:\/\/[^/]+).*$/, "$1"));
    const found = await findByCode(code);
    if (found) { (found.lan || []).forEach(add); add(found.tunnel); }
    if (!HOSTED && location.protocol.startsWith("http")) {  // приложение открыто с самого компьютера → пробуем его адрес первым
      const o = baseOf(location.origin);
      if (o && !bases.includes(o) && !(SECURE && o.startsWith("http:"))) bases.unshift(o);
    }
    const body = JSON.stringify({ code, mode: pairMode, name });
    let res = null, base = null;
    // порядок: домашний адрес найденного компьютера → интернет → (в самом конце) компьютер, с которого открыто приложение
    let wrong = null;
    for (let round = 0; round < 2 && !res; round++) {
      for (const b of bases) {
        $("#pGo").textContent = tr(/trycloudflare/.test(b) ? "Подключаюсь через интернет…" : "Подключаюсь…");
        const r = await tryPair(b, body);
        if (!r) continue;
        if (!r.ok && found && b === location.origin) { wrong = wrong || r; continue; }  // это не тот компьютер
        res = r; base = b; break;
      }
    }
    if (!res) {
      if (!found && lookupNetErr) throw new Error("Нет связи с интернетом (не получилось проверить код). Проверь интернет на телефоне и нажми ещё раз.");
      if (!found) throw new Error("Код не найден. Проверь, что он совпадает с кодом на экране компьютера сейчас (он меняется каждые 10 минут), и что PC Remote там запущен.");
      throw new Error("Компьютер нашёлся, но сеть, к которой подключён телефон, не пускает к нему (часто так делают школьный, рабочий или гостевой Wi‑Fi и фильтры провайдера). Попробуй другую сеть, например мобильный интернет или домашний Wi‑Fi.");
    }
    if (!res.ok) throw new Error(res.j.error === "Неверный код" ? "Неверный код. Посмотри новый в панели PC Remote на компьютере." : res.j.error || "Ошибка");
    const j = res.j;
    const target = { id: Math.random().toString(36).slice(2, 10), host: base, token: j.token, name: j.pc_name, mode: j.mode,
      expires: j.expires, relay: j.relay, tunnel: j.tunnel, lan: j.lan };
    if (j.mode !== "once") {
      const favs = getFavs().filter((f) => !(f.relay && f.relay === j.relay));
      favs.unshift(target);
      setFavs(favs);
    } else sessionStorage.setItem("pcr_once", JSON.stringify(target));
    $("#pairSheet").classList.add("hidden");
    renderFavs();
    connect(target);
  } catch (e) {
    $("#pErr").textContent = tr(e.message);
  } finally { $("#pGo").disabled = false; $("#pGo").textContent = tr("Подключиться"); }
};
$("#pCode").addEventListener("keydown", (e) => { if (e.key === "Enter") $("#pGo").click(); });

/* ═════════════ соединение ═════════════ */
let cur = null, ws = null, info = null;
let retry = 0, retryT = null, authFailed = false;
let frames = 0, bytes = 0, monitorIdx = 0, volState = null;
const send = (obj) => { if (ws && ws.readyState === 1) ws.send(JSON.stringify(obj)); };
const iconUrl = (ik) => ik && cur ? `${cur.base}/api/icon?k=${ik}&t=${encodeURIComponent(cur.token)}` : "";

function connect(target) {
  cur = Object.assign({}, target); info = null; authFailed = false; retry = 0; monitorIdx = 0;
  cur.cands = candidates(cur); cur.ci = 0; cur.base = cur.cands[0] || baseOf(cur.host);
  $("#tName").textContent = target.name;
  if (DESKTOP) {
    $("#dbName").textContent = target.name;
    // полный захват возможен только в защищённом контексте (https): тогда входим в полный экран и Keyboard Lock ловит Escape/Tab/Win.
    // по http (локальная сеть) этого не делаем — иначе Escape уходил бы на выход из полного экрана, а не на компьютер.
    if (navigator.keyboard && navigator.keyboard.lock) { try { if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {}); } catch {} }
  }
  showScreen("control");
  applyView();
  if (DESKTOP && window.showDeskbar) {
    window.showDeskbar();
    if (!sessionStorage.getItem("pcr_deskhint")) { sessionStorage.setItem("pcr_deskhint", "1"); setTimeout(() => toast("Управляй мышью и клавиатурой. Полный захват клавиш (Esc, Win, Tab) — кнопка ⛶ сверху", 5000), 1300); }
  }
  openWS();
}
let attemptT = null, authed = false;
async function nextCandidate() {
  cur.ci++;
  if (cur.ci < cur.cands.length) return openWS();
  // все адреса не ответили — узнаём свежий интернет-адрес компьютера
  showConn("Ищу компьютер через интернет…");
  const url = await lookupRelay(cur.relay);
  if (!cur) return;
  if (url && !cur.cands.includes(url) && !(SECURE && url.startsWith("http:"))) {
    cur.tunnel = url; updateFav(cur.id, { tunnel: url });
    cur.cands.push(url); return openWS();
  }
  retry = Math.min(retry + 1, 5);
  showConn("Компьютер не отвечает. Пробую ещё раз…\n(он включён и PC Remote запущен?)");
  cur.ci = -1;
  retryT = setTimeout(nextCandidate, [0, 1000, 2000, 4000, 6000, 10000][retry]);
}
function openWS() {
  clearTimeout(retryT); clearTimeout(attemptT);
  if (ws) { ws.onclose = null; try { ws.close(); } catch {} }
  if (cur.ci < 0) cur.ci = 0;
  cur.base = cur.cands[cur.ci] || baseOf(cur.host);
  showConn("Подключаюсь к «" + cur.name + "»" + (/trycloudflare/.test(cur.base) ? " через интернет" : "") + "…");
  authed = false;
  ws = new WebSocket(cur.base.replace(/^http/, "ws") + "/ws");
  ws.binaryType = "arraybuffer";
  const me = ws;
  attemptT = setTimeout(() => { if (ws === me && !authed) { me.onclose = null; try { me.close(); } catch {} nextCandidate(); } }, 5000);
  ws.onopen = () => ws.send(JSON.stringify({ t: "auth", token: cur.token }));
  ws.onmessage = (e) => {
    if (typeof e.data !== "string") {
      const b0 = new Uint8Array(e.data, 0, 1)[0];
      if (b0 === 2) return playPcm(e.data);                                   // звук компьютера
      if (b0 === 1) return onFrame(new Blob([new Uint8Array(e.data, 1)], { type: "image/jpeg" }));
      return onFrame(new Blob([e.data], { type: "image/jpeg" }));             // старый формат (без метки)
    }
    const m = JSON.parse(e.data);
    switch (m.t) {
      case "auth_ok":
        retry = 0; authed = true; clearTimeout(attemptT); hideConn();
        if (cur.id) updateFav(cur.id, { host: cur.base });
        break;
      case "net":
        Object.assign(cur, { relay: m.relay, tunnel: m.tunnel || cur.tunnel, lan: m.lan });
        if (cur.id) updateFav(cur.id, { relay: m.relay, tunnel: m.tunnel || cur.tunnel, lan: m.lan });
        for (const u of candidates(cur)) if (!cur.cands.includes(u)) cur.cands.push(u);
        break;
      case "auth_fail": authFailed = true; break;
      case "info": onInfo(m); break;
      case "cursor": if (Date.now() > holdLocal) setCursor(m.x, m.y); break;
      case "apps": if (info) { info.apps = m.apps; renderApps(); } break;
      case "allapps": allApps = m.list; renderAllApps(); break;
      case "windows": renderWindows(m.list); break;
      case "volume": setVol(m.v); break;
      case "sounds": if (info) { info.sounds = m.list; renderSounds(); } break;
      case "snd_results": renderSndResults(m); break;
      case "dark": darkOn = !!m.on; renderDark(); break;
      case "clip": $("#clipText").value = m.text || ""; toast(m.text ? "⬇️ Взял текст с компьютера" : "Буфер компьютера пустой"); break;
      case "update":
        if (info) { info.update = m.info; renderUpdate(); }
        if (updChecking) { updChecking = false; toast(m.info ? "Есть обновление " + m.info.version + "!" : "У тебя последняя версия ✓"); }
        else if (m.info) toast("⬆️ Доступно обновление PC Remote " + m.info.version + " — в «⋯ Ещё»", 3500);
        break;
      case "toast": toast(m.text); break;
    }
  };
  ws.onclose = () => {
    if (!cur || ws !== me) return;
    clearTimeout(attemptT);
    if (authFailed) return onAuthFail();
    if (!authed) return nextCandidate();
    retry = Math.min(retry + 1, 5);
    showConn("Нет связи с компьютером. Переподключаюсь…");
    retryT = setTimeout(() => { cur.ci = 0; cur.cands = candidates(cur); openWS(); }, [0, 800, 1500, 3000, 5000, 8000][retry]);
  };
}
function onAuthFail() {
  const host = cur.base;
  setFavs(getFavs().filter((f) => f.token !== cur.token));
  sessionStorage.removeItem("pcr_once");
  disconnect();
  openPair(null, "Доступ истёк или был отключён на компьютере. Введи новый код.");
}
function disconnect() {
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  if (settings.view === "game") send({ t: "release_all" });
  cur = null;
  clearTimeout(retryT); clearTimeout(attemptT);
  if (ws) { ws.onclose = null; try { ws.close(); } catch {} ws = null; }
  closeSheets(); hideKeyboard();
  showScreen("home"); renderFavs();
}
function showConn(text) { $("#connText").textContent = tr(text); $("#connOverlay").classList.remove("hidden"); }
function hideConn() { $("#connOverlay").classList.add("hidden"); }
$("#connBack").onclick = disconnect;
$("#btnBack").onclick = disconnect;

let adminWarned = false;
function onInfo(m) {
  info = m;
  $("#moreDl").href = HOSTED ? SETUP_URL : cur.base + "/download";
  $("#tName").textContent = m.pc_name;
  $("#btnMonitor").classList.toggle("hidden", m.monitors.length < 2);
  $("#btnMonitor").textContent = "①②③④"[monitorIdx] || monitorIdx + 1;
  $("[data-sheet=wins]").classList.toggle("hidden", !m.has_windows);
  renderApps(); renderSounds(); setVol(m.volume); applyView(); renderUpdate();
  darkOn = !!m.dark; renderDark();
  if (audioOn) send({ t: "audio", on: true, mute_pc: $("#muteSpk").classList.contains("on") });  // после переподключения
  if (m.update) setTimeout(() => toast("⬆️ Доступно обновление PC Remote " + m.update.version + " — в «⋯ Ещё»", 3500), 1200);
  if (m.os === "win" && !m.admin && !adminWarned) {
    adminWarned = true;
    toast("⚠️ PC Remote на компьютере работает без прав администратора — диспетчер задач и игры могут не слушаться. Запусти START.bat ещё раз.", 6000);
  }
}
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && cur && (!ws || ws.readyState > 1)) { retry = 0; cur.ci = 0; openWS(); }
  if (document.visibilityState === "hidden" && settings.view === "game") gameReleaseAll();
});
setInterval(() => {
  if (!cur) return;
  const st = $("#tStatus");
  if (!ws || ws.readyState !== 1) st.textContent = tr("нет связи");
  else if (settings.view === "remote") st.textContent = "● пульт";
  else st.textContent = tr(`● ${/trycloudflare/.test(cur.base) ? "🌍 " : ""}${frames} к/с · ${(bytes * 8 / 1e6).toFixed(1)} Мбит/с`);
  frames = 0; bytes = 0;
}, 1000);

/* ═════════════ режимы ═════════════ */
function applyView() {
  if (settings.view === "remote") { settings.view = "screen"; saveSettings(); }  // режим «Пульт» убран
  if (DESKTOP && settings.view === "game") { settings.view = "screen"; saveSettings(); }  // на компьютере игровой режим не нужен — есть настоящая клавиатура
  const v = settings.view;
  $("#viewport").classList.toggle("hidden", v === "remote");
  $("#remote").classList.toggle("hidden", v !== "remote");
  $("#game").classList.toggle("hidden", v !== "game");
  $("#control").classList.toggle("gaming", v === "game");
  $("#btnInput").classList.toggle("hidden", v !== "screen");
  $$("#viewMode button").forEach((b) => b.classList.toggle("on", b.dataset.v === v));
  $("#btnInput").innerHTML = icon("mouse", "bi") + ({ trackpad: "Трекпад", touch: "Точный", joy: "Джойстик" }[settings.input] || "Трекпад");
  $("#mjoy").classList.toggle("hidden", !(v === "screen" && settings.input === "joy"));
  $("#control").classList.toggle("noui", !!settings.noui && v !== "game");
  $$("#quality button").forEach((b) => b.classList.toggle("on", b.dataset.v === settings.quality));
  $("#sens").value = settings.sens; $("#gsens").value = settings.gsens; $("#csize").value = settings.csize;
  document.documentElement.style.setProperty("--csize", settings.csize + "px");
  checkRotate();
  updateStream();
  setTimeout(layout, 30);
}
function updateStream() {
  let key = settings.quality;
  if (DESKTOP) key = settings.view === "game" ? "fast" : "sharp";   // на компьютере по сети — максимально чёткая картинка
  else if (settings.view === "game" && (key === "normal" || key === "video")) key = "fast";
  const q = QUALITY[key] || QUALITY.normal;
  send({ t: "stream", on: settings.view !== "remote" && !!cur, v2: true, ...q });
}
function setView(v) {
  if (settings.view === "game" && v !== "game") gameReleaseAll();
  settings.view = v; saveSettings(); applyView();
}
$("#viewMode").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) setView(b.dataset.v); });
$("#btnInput").onclick = () => {
  const order = ["trackpad", "touch", "joy"];
  settings.input = order[(order.indexOf(settings.input) + 1) % order.length];
  saveSettings(); applyView();
  toast({
    trackpad: "🖱️ Трекпад: веди пальцем — мышь едет, тап — клик, удержать — тащить",
    touch: "🎯 Точный: курсор едет за пальцем как по картинке, медленно — точнее. Лупа показывает цель. Тап — клик туда, где курсор",
    joy: "🕹 Джойстик: веди джойстик — курсор плывёт. Справа ЛКМ, ПКМ и прокрутка",
  }[settings.input], 4200);
};
/* скрыть панели */
function setNoUi(on) { settings.noui = on; saveSettings(); applyView(); if (on) toast("Панели скрыты — кнопка ☰ в углу вернёт их", 2200); }
$("#btnHideUi").onclick = () => setNoUi(true);
$("#showUi").onclick = () => setNoUi(false);
$("#btnMonitor").onclick = () => {
  if (!info) return;
  monitorIdx = (monitorIdx + 1) % info.monitors.length;
  send({ t: "monitor", i: monitorIdx });
  $("#btnMonitor").textContent = "①②③④"[monitorIdx] || monitorIdx + 1;
  zoom = 1; panX = panY = 0;
  toast("Монитор " + (monitorIdx + 1));
};
$("#quality").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { settings.quality = b.dataset.v; saveSettings(); applyView(); } });
for (const id of ["sens", "gsens", "csize"]) {
  $("#" + id).addEventListener("input", (e) => { settings[id] = +e.target.value; saveSettings(); if (id === "csize") applyView(); });
}

/* ═════════════ картинка ═════════════ */
const canvas = $("#canvas"), ctx = canvas.getContext("2d", { alpha: false }), cursorEl = $("#cursor");
let pending = null, decoding = false, zoom = 1, panX = 0, panY = 0, curX = 0.5, curY = 0.5;
let geo = { ox: 0, oy: 0, s: 1, w: 1, h: 1 };

function onFrame(blob) {
  frames++; bytes += blob.size;
  if (pending) send({ t: "ack" });  // прошлый кадр не успели показать — пропускаем его
  pending = blob;
  if (!decoding) drawLoop();
}
async function decode(blob) {
  if (window.createImageBitmap) { try { return await createImageBitmap(blob); } catch {} }
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(blob), img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); res(img); };
    img.onerror = (e) => { URL.revokeObjectURL(url); rej(e); };
    img.src = url;
  });
}
async function drawLoop() {
  decoding = true;
  while (pending) {
    const b = pending; pending = null;
    try {
      const img = await decode(b);
      if (canvas.width !== img.width || canvas.height !== img.height) { canvas.width = img.width; canvas.height = img.height; layout(); }
      ctx.drawImage(img, 0, 0);
      if (img.close) img.close();
      send({ t: "ack" });
      if (loupeOn) drawLoupe();
    } catch {}
  }
  decoding = false;
}
function layout() {
  const vp = $("#viewport");
  const vw = vp.clientWidth, vh = vp.clientHeight;
  const iw = canvas.width || 16, ih = canvas.height || 9;
  const gaming = settings.view === "game";
  const dock = $("#dock").getBoundingClientRect();
  const side = !gaming && dock.height > dock.width;  // док справа (телефон лежит горизонтально)
  const top = gaming ? 0 : $("#topbar").offsetHeight * (side ? 0.9 : 0.6);
  const bot = gaming || side ? 0 : dock.height;
  const right = side ? dock.width : 0;
  const availW = Math.max(50, vw - right), availH = Math.max(50, vh - top - bot);
  const fit = Math.min(availW / iw, availH / ih);
  const s = fit * zoom, w = iw * s, h = ih * s;
  const maxX = Math.max(0, (w - availW) / 2), maxY = Math.max(0, (h - availH) / 2);
  panX = Math.max(-maxX, Math.min(maxX, panX));
  panY = Math.max(-maxY, Math.min(maxY, panY));
  const ox = (availW - w) / 2 + panX, oy = top + (availH - h) / 2 + panY;
  geo = { ox, oy, s, w, h };
  canvas.style.transform = `translate(${ox}px, ${oy}px) scale(${s})`;
  placeCursor();
}
let holdLocal = 0;  // пока палец на экране — курсор не «прыгает назад» от запоздалых данных компьютера
function setCursor(x, y) { curX = x; curY = y; placeCursor(); drawLoupe(); }
/* лупа: показывает, что под курсором, пока целишься пальцем */
const loupe = document.createElement("canvas");
loupe.id = "loupe";
$("#viewport").appendChild(loupe);
const lctx = loupe.getContext("2d");
let loupeOn = false;
function showLoupe(on) { loupeOn = on; loupe.style.display = on ? "block" : "none"; if (on) drawLoupe(); }
function drawLoupe() {
  if (!loupeOn || !canvas.width) return;
  const L = 150, Z = 2.4, dpr = window.devicePixelRatio || 1;
  if (loupe.width !== L * dpr) { loupe.width = loupe.height = L * dpr; }
  const sw = L / (geo.s * Z);
  const cx = curX * canvas.width, cy = curY * canvas.height;
  lctx.fillStyle = "#000"; lctx.fillRect(0, 0, loupe.width, loupe.height);
  lctx.drawImage(canvas, cx - sw / 2, cy - sw / 2, sw, sw, 0, 0, loupe.width, loupe.height);
  const c = loupe.width / 2;
  lctx.strokeStyle = "#ff3b5c"; lctx.lineWidth = 2 * dpr;
  lctx.beginPath(); lctx.moveTo(c - 14 * dpr, c); lctx.lineTo(c + 14 * dpr, c); lctx.moveTo(c, c - 14 * dpr); lctx.lineTo(c, c + 14 * dpr); lctx.stroke();
  const x = geo.ox + curX * geo.w, y = geo.oy + curY * geo.h;
  let top = y - L - 70;
  if (top < 50) top = y + 60;
  loupe.style.left = Math.max(6, Math.min(innerWidth - L - 6, x - L / 2)) + "px";
  loupe.style.top = top + "px";
}
function placeCursor() {
  const x = geo.ox + curX * geo.w, y = geo.oy + curY * geo.h;
  const c = settings.csize;
  cursorEl.style.transform = `translate(${x - c * 0.16}px, ${y - c * 0.1}px)`;
  cursorEl.style.display = settings.view === "game" || curX < 0 || curX > 1 || curY < 0 || curY > 1 ? "none" : "";
}
function ripple(right) {
  if (settings.view !== "screen") return;
  const r = document.createElement("div");
  r.className = "ripple" + (right ? " r" : "");
  r.style.left = geo.ox + curX * geo.w + "px";
  r.style.top = geo.oy + curY * geo.h + "px";
  $("#viewport").appendChild(r);
  setTimeout(() => r.remove(), 500);
}
window.addEventListener("resize", () => { setTimeout(layout, 60); checkRotate(); });
window.addEventListener("orientationchange", () => setTimeout(() => { layout(); checkRotate(); }, 300));

/* ═════════════ мышь ═════════════ */
let relX = 0, relY = 0, relQ = false;
function addRel(dx, dy, game) {
  let k;
  if (game) k = settings.gsens;
  else { const v = Math.hypot(dx, dy); k = settings.sens * (1 + Math.min(v, 40) / 10); }
  relX += dx * k; relY += dy * k;
  if (!relQ) {
    relQ = true;
    requestAnimationFrame(() => {
      relQ = false;
      const ix = Math.trunc(relX), iy = Math.trunc(relY);
      if (ix || iy) {
        holdLocal = Math.max(holdLocal, Date.now() + 700);
        send({ t: "rel", dx: ix, dy: iy });
        relX -= ix; relY -= iy;
        if (info && !game) {  // курсор сразу двигается на телефоне, не дожидаясь компьютера
          const m = info.monitors[monitorIdx] || info.monitors[0];
          setCursor(Math.min(1, Math.max(0, curX + ix / m.w)), Math.min(1, Math.max(0, curY + iy / m.h)));
        }
      }
    });
  }
}
let absP = null, absQ = false;
function moveAbs(n) {
  holdLocal = Math.max(holdLocal, Date.now() + 700);
  absP = n; setCursor(n.x, n.y);
  if (!absQ) { absQ = true; requestAnimationFrame(() => { absQ = false; if (absP) send({ t: "move", x: absP.x, y: absP.y }); }); }
}
let scrX = 0, scrY = 0;
function addScroll(dx, dy) {
  const step = 16;
  scrX += dx; scrY += dy;
  const ny = Math.trunc(scrY / step), nx = Math.trunc(scrX / (step * 1.5));
  if (ny || nx) { send({ t: "scroll", dx: -nx, dy: ny }); scrY -= ny * step; scrX -= nx * step * 1.5; }
}
function click(b = "left") { send({ t: "click", b }); ripple(b === "right"); if (!$("#atPanel").classList.contains("hidden")) setTimeout(() => atShow(false), 150); }

const pts = (tl) => [...tl].map((t) => ({ x: t.clientX, y: t.clientY }));
const mid = (p) => ({ x: (p[0].x + p[1].x) / 2, y: (p[0].y + p[1].y) / 2 });
const dist = (p) => Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
const toNorm = (p) => ({ x: (p.x - geo.ox) / geo.w, y: (p.y - geo.oy) / geo.h });
const inside = (n) => n.x >= 0 && n.x <= 1 && n.y >= 0 && n.y <= 1;
const clampN = (n) => ({ x: Math.min(1, Math.max(0, n.x)), y: Math.min(1, Math.max(0, n.y)) });
const cursorScreen = () => ({ x: geo.ox + curX * geo.w, y: geo.oy + curY * geo.h });
const AIM_OFFSET = 70;  // курсор висит над пальцем, чтобы палец его не закрывал

function attachGestures(el, getMode, onPos) {
  let g = null;
  el.addEventListener("touchstart", (e) => {
    e.preventDefault();
    const p = pts(e.touches), mode = getMode();
    holdLocal = Date.now() + 1e9;
    if (!g) {
      const c = cursorScreen();
      g = { t0: Date.now(), maxN: p.length, moved: 0, last: p, p0: p[0], used: false, drag: false, long: null, two: null, aim: false,
        near: Math.hypot(p[0].x - c.x, p[0].y - c.y) < 75 };
      el.classList.add("active", "used");
    } else { g.maxN = Math.max(g.maxN, p.length); g.last = p; }
    onPos && onPos(p[0]);
    clearTimeout(g.long);
    if (p.length === 1 && g.maxN === 1) {
      g.long = setTimeout(() => {
        if (!g || g.moved > 10) return;
        g.drag = true; send({ t: "down", b: "left" }); cursorEl.classList.add("drag"); toast("Перетаскивание — веди палец");
      }, 480);
    }
    if (p.length === 2) g.two = { d: dist(p), m: mid(p), zoom, panX, panY, pinch: false };
  }, { passive: false });

  el.addEventListener("touchmove", (e) => {
    e.preventDefault();
    if (!g) return;
    const p = pts(e.touches), mode = getMode();
    onPos && onPos(p[0]);
    if (p.length === 1 && (g.maxN === 1 || g.drag)) {
      const dx = p[0].x - g.last[0].x, dy = p[0].y - g.last[0].y;
      g.moved += Math.abs(dx) + Math.abs(dy);
      if (g.moved > 10) clearTimeout(g.long);
      if (mode === "trackpad") addRel(dx, dy);
      else if (g.moved > 4) {
        // «Точный»: курсор едет за пальцем 1:1 по картинке (медленно — ещё точнее), достаёт до любого края; лупа показывает цель
        if (!g.aim) { g.aim = true; showLoupe(true); }
        const v = Math.hypot(dx, dy), k = v < 2.5 ? 0.45 : v < 6 ? 0.8 : 1.15;
        moveAbs(clampN({ x: curX + (dx * k) / geo.w, y: curY + (dy * k) / geo.h }));
      }
    } else if (p.length === 2 && g.last.length === 2) {
      const a = mid(g.last), b = mid(p);
      g.moved += Math.abs(b.x - a.x) + Math.abs(b.y - a.y);
      if (mode !== "trackpad" && g.two && (g.two.pinch || Math.abs(dist(p) - g.two.d) > 30)) {
        g.two.pinch = true;
        zoom = Math.max(1, Math.min(5, g.two.zoom * (dist(p) / g.two.d)));
        panX = g.two.panX + (b.x - g.two.m.x); panY = g.two.panY + (b.y - g.two.m.y);
        layout();
      } else addScroll(b.x - a.x, b.y - a.y);
    }
    g.last = p;
  }, { passive: false });

  const end = (e) => {
    e.preventDefault();
    if (!g) return;
    if (e.touches.length > 0) { g.last = pts(e.touches); return; }
    clearTimeout(g.long);
    const dur = Date.now() - g.t0, mode = getMode();
    holdLocal = Date.now() + 700;
    if (g.aim) showLoupe(false);
    if (g.drag) { send({ t: "up", b: "left" }); cursorEl.classList.remove("drag"); }
    else if (g.aim) { /* навёл — теперь просто коснись, чтобы нажать */ }
    else if (g.maxN === 1 && !g.used && dur < 320 && g.moved < 14) click("left");  // клик точно туда, где курсор
    else if (g.maxN === 2 && dur < 350 && g.moved < 24 && !(g.two && g.two.pinch)) click("right");
    else if (g.maxN === 3 && dur < 400 && g.moved < 40) click("middle");
    scrX = scrY = 0;
    el.classList.remove("active");
    g = null;
  };
  el.addEventListener("touchend", end, { passive: false });
  el.addEventListener("touchcancel", end, { passive: false });
}
attachGestures($("#viewport"), () => settings.input);
attachGestures($("#pad"), () => "trackpad", (p) => {
  const r = $("#pad").getBoundingClientRect();
  $("#padDot").style.left = p.x - r.left + "px"; $("#padDot").style.top = p.y - r.top + "px";
  $("#pad").style.setProperty("--px", p.x - r.left + "px"); $("#pad").style.setProperty("--py", p.y - r.top + "px");
});
// полоска прокрутки на пульте
(() => {
  const el = $("#padScroll"); let y = null;
  el.addEventListener("touchstart", (e) => { e.preventDefault(); e.stopPropagation(); y = e.touches[0].clientY; el.classList.add("active"); }, { passive: false });
  el.addEventListener("touchmove", (e) => { e.preventDefault(); e.stopPropagation(); const ny = e.touches[0].clientY; addScroll(0, (ny - y) * 1.4); y = ny; }, { passive: false });
  el.addEventListener("touchend", (e) => { e.preventDefault(); e.stopPropagation(); el.classList.remove("active"); scrY = 0; }, { passive: false });
})();
// кнопки ЛКМ/ПКМ на пульте (удержание = зажатая кнопка)
for (const [id, b] of [["#padL", "left"], ["#padR", "right"]]) {
  const el = $(id);
  el.addEventListener("touchstart", (e) => { e.preventDefault(); el.classList.add("down"); send({ t: "down", b }); }, { passive: false });
  const up = (e) => { e.preventDefault(); el.classList.remove("down"); send({ t: "up", b }); };
  el.addEventListener("touchend", up, { passive: false });
  el.addEventListener("touchcancel", up, { passive: false });
  el.addEventListener("mousedown", () => send({ t: "down", b }));
  el.addEventListener("mouseup", () => send({ t: "up", b }));
}
document.addEventListener("gesturestart", (e) => e.preventDefault());

/* ═════════════ мышь и клавиатура (если открыть с другого компьютера) ═════════════ */
(() => {
  const vp = $("#viewport");
  const BTN = ["left", "middle", "right"];
  let wheel = 0;
  vp.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const n = toNorm({ x: e.clientX, y: e.clientY });
    if (inside(n)) moveAbs(n);
  });
  vp.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse") return;
    const n = toNorm({ x: e.clientX, y: e.clientY });
    if (!inside(n)) return;
    e.preventDefault();
    moveAbs(n);
    const b = BTN[e.button] || "left";
    send({ t: "move", x: n.x, y: n.y });
    send({ t: "down", b });
    try { vp.setPointerCapture(e.pointerId); } catch {}
  });
  vp.addEventListener("pointerup", (e) => {
    if (e.pointerType !== "mouse") return;
    send({ t: "up", b: BTN[e.button] || "left" });
    ripple(e.button === 2);
  });
  vp.addEventListener("contextmenu", (e) => e.preventDefault());
  vp.addEventListener("wheel", (e) => {
    e.preventDefault();
    wheel += e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
    const n = Math.trunc(wheel / 60);
    if (n) { send({ t: "scroll", dx: 0, dy: -n }); wheel -= n * 60; }
  }, { passive: false });

  const KEYMAP = { Enter: "enter", Escape: "esc", Tab: "tab", Backspace: "backspace", Delete: "delete", ArrowLeft: "left",
    ArrowRight: "right", ArrowUp: "up", ArrowDown: "down", Home: "home", End: "end", PageUp: "pageup", PageDown: "pagedown", Insert: "insert" };
  for (let i = 1; i <= 12; i++) KEYMAP["F" + i] = "f" + i;
  let metaDown = false, metaCombo = false;
  document.addEventListener("keyup", (e) => {
    if (!cur || !$("#control").classList.contains("active")) return;
    if (e.key === "Meta") { if (metaDown && !metaCombo) { e.preventDefault(); send({ t: "key", k: "win" }); } metaDown = false; }
  });
  document.addEventListener("keydown", (e) => {
    if (!cur || !$("#control").classList.contains("active")) return;
    if (e.target && e.target.closest && e.target.closest("input, textarea")) return;
    if (["Shift", "Control", "Alt", "Meta", "CapsLock", "AltGraph"].includes(e.key)) {
      if (e.key === "Meta" && !e.repeat) { metaDown = true; metaCombo = false; }  // одиночное нажатие Win → Пуск (в keyup)
      e.preventDefault(); return;
    }
    if (metaDown) metaCombo = true;  // Win + клавиша = сочетание, не открываем Пуск
    if (e.key === "Escape" && e.repeat) { e.preventDefault(); return; }  // при удержании Esc (выход из захвата) не спамим на компьютер
    const mods = [];
    if (e.ctrlKey) mods.push("ctrl");
    if (e.altKey) mods.push("alt");
    if (e.shiftKey) mods.push("shift");
    if (e.metaKey) mods.push("win");
    let k = KEYMAP[e.key];
    if (!k && e.code.startsWith("Key")) k = e.code.slice(3).toLowerCase();
    if (!k && e.code.startsWith("Digit")) k = e.code.slice(5);
    if (!k && e.code === "Space") k = "space";
    if (mods.some((m) => m !== "shift")) { if (k) { e.preventDefault(); send({ t: "key", k, mods }); } return; }
    if (KEYMAP[e.key]) { e.preventDefault(); send({ t: "key", k: KEYMAP[e.key], mods }); return; }
    if (e.key.length === 1) { e.preventDefault(); send({ t: "text", s: e.key }); }
  });
})();

/* ═════════════ 🕹 мышь-джойстик ═════════════ */
(() => {
  const zone = $("#mjoyPad"), knob = $("#mjoyKnob"), R = 52;
  let id = null, cx = 0, cy = 0, vx = 0, vy = 0, acc = [0, 0], loop = false;
  function tick() {
    if (id === null && !vx && !vy) { loop = false; return; }
    const m = info ? (info.monitors[monitorIdx] || info.monitors[0]) : { w: 1920, h: 1080 };
    const speed = (m.w / 1.6) / 60;  // полный отклон — экран примерно за 1,6 сек
    acc[0] += vx * speed; acc[1] += vy * speed;
    const ix = Math.trunc(acc[0]), iy = Math.trunc(acc[1]);
    if (ix || iy) {
      acc[0] -= ix; acc[1] -= iy;
      holdLocal = Date.now() + 700;
      send({ t: "rel", dx: ix, dy: iy });
      setCursor(Math.min(1, Math.max(0, curX + ix / m.w)), Math.min(1, Math.max(0, curY + iy / m.h)));
    }
    requestAnimationFrame(tick);
  }
  zone.addEventListener("touchstart", (e) => {
    e.preventDefault(); e.stopPropagation();
    const t = e.changedTouches[0], r = zone.getBoundingClientRect();
    id = t.identifier; cx = r.left + r.width / 2; cy = r.top + r.height / 2;
    move(t);
    if (!loop) { loop = true; requestAnimationFrame(tick); }
  }, { passive: false });
  function move(t) {
    let dx = t.clientX - cx, dy = t.clientY - cy;
    const d = Math.hypot(dx, dy);
    if (d > R) { dx *= R / d; dy *= R / d; }
    knob.style.transform = `translate(${dx}px, ${dy}px)`;
    const n = Math.min(1, d / R);
    const curve = n < 0.12 ? 0 : Math.pow((n - 0.12) / 0.88, 1.8);  // у центра — медленно и точно
    vx = d ? (dx / Math.min(d, R)) * curve : 0; vy = d ? (dy / Math.min(d, R)) * curve : 0;
  }
  zone.addEventListener("touchmove", (e) => {
    e.preventDefault(); e.stopPropagation();
    for (const t of e.changedTouches) if (t.identifier === id) move(t);
  }, { passive: false });
  const end = (e) => {
    e.preventDefault(); e.stopPropagation();
    for (const t of e.changedTouches) if (t.identifier === id) { id = null; vx = vy = 0; knob.style.transform = ""; }
  };
  zone.addEventListener("touchend", end, { passive: false });
  zone.addEventListener("touchcancel", end, { passive: false });
  // кнопки: удержание = зажатая кнопка мыши, прокрутка повторяется
  $$("#mjoy [data-mb]").forEach((b) => {
    const btn = b.dataset.mb;
    b.addEventListener("touchstart", (e) => { e.preventDefault(); e.stopPropagation(); b.classList.add("down"); send({ t: "down", b: btn }); }, { passive: false });
    const up = (e) => { e.preventDefault(); e.stopPropagation(); b.classList.remove("down"); send({ t: "up", b: btn }); ripple(btn === "right"); };
    b.addEventListener("touchend", up, { passive: false });
    b.addEventListener("touchcancel", up, { passive: false });
  });
  $$("#mjoy [data-ms]").forEach((b) => {
    let rep = null;
    const dir = +b.dataset.ms;
    b.addEventListener("touchstart", (e) => {
      e.preventDefault(); e.stopPropagation(); b.classList.add("down");
      send({ t: "scroll", dx: 0, dy: dir });
      rep = setInterval(() => send({ t: "scroll", dx: 0, dy: dir }), 110);
    }, { passive: false });
    const stop = (e) => { e.preventDefault(); e.stopPropagation(); b.classList.remove("down"); clearInterval(rep); };
    b.addEventListener("touchend", stop, { passive: false });
    b.addEventListener("touchcancel", stop, { passive: false });
  });
})();

/* ═════════════ 🎮 игра ═════════════ */
const G = { joy: null, look: null, btn: new Map(), keys: new Set(), toggles: new Set() };
const JOY_R = 55;
function gkey(k, down) { send({ t: "gkey", k, down }); }
function setJoyKeys(want) {
  for (const k of G.keys) if (!want.has(k)) { gkey(k, false); G.keys.delete(k); }
  for (const k of want) if (!G.keys.has(k)) { gkey(k, true); G.keys.add(k); }
}
function gameReleaseAll() {
  setJoyKeys(new Set());
  G.btn.forEach((b) => b.classList.remove("down"));
  G.btn.clear();
  G.toggles.forEach((k) => { gkey(k, false); document.querySelector(`[data-gt="${k}"]`)?.classList.remove("on"); });
  G.toggles.clear();
  G.joy = G.look = null;
  $("#joyBase").style.display = "none";
  send({ t: "release_all" });
}
function gPress(btn, down) {
  if (btn.dataset.gk) { gkey(btn.dataset.gk, down); btn.classList.toggle("down", down); }
  else if (btn.dataset.gm) { send({ t: down ? "down" : "up", b: btn.dataset.gm }); btn.classList.toggle("down", down); }
  else if (btn.dataset.gt && down) {
    const k = btn.dataset.gt, on = !G.toggles.has(k);
    on ? G.toggles.add(k) : G.toggles.delete(k);
    gkey(k, on); btn.classList.toggle("on", on);
  } else if (btn.dataset.gx && down) {
    const x = btn.dataset.gx;
    if (x === "exit") setView("screen");
    else if (x === "kb") showKeyboard();
    else if (x === "alttab") { gameReleaseAll(); setView("screen"); send({ t: "alttab", dir: 1, sticky: true }); atShow(true); }
  }
}
(() => {
  const el = $("#game");
  el.addEventListener("touchstart", (e) => {
    e.preventDefault();
    for (const t of e.changedTouches) {
      const target = document.elementFromPoint(t.clientX, t.clientY);
      const btn = target && target.closest(".gbtn, #rotateOk");
      if (btn && btn.id === "rotateOk") { $("#rotateHint").classList.add("hidden"); rotateDismissed = true; continue; }
      if (btn) { G.btn.set(t.identifier, btn); gPress(btn, true); continue; }
      $("#gHint").classList.add("hidden");
      if (t.clientX < innerWidth * 0.45 && !G.joy) {
        G.joy = { id: t.identifier, x: t.clientX, y: t.clientY };
        const b = $("#joyBase"); b.style.display = "block"; b.style.left = t.clientX + "px"; b.style.top = t.clientY + "px";
        $("#joyKnob").style.transform = "";
      } else if (!G.look) {
        G.look = { id: t.identifier, x: t.clientX, y: t.clientY, t0: Date.now(), moved: 0 };
      }
    }
  }, { passive: false });
  el.addEventListener("touchmove", (e) => {
    e.preventDefault();
    for (const t of e.changedTouches) {
      if (G.joy && t.identifier === G.joy.id) {
        let dx = t.clientX - G.joy.x, dy = t.clientY - G.joy.y;
        const d = Math.hypot(dx, dy);
        if (d > JOY_R) { dx *= JOY_R / d; dy *= JOY_R / d; }
        $("#joyKnob").style.transform = `translate(${dx}px, ${dy}px)`;
        const want = new Set();
        if (d > 11) {
          const nx = dx / Math.min(d, JOY_R), ny = dy / Math.min(d, JOY_R);
          if (ny < -0.34) want.add("w"); if (ny > 0.34) want.add("s");
          if (nx < -0.34) want.add("a"); if (nx > 0.34) want.add("d");
        }
        setJoyKeys(want);
      } else if (G.look && t.identifier === G.look.id) {
        const dx = t.clientX - G.look.x, dy = t.clientY - G.look.y;
        G.look.moved += Math.abs(dx) + Math.abs(dy);
        G.look.x = t.clientX; G.look.y = t.clientY;
        addRel(dx, dy, true);
      }
    }
  }, { passive: false });
  const end = (e) => {
    e.preventDefault();
    for (const t of e.changedTouches) {
      const btn = G.btn.get(t.identifier);
      if (btn) { gPress(btn, false); G.btn.delete(t.identifier); continue; }
      if (G.joy && t.identifier === G.joy.id) { G.joy = null; setJoyKeys(new Set()); $("#joyBase").style.display = "none"; }
      else if (G.look && t.identifier === G.look.id) {
        if (Date.now() - G.look.t0 < 250 && G.look.moved < 12) send({ t: "click", b: "left" });
        G.look = null;
      }
    }
  };
  el.addEventListener("touchend", end, { passive: false });
  el.addEventListener("touchcancel", end, { passive: false });
})();
let rotateDismissed = false;
function checkRotate() {
  const portrait = innerHeight > innerWidth;
  $("#rotateHint").classList.toggle("hidden", !(settings.view === "game" && portrait && !rotateDismissed));
}

/* ═════════════ кнопки ═════════════ */
document.addEventListener("click", (e) => {
  const c = e.target.closest("[data-combo]");
  if (c) { send({ t: "combo", keys: c.dataset.combo.split("+") }); flash(c); return; }
  const a = e.target.closest("[data-act]");
  if (a) { send({ t: a.dataset.act }); flash(a); toast("Готово"); return; }
  const k = e.target.closest("[data-key]");
  if (k) { send({ t: "key", k: k.dataset.key, mods: [] }); flash(k); return; }
  const v = e.target.closest("[data-vol]");
  if (v) { volBtn(v.dataset.vol); flash(v); return; }
  const p = e.target.closest("[data-power]");
  if (p) {
    const act = p.dataset.power;
    const ask = { restart: "Перезагрузить компьютер?", shutdown: "Выключить компьютер? Включить его с телефона потом не получится.",
      sleep: "Отправить компьютер в сон? Разбудить его с телефона не получится.",
      lock: "Заблокировать? Пока на компьютере не введут пароль, управлять им с телефона не получится." }[act];
    if (!ask || confirm(ask)) { send({ t: "power", a: act }); toast("Готово"); }
  }
});
function flash(el) { el.animate([{ opacity: 0.5 }, { opacity: 1 }], { duration: 200 }); }
/* Alt-Tab: Alt держится, пока не выберешь окно (стрелками, ✓ или кликом мыши) */
let atT = null;
function atShow(on) {
  $("#atPanel").classList.toggle("hidden", !on);
  clearTimeout(atT);
  if (on) atT = setTimeout(() => atShow(false), 24000);
}
$("#btnAltTab").onclick = () => {
  const open = !$("#atPanel").classList.contains("hidden");
  send({ t: "alttab", dir: 1, sticky: true });
  atShow(true);
  if (!open) toast("Выбери окно: ◀ ▶ или нажми на него", 1800);
  const b = $("#btnAltTab"); b.classList.remove("pulse"); void b.offsetWidth; b.classList.add("pulse");
};
$("#atPanel").addEventListener("click", (e) => {
  const b = e.target.closest("[data-at]"); if (!b) return;
  const a = b.dataset.at;
  if (a === "prev") { send({ t: "alttab", dir: -1, sticky: true }); atShow(true); }
  else if (a === "next") { send({ t: "alttab", dir: 1, sticky: true }); atShow(true); }
  else if (a === "done") { send({ t: "alttab_done" }); atShow(false); }
  else if (a === "cancel") { send({ t: "alttab_cancel" }); atShow(false); }
  flash(b);
});

/* ═════════════ звук ═════════════ */
let volSendT = 0;
function setVol(v) {
  volState = v;
  $("#volSliderRow").classList.toggle("hidden", !v);
  if (v) {
    if (document.activeElement !== $("#volSlider")) $("#volSlider").value = v.level;
    $("#volVal").textContent = v.muted ? "без звука" : v.level + "%";
    $("#volMute").innerHTML = icon(v.muted ? "mute" : "speaker");
  } else $("#volVal").textContent = "";
}
function volBtn(a) {
  if (a === "mute") { volState ? send({ t: "volume", muted: !volState.muted }) : send({ t: "key", k: "mute", mods: [] }); return; }
  const d = parseInt(a, 10);
  if (volState) send({ t: "volume", level: Math.max(0, Math.min(100, volState.level + d)) });
  else send({ t: "key", k: d > 0 ? "vol_up" : "vol_down", mods: [] });
}
$("#volSlider").addEventListener("input", (e) => {
  $("#volVal").textContent = e.target.value + "%";
  if (Date.now() - volSendT > 70) { volSendT = Date.now(); send({ t: "volume", level: +e.target.value }); }
});
$("#volSlider").addEventListener("change", (e) => send({ t: "volume", level: +e.target.value }));
$("#volMute").onclick = () => volBtn("mute");

let sndCat = "Все";
function renderSounds() {
  if (!info) return;
  const list = info.sounds || [];
  const cats = ["Все", ...new Set(list.map((x) => x.user ? "Мои" : (x.cat || "Разное")))];
  if (!cats.includes(sndCat)) sndCat = "Все";
  $("#sndCats").innerHTML = cats.map((c) => `<button class="${c === sndCat ? "on" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
  const shown = list.filter((x) => sndCat === "Все" || (x.user ? "Мои" : (x.cat || "Разное")) === sndCat);
  $("#sndGrid").innerHTML = shown.map((x) =>
    `<button class="snd${x.user ? " user" : ""}" data-snd="${esc(x.id)}" data-user="${x.user ? 1 : ""}"><span class="e">${esc(x.emoji)}</span><span class="n">${esc(x.name)}</span></button>`).join("");
}
$("#sndCats").addEventListener("click", (e) => { const b = e.target.closest("[data-cat]"); if (b) { sndCat = b.dataset.cat; renderSounds(); } });
$("#sndTabs").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  $$("#sndTabs button").forEach((x) => x.classList.toggle("on", x === b));
  for (const [v, id] of [["my", "#sndMy"], ["find", "#sndFind"], ["say", "#sndSay"], ["photo", "#sndPhoto"]]) $(id).classList.toggle("hidden", b.dataset.v !== v);
});
(() => {
  const grid = $("#sndGrid"); let lp = null, fired = false;
  grid.addEventListener("touchstart", (e) => {
    const b = e.target.closest(".snd"); if (!b) return;
    fired = false;
    if (b.dataset.user) lp = setTimeout(() => {
      fired = true;
      if (confirm("Удалить звук «" + b.querySelector(".n").textContent + "»?")) send({ t: "sound_del", id: b.dataset.snd });
    }, 650);
  }, { passive: true });
  grid.addEventListener("touchend", () => clearTimeout(lp));
  grid.addEventListener("touchmove", () => clearTimeout(lp), { passive: true });
  grid.addEventListener("click", (e) => {
    const b = e.target.closest(".snd"); if (!b || fired) return;
    send({ t: "sound", id: b.dataset.snd });
    b.classList.add("hit"); setTimeout(() => b.classList.remove("hit"), 160);
  });
})();
/* 🖼 фото на экран компьютера */
let photoBlob = null;
for (const id of ["#photoMode", "#photoSec"]) $(id).addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  $$(id + " button").forEach((x) => x.classList.toggle("on", x === b));
});
$("#photoFile").addEventListener("change", async (e) => {
  const f = e.target.files[0]; e.target.value = "";
  if (!f) return;
  try {
    // уменьшаем на телефоне (и превращаем HEIC с iPhone в JPEG), чтобы отправлялось быстро
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = URL.createObjectURL(f); });
    const k = Math.min(1, 2560 / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    photoBlob = await new Promise((res) => c.toBlob(res, "image/jpeg", 0.88));
    $("#photoPrev").src = c.toDataURL("image/jpeg", 0.6);
    $("#photoPrev").classList.remove("hidden"); $("#photoHint").classList.add("hidden");
  } catch { toast("Не получилось открыть фото"); }
});
$("#photoShow").onclick = async () => {
  if (!photoBlob) return toast("Сначала выбери фото");
  const mode = $("#photoMode .on").dataset.v, sec = $("#photoSec .on").dataset.v;
  toast("Отправляю фото…", 8000);
  try {
    const r = await fetch(`${cur.base}/api/show_image?t=${encodeURIComponent(cur.token)}&mode=${mode}&sec=${sec}`, { method: "POST", body: photoBlob });
    toast(r.ok ? "🖼 Фото на экране компьютера!" : "Не получилось показать фото");
  } catch { toast("Не получилось отправить фото"); }
};
$("#photoHide").onclick = () => { send({ t: "hide_image" }); toast("Убрано"); };

/* поиск звуков в интернете */
let preview = null;
function sndSearch(q) {
  if (!q.trim()) return;
  $("#sndQ").value = q;
  $("#sndResults").innerHTML = `<p class="muted">Ищу «${esc(q)}»…</p>`;
  send({ t: "snd_search", q });
}
function renderSndResults(m) {
  if (!m.list.length) { $("#sndResults").innerHTML = `<p class="muted">Ничего не нашлось. Попробуй по-английски: pig, laugh, horn…</p>`; return; }
  $("#sndResults").innerHTML = m.list.map((r, i) => `
    <div class="sres" data-i="${i}">
      <div class="st"><b>${esc(r.title)}</b><small>${r.dur ? (r.dur / 1000).toFixed(1) + " с · " : ""}${esc(r.license)}${r.by ? " · " + esc(r.by) : ""}</small></div>
      <button data-sa="phone" title="Послушать на телефоне">🎧</button>
      <button data-sa="pc" class="pc" title="Включить на компьютере">🔊</button>
      <button data-sa="save" class="save" title="Сохранить">＋</button>
    </div>`).join("");
  $("#sndResults").dataset.json = JSON.stringify(m.list);
}
$("#sndResults").addEventListener("click", (e) => {
  const b = e.target.closest("[data-sa]"); if (!b) return;
  const list = JSON.parse($("#sndResults").dataset.json || "[]");
  const r = list[+b.closest(".sres").dataset.i]; if (!r) return;
  if (b.dataset.sa === "phone") { if (preview) preview.pause(); preview = new Audio(r.url); preview.play().catch(() => toast("Не получилось проиграть")); }
  else if (b.dataset.sa === "pc") { send({ t: "snd_play_url", url: r.url }); toast("🔊 Играет на компьютере"); }
  else if (b.dataset.sa === "save") {
    const n = prompt("Как назвать звук?", r.title.slice(0, 30));
    if (n !== null) send({ t: "snd_save", url: r.url, name: n.trim() || r.title.slice(0, 30) });
  }
  flash(b);
});
$("#sndGo").onclick = () => sndSearch($("#sndQ").value);
$("#sndQ").addEventListener("keydown", (e) => { if (e.key === "Enter") sndSearch($("#sndQ").value); });
$("#sndQuick").addEventListener("click", (e) => { const b = e.target.closest("[data-q]"); if (b) sndSearch(b.dataset.q); });
$("#sayQuick").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { send({ t: "say", text: b.textContent }); toast("🗣 Говорю…"); } });
$("#sndStop").onclick = () => send({ t: "sound_stop" });
$("#sndFile").addEventListener("change", async (e) => {
  const f = e.target.files[0]; e.target.value = "";
  if (!f || !cur) return;
  toast("Загружаю «" + f.name + "»…", 10000);
  try {
    const r = await fetch(`${cur.base}/api/sound?t=${encodeURIComponent(cur.token)}&name=${encodeURIComponent(f.name)}`, { method: "POST", body: f });
    const j = await r.json();
    toast(r.ok ? "Звук «" + j.name + "» добавлен 🎵" : j.error || "Не получилось");
  } catch { toast("Не получилось загрузить"); }
});
$("#sayGo").onclick = () => {
  const text = $("#sayText").value.trim();
  if (!text) return;
  send({ t: "say", text }); toast("🗣 Говорю…");
};
$("#sayText").addEventListener("keydown", (e) => { if (e.key === "Enter") $("#sayGo").click(); });

/* ═════════════ звук компьютера на телефоне ═════════════ */
/* играем через <audio> + MediaStream — так iOS НЕ глушит звук переключателем «без звука» (как у видео) */
let actx = null, aNext = 0, audioOn = false, aSink = null, aEl = null, aGain = null;
function initAudio() {
  if (actx) return;
  actx = new (window.AudioContext || window.webkitAudioContext)();
  aGain = actx.createGain(); aGain.gain.value = 1;
  try {
    aSink = actx.createMediaStreamDestination();
    aGain.connect(aSink);
    aEl = document.createElement("audio");
    aEl.playsInline = true; aEl.autoplay = true; aEl.setAttribute("playsinline", "");
    aEl.srcObject = aSink.stream;
    document.body.appendChild(aEl);
  } catch (e) { aSink = null; aGain.connect(actx.destination); }  // запасной путь, если MediaStream недоступен
}
function playPcm(buf) {
  if (!actx || !audioOn) return;
  const dv = new DataView(buf), rate = dv.getUint32(1, true), ch = dv.getUint8(5) || 2;
  const pcm = new Int16Array(buf, 6, (buf.byteLength - 6) >> 1);
  const n = Math.floor(pcm.length / ch);
  if (!n) return;
  const ab = actx.createBuffer(ch, n, rate);
  for (let c = 0; c < ch; c++) { const d = ab.getChannelData(c); for (let i = 0; i < n; i++) d[i] = pcm[i * ch + c] / 32768; }
  const src = actx.createBufferSource();
  src.buffer = ab; src.connect(aGain);
  const now = actx.currentTime;
  // запас ~0.18 с сглаживает рывки через интернет; сбрасываем, только если совсем отстали/убежали
  if (aNext < now + 0.02 || aNext > now + 0.9) aNext = now + (/trycloudflare/.test(cur && cur.base || "") ? 0.22 : 0.12);
  src.start(aNext); aNext += ab.duration;
}
async function setAudio(on) {
  audioOn = on;
  if (on) {
    initAudio();
    try { await actx.resume(); } catch {}
    if (aEl) aEl.play().catch(() => {});
    // «разблокировка» коротким тихим звуком — iOS любит это при первом включении
    try { const s = actx.createBufferSource(); s.buffer = actx.createBuffer(1, 1, 22050); s.connect(aGain); s.start(); } catch {}
    aNext = 0;
  }
  send({ t: "audio", on, mute_pc: on && $("#muteSpk").classList.contains("on") });
  renderAudio();
  if (on) setTimeout(() => { if (audioOn && actx && actx.state !== "running") toast("Нажми «Звук» ещё раз — iPhone заблокировал воспроизведение", 4000); }, 900);
}
function renderAudio() {
  $("#audioBtn").classList.toggle("on", audioOn);
  $("#audioBtn2").classList.toggle("on", audioOn);
  $("#audioBtn2").innerHTML = icon("phone", "bi") + (audioOn ? "Звук: ВКЛ" : "Звук на телефон");
  $("#audioBtn").innerHTML = icon("phone", "bi") + (audioOn ? "Звук на телефоне: <b>ВКЛ</b>" : "Звук компьютера на телефон");
}
$("#audioBtn").onclick = () => setAudio(!audioOn);
$("#audioBtn2").onclick = () => setAudio(!audioOn);
$("#muteSpk").onclick = () => {
  $("#muteSpk").classList.toggle("on");
  if (audioOn) send({ t: "audio", on: true, mute_pc: $("#muteSpk").classList.contains("on") });
};
/* тёмный экран */
let darkOn = false;
function renderDark() { $$("[data-dark]").forEach((b) => { b.classList.toggle("on", darkOn); b.innerHTML = icon("moon", "bi") + (darkOn ? "Тёмный экран: ВКЛ" : "Тёмный экран"); }); }
document.addEventListener("click", (e) => {
  if (!e.target.closest("[data-dark]")) return;
  darkOn = !darkOn; send({ t: "blackout", on: darkOn }); renderDark();
  toast(darkOn ? "🌑 Монитор чёрный, а картинка на телефоне идёт. На компьютере убрать — Ctrl+Alt+B" : "Экран компьютера снова виден", 3500);
});

/* ═════════════ версия и обновления ═════════════ */
function renderUpdate() {
  if (!info) return;
  const u = info.update;
  const stale = info.version && info.version !== APP_VERSION && cur && location.origin === cur.base;
  let h = `<div class="ver-line">PC Remote <b>${esc(info.version || "?")}</b> на компьютере · приложение ${APP_VERSION}</div>`;
  if (u) h += `<div class="upd"><div><b>Доступна версия ${esc(u.version)}</b><small>${esc((u.notes || "Новые возможности и исправления").split("\n")[0].slice(0, 90))}</small></div><button class="btn primary small" id="updGo">Обновить</button></div>`;
  if (stale) h += `<div class="upd"><div><b>Приложение обновилось</b><small>Нажми, чтобы загрузить новую версию</small></div><button class="btn primary small" id="appReload">Перезапустить</button></div>`;
  if (!u && !stale) h += `<button class="link-btn" id="updCheck">Проверить обновления</button>`;
  $("#verCard").innerHTML = tr(h);
  $("[data-sheet=more]").classList.toggle("badge-dot", !!u || !!stale);
}
let updChecking = false;
$("#verCard").addEventListener("click", (e) => {
  if (e.target.closest("#updGo")) {
    if (confirm(`Обновить PC Remote на компьютере до версии ${info.update.version}?\n\nОн скачает обновление и перезапустится — связь пропадёт примерно на минуту.`)) {
      send({ t: "update" }); closeSheets();
    }
  } else if (e.target.closest("#appReload")) location.reload();
  else if (e.target.closest("#updCheck")) { updChecking = true; send({ t: "update_check" }); toast("Проверяю обновления…"); }
});

/* ═════════════ панели ═════════════ */
function openSheet(name) {
  closeSheets(true);
  if (name === "kb") return showKeyboard();
  $("#sheetBg").classList.remove("hidden");
  $("#sheet-" + name).classList.add("open");
  if (name === "wins") send({ t: "windows" });
  if (name === "vol") send({ t: "volume_get" });
  if (name === "files") filesOpen();
}

/* ═════════════ файлы компьютера ═════════════ */
let filesCur = null;  // текущая папка (null = список дисков)
const fmtSize = (n) => n < 1024 ? n + " Б" : n < 1048576 ? (n / 1024).toFixed(0) + " КБ" : n < 1073741824 ? (n / 1048576).toFixed(1) + " МБ" : (n / 1073741824).toFixed(2) + " ГБ";
const ficon = (e) => icon(e.dir ? "folder" : /\.(jpe?g|png|gif|webp|heic|bmp|svg)$/i.test(e.name) ? "image" : /\.(mp4|mov|mkv|avi|webm)$/i.test(e.name) ? "video" : /\.(mp3|wav|m4a|aac|flac|ogg)$/i.test(e.name) ? "music" : /\.(zip|rar|7z|tar|gz)$/i.test(e.name) ? "archive" : /\.(exe|msi|bat)$/i.test(e.name) ? "gear" : /\.(docx?|txt|rtf|odt|pdf)$/i.test(e.name) ? "doc" : "file");
async function filesLoad(path) {
  if (!cur) return;
  $("#filesList").innerHTML = `<div class="files-empty">Загружаю…</div>`;
  try {
    const r = await fetch(`${cur.base}/api/fs/list?t=${encodeURIComponent(cur.token)}&path=${encodeURIComponent(path || "")}`, { cache: "no-store" });
    const j = await r.json();
    if (j.error) { $("#filesList").innerHTML = `<div class="files-empty">${esc(j.error)}</div>`; return; }
    filesCur = j.roots ? null : { path: j.path, parent: j.parent };
    $("#filesPath").textContent = j.roots ? tr("Выбери диск или папку") : j.path;
    $("#filesUp").style.display = j.roots ? "none" : "";
    $("#filesUploadWrap").style.display = j.roots ? "none" : "";
    const es = j.entries || [];
    if (!es.length) { $("#filesList").innerHTML = `<div class="files-empty">Папка пустая</div>`; return; }
    $("#filesList").innerHTML = es.map((e) => `<div class="frow" data-dir="${e.dir ? 1 : 0}" data-path="${esc(e.path)}" data-name="${esc(e.name)}">
      <span class="fic">${ficon(e)}</span><span class="fn">${esc(e.name)}</span>
      ${e.dir ? '<span class="fsz">›</span>' : `<span class="fsz">${fmtSize(e.size)}</span><span class="fdl">${icon("download")}</span>`}</div>`).join("");
  } catch { $("#filesList").innerHTML = `<div class="files-empty">Нет связи с компьютером</div>`; }
}
function filesOpen() { filesLoad(filesCur ? filesCur.path : ""); }
$("#filesList").addEventListener("click", (e) => {
  const row = e.target.closest(".frow"); if (!row) return;
  if (row.dataset.dir === "1") filesLoad(row.dataset.path);
  else fileDownload(row.dataset.path, row.dataset.name);
});
$("#filesUp").onclick = () => filesLoad(filesCur && filesCur.parent ? filesCur.parent : "");
$("#filesRefresh").onclick = () => filesOpen();
function fileDownload(path, name) {
  if (!cur) return;
  const a = document.createElement("a");
  a.href = `${cur.base}/api/fs/get?t=${encodeURIComponent(cur.token)}&path=${encodeURIComponent(path)}`;
  a.download = name; a.target = "_blank"; a.rel = "noopener";
  document.body.appendChild(a); a.click(); a.remove();
  toast("⬇️ Скачиваю «" + name + "»");
}
$("#filesUpload").addEventListener("change", async (e) => {
  const list = [...e.target.files]; e.target.value = "";
  if (!list.length || !filesCur) return;
  const st = $("#filesUpStatus"); st.classList.remove("hidden");
  let done = 0;
  for (const f of list) {
    st.textContent = tr(`Отправляю «${f.name}»… (${done + 1}/${list.length})`);
    try {
      const r = await fetch(`${cur.base}/api/fs/put?t=${encodeURIComponent(cur.token)}&dir=${encodeURIComponent(filesCur.path)}&name=${encodeURIComponent(f.name)}`, { method: "POST", body: f });
      const j = await r.json();
      if (!j.ok) throw new Error(j.error || "ошибка");
      done++;
    } catch (err) { st.textContent = tr("Не удалось отправить «") + f.name + "»: " + err.message; await new Promise((r) => setTimeout(r, 1800)); }
  }
  st.textContent = tr(`✅ Отправлено на компьютер: ${done} из ${list.length}`);
  filesOpen();
  setTimeout(() => st.classList.add("hidden"), 3500);
});
function closeSheets(keepBg) {
  $$(".sheet").forEach((s) => s.classList.remove("open"));
  if (!keepBg) $("#sheetBg").classList.add("hidden");
  showAdd(false);
  $("#appGrid").classList.remove("editing");
  $("#appsEdit").textContent = tr("Изменить");
  document.activeElement && document.activeElement.blur && document.activeElement !== kbInput && document.activeElement.blur();
}
$("#sheetBg").onclick = () => closeSheets();
$$("[data-sheet]").forEach((b) => (b.onclick = () => openSheet(b.dataset.sheet)));
$$(".sheet").forEach((sh) => {
  let y0 = null;
  sh.addEventListener("touchstart", (e) => { if (sh.scrollTop <= 0 && !e.target.closest("input, textarea")) y0 = e.touches[0].clientY; }, { passive: true });
  sh.addEventListener("touchmove", (e) => { if (y0 == null) return; const dy = e.touches[0].clientY - y0; if (dy > 0) sh.style.transform = `translateY(${dy}px)`; }, { passive: true });
  sh.addEventListener("touchend", (e) => {
    if (y0 == null) return;
    const dy = e.changedTouches[0].clientY - y0;
    sh.style.transform = ""; y0 = null;
    if (dy > 90) closeSheets();
  });
});

/* окна */
function renderWindows(list) {
  $("#winList").innerHTML = list.length ? list.map((w) => `
    <div class="witem" data-wid="${w.id}">
      <div class="wt">${esc(w.title)}${w.min ? "<small>свёрнуто</small>" : ""}</div>
      <button class="x" data-wmin="${w.id}">–</button>
      <button class="x" data-wclose="${w.id}">✕</button>
    </div>`).join("") : `<p class="muted">Открытых окон нет</p>`;
}
$("#winList").addEventListener("click", (e) => {
  const c = e.target.closest("[data-wclose]");
  if (c) { send({ t: "win_close", id: +c.dataset.wclose }); c.closest(".witem").style.opacity = 0.3; setTimeout(() => send({ t: "windows" }), 700); return; }
  const m = e.target.closest("[data-wmin]");
  if (m) { send({ t: "win_min", id: +m.dataset.wmin }); setTimeout(() => send({ t: "windows" }), 400); return; }
  const w = e.target.closest("[data-wid]");
  if (w) { send({ t: "focus", id: +w.dataset.wid }); closeSheets(); }
});
$("#winsRefresh").onclick = () => send({ t: "windows" });

/* выбор браузера */
function brIcon(b) { return b.ik ? `<img src="${iconUrl(b.ik)}" alt="" onerror="this.remove()">` : "🌐"; }
function renderBrPick(el, st, onChange) {
  const list = (info && info.browsers) || [];
  if (!list.length) { el.classList.add("hidden"); return; }
  el.classList.remove("hidden");
  el.innerHTML = `<button data-br="" class="${!st.browser ? "on" : ""}">🌐 Обычный</button>`
    + list.map((b) => `<button data-br="${esc(b.id)}" class="${st.browser === b.id ? "on" : ""}">${brIcon(b)}${esc(b.name)}</button>`).join("")
    + `<button data-priv="1" class="priv ${st.private ? "on" : ""}">🕶 Инкогнито</button>`;
  el.onclick = (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.priv) st.private = !st.private; else st.browser = b.dataset.br || "";
    renderBrPick(el, st, onChange); onChange && onChange();
  };
}
const linkBr = { browser: settings.linkBrowser || "", private: !!settings.linkPrivate };
const siteBr = { browser: "", private: false };

/* программы: только свои кнопки */
let allApps = null;
const favicon = (site) => `https://www.google.com/s2/favicons?domain=${encodeURIComponent(site)}&sz=64`;
const iconHtml = (ik, emoji) => ik ? `<img src="${iconUrl(ik)}" alt="" onerror="this.replaceWith(document.createTextNode('${esc(emoji || "🚀")}'))">` : esc(emoji || "🚀");
function tileIcon(a) {
  if (a.site) return `<img class="fav" src="${favicon(a.site)}" alt="" onerror="this.replaceWith(document.createTextNode('🌐'))">`;
  return iconHtml(a.ik, a.icon);
}
function renderApps() {
  if (!info) return;
  const has = info.apps.length > 0;
  $("#appsEmpty").classList.toggle("hidden", has);
  $("#appsEdit").classList.toggle("hidden", !has);
  renderBrPick($("#linkBr"), linkBr, () => { settings.linkBrowser = linkBr.browser; settings.linkPrivate = linkBr.private; saveSettings(); });
  renderBrPick($("#siteBr"), siteBr);
  $("#appGrid").innerHTML = info.apps.map((a) => `
    <button class="app" data-app="${a.id}"><span class="del" data-del="${a.id}">✕</span>${a.private ? `<span class="badge-priv">🕶</span>` : ""}
      <span class="ic">${tileIcon(a)}</span><span class="nm">${esc(a.name)}</span></button>`).join("")
    + (has ? `<button class="app add" data-addopen="1"><span class="ic">${icon("plus")}</span><span class="nm">Добавить</span></button>` : "");
  if (allApps) renderAllApps();
}
function showAdd(on, tab) {
  $("#appsMain").classList.toggle("hidden", on);
  $("#addView").classList.toggle("hidden", !on);
  $("#appsEdit").classList.toggle("hidden", on || !(info && info.apps.length));
  $("#appsTitle").textContent = tr(on ? "Добавить кнопку" : "Мои кнопки");
  if (on) setAddTab(tab || "app");
}
function setAddTab(v) {
  $$("#addTabs button").forEach((b) => b.classList.toggle("on", b.dataset.v === v));
  $("#addApp").classList.toggle("hidden", v !== "app");
  $("#addSite").classList.toggle("hidden", v !== "site");
  $("#addCmd").classList.toggle("hidden", v !== "cmd");
  if (v === "app") { if (!allApps) $("#allList").innerHTML = `<p class="muted">Загружаю программы с компьютера…</p>`; send({ t: "allapps" }); }
}
$("#addTabs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) setAddTab(b.dataset.v); });
$("#addBack").onclick = () => showAdd(false);
document.addEventListener("click", (e) => { if (e.target.closest("[data-addopen]")) { $("#appGrid").classList.remove("editing"); showAdd(true); } });

// нажатие / долгое нажатие на кнопку
(() => {
  const grid = $("#appGrid"); let lp = null, fired = false, menuId = null;
  grid.addEventListener("touchstart", (e) => {
    const t = e.target.closest("[data-app]"); fired = false;
    if (!t || grid.classList.contains("editing")) return;
    lp = setTimeout(() => { fired = true; openTileMenu(t.dataset.app); }, 550);
  }, { passive: true });
  grid.addEventListener("touchmove", () => clearTimeout(lp), { passive: true });
  grid.addEventListener("touchend", () => clearTimeout(lp));
  grid.addEventListener("contextmenu", (e) => { const t = e.target.closest("[data-app]"); if (t) { e.preventDefault(); openTileMenu(t.dataset.app); } });
  grid.addEventListener("click", (e) => {
    const d = e.target.closest("[data-del]");
    if (d) { send({ t: "apps_del", id: d.dataset.del }); return; }
    const a = e.target.closest("[data-app]");
    if (a && !fired && !grid.classList.contains("editing")) {
      const app = info.apps.find((x) => x.id === a.dataset.app);
      const msg = { t: "launch", id: a.dataset.app };
      // у кнопки-сайта без своего браузера — берём выбор «Сайты открывать в» наверху
      if (app && /^url:https?:/i.test(app.target || "") && !app.browser && !app.private) { msg.browser = linkBr.browser; msg.private = linkBr.private; }
      send(msg); closeSheets();
      if (msg.private) toast("🕶 Открываю в режиме инкогнито");
    }
  });
  function openTileMenu(id) {
    const a = info.apps.find((x) => x.id === id); if (!a) return;
    menuId = id; $("#tmTitle").textContent = a.name;
    const isUrl = /^url:https?:/i.test(a.target || "") && info.browsers && info.browsers.length;
    $("#tmOpenIn").classList.toggle("hidden", !isUrl);
    if (isUrl) $("#tmBrowsers").innerHTML = info.browsers.map((b) =>
      `<button data-ob="${esc(b.id)}">${brIcon(b)}${esc(b.name)}</button><button class="priv" data-ob="${esc(b.id)}" data-op="1">🕶</button>`).join("");
    $("#tileMenu").classList.remove("hidden");
  }
  $("#tmCancel").onclick = () => $("#tileMenu").classList.add("hidden");
  $("#tmBrowsers").onclick = (e) => {
    const b = e.target.closest("[data-ob]"); if (!b) return;
    send({ t: "launch", id: menuId, browser: b.dataset.ob, private: !!b.dataset.op });
    $("#tileMenu").classList.add("hidden"); closeSheets();
    toast("Открываю" + (b.dataset.op ? " в режиме инкогнито" : ""));
  };
  $("#tmDelete").onclick = () => { send({ t: "apps_del", id: menuId }); $("#tileMenu").classList.add("hidden"); };
  $("#tmRename").onclick = () => {
    const a = info.apps.find((x) => x.id === menuId);
    const n = prompt("Новое название:", a ? a.name : "");
    if (n && n.trim()) send({ t: "apps_rename", id: menuId, name: n.trim() });
    $("#tileMenu").classList.add("hidden");
  };
})();
$("#appsEdit").onclick = () => { const on = $("#appGrid").classList.toggle("editing"); $("#appsEdit").textContent = tr(on ? "Готово" : "Изменить"); };

// программы с компьютера
$("#allSearch").addEventListener("input", renderAllApps);
function renderAllApps() {
  if (!allApps) return;
  const q = $("#allSearch").value.trim().toLowerCase();
  const list = allApps.filter((a) => !q || a.name.toLowerCase().includes(q)).slice(0, 300);
  $("#allList").innerHTML = list.length ? list.map((a) => `
    <div class="witem" data-aid="${esc(a.aid)}" data-name="${esc(a.name)}">
      <div class="wi">${iconHtml(a.ik, "🚀")}</div>
      <div class="wt">${esc(a.name)}</div>
      <span class="add-state${a.pinned ? " on" : ""}">${a.pinned ? "✓" : "＋"}</span>
    </div>`).join("") : `<p class="muted">Ничего не нашлось</p>`;
}
$("#allList").addEventListener("click", (e) => {
  const row = e.target.closest("[data-aid]"); if (!row) return;
  send({ t: "pin", aid: row.dataset.aid, name: row.dataset.name });
  const a = allApps.find((x) => x.aid === row.dataset.aid); if (a) a.pinned = !a.pinned;
  renderAllApps();
  if (a && !a.pinned) toast("Убрано");
});

// сайт
function siteHost(u) { return u.trim().replace(/^https?:\/\//i, "").replace(/\/.*$/, "").toLowerCase(); }
function niceSiteName(h) { const p = h.replace(/^www\./, "").split("."); const n = p.length > 2 && p[0].length > 3 ? p[0] : p[0]; return n.charAt(0).toUpperCase() + n.slice(1); }
function updateSitePrev() {
  const h = siteHost($("#siteUrl").value);
  $("#sitePrev").src = h ? favicon(h) : "";
  $("#siteName").textContent = $("#siteTitle").value.trim() || (h ? niceSiteName(h) : "Сайт");
}
$("#siteUrl").addEventListener("input", updateSitePrev);
$("#siteTitle").addEventListener("input", updateSitePrev);
$("#siteQuick").addEventListener("click", (e) => {
  const b = e.target.closest("[data-site]"); if (!b) return;
  $("#siteUrl").value = b.dataset.site; $("#siteTitle").value = b.textContent; updateSitePrev();
});
$("#siteSave").onclick = () => {
  let u = $("#siteUrl").value.trim(); if (!u) return toast("Напиши адрес сайта");
  if (!/^https?:\/\//i.test(u)) u = "https://" + u;
  const h = siteHost(u);
  send({ t: "apps_add", name: $("#siteTitle").value.trim() || niceSiteName(h), cmd: u, icon: "🌐", browser: siteBr.browser, private: siteBr.private });
  $("#siteUrl").value = $("#siteTitle").value = ""; updateSitePrev();
  showAdd(false);
};
$("#aSave").onclick = () => {
  const name = $("#aName").value.trim(), cmd = $("#aCmd").value.trim();
  if (!name || !cmd) return toast("Нужны название и что запускать");
  send({ t: "apps_add", name, cmd, icon: $("#aIcon").value.trim() || "🚀" });
  $("#aName").value = $("#aCmd").value = $("#aIcon").value = "";
  showAdd(false);
};
const looksLikeLink = (t) => /^(https?:\/\/|www\.)\S+$/i.test(t) || /^[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(t) || /^[a-z][a-z0-9+.-]*:\/\/\S+$/i.test(t);
function openOnPc(text) {
  text = (text || "").trim();
  if (!text) return;
  // из скопированного текста берём саму ссылку (например «Смотри: https://…»)
  const m = text.match(/(https?:\/\/|[a-z][a-z0-9+.-]*:\/\/)\S+/i);
  const cmd = m ? m[0] : text;
  send({ t: "run", cmd, browser: linkBr.browser, private: linkBr.private });
  toast("🔗 Открываю на компьютере: " + cmd.slice(0, 60));
}
$("#runGo").onclick = () => { const cmd = $("#runCmd").value.trim(); if (!cmd) return; openOnPc(cmd); $("#runCmd").value = ""; closeSheets(); };
// вставил ссылку — сразу открывается
$("#runCmd").addEventListener("paste", () => setTimeout(() => {
  const v = $("#runCmd").value.trim();
  if (/(https?:\/\/|[a-z][a-z0-9+.-]*:\/\/)\S+/i.test(v) || looksLikeLink(v)) { openOnPc(v); $("#runCmd").value = ""; closeSheets(); }
}, 50));
$("#pasteGo").onclick = async () => {
  try {
    const t = await navigator.clipboard.readText();
    if (t && t.trim()) { openOnPc(t); closeSheets(); return; }
  } catch {}
  $("#runCmd").focus();
  toast("Нажми в поле и выбери «Вставить» — ссылка сразу откроется", 3000);
};
/* буфер обмена */
$("#clipToPc").onclick = () => { const t = $("#clipText").value; if (!t) return toast("Сначала вставь или напиши текст"); send({ t: "clip_set", text: t }); toast("⬆️ Текст в буфере компьютера — там можно нажать Ctrl+V"); };
$("#clipFromPc").onclick = () => { send({ t: "clip_get" }); };
$("#clipOpen").onclick = () => { const t = $("#clipText").value.trim(); if (!t) return toast("Буфер пустой"); openOnPc(t); };
$("#clipCopy").onclick = async () => {
  const t = $("#clipText").value; if (!t) return;
  try { await navigator.clipboard.writeText(t); toast("📋 Скопировано"); return; } catch {}
  const ta = $("#clipText"); ta.focus(); ta.select(); ta.setSelectionRange(0, t.length);
  try { document.execCommand("copy"); toast("📋 Скопировано"); } catch { toast("Выдели текст и нажми «Скопировать»"); }
};
$("#runCmd").addEventListener("keydown", (e) => { if (e.key === "Enter") $("#runGo").click(); });

/* ═════════════ клавиатура ═════════════ */
const kbInput = $("#kbInput"), SENT = "  ", mods = new Set();
function showKeyboard() {
  closeSheets();
  kbInput.value = SENT;
  kbInput.focus();
  kbInput.setSelectionRange(SENT.length, SENT.length);
  $("#kbbar").classList.remove("hidden");
  placeKbbar();
}
function hideKeyboard() { kbInput.blur(); $("#kbbar").classList.add("hidden"); mods.clear(); renderMods(); }
function placeKbbar() {
  const vv = window.visualViewport; if (!vv) return;
  $("#kbbar").style.bottom = Math.max(0, window.innerHeight - vv.height - vv.offsetTop) + "px";
}
if (window.visualViewport) { visualViewport.addEventListener("resize", placeKbbar); visualViewport.addEventListener("scroll", placeKbbar); }
kbInput.addEventListener("blur", () => setTimeout(() => { if (document.activeElement !== kbInput) $("#kbbar").classList.add("hidden"); }, 200));
function renderMods() { $$("#kbbar [data-mod]").forEach((b) => b.classList.toggle("on", mods.has(b.dataset.mod))); }
function sendKey(k) { send({ t: "key", k, mods: [...mods] }); if (mods.size) { mods.clear(); renderMods(); } }
function typeText(s) { if (mods.size && s.length === 1) return sendKey(s.toLowerCase()); send({ t: "text", s }); }
function kbButton(b) {
  if (b.dataset.mod) { mods.has(b.dataset.mod) ? mods.delete(b.dataset.mod) : mods.add(b.dataset.mod); renderMods(); return; }
  if (b.dataset.k) { sendKey(b.dataset.k); flash(b); return; }
  const x = b.dataset.kx;
  if (x === "hide") hideKeyboard();
  else if (x === "fn") { $("#kbNav").classList.toggle("hidden"); $("#kbFn").classList.toggle("hidden"); }
  else if (x === "full") showFullKb();
  else if (x === "text") { hideKeyboard(); openSheet("text"); setTimeout(() => $("#txtArea").focus(), 350); }
}
/* ───── полная экранная клавиатура ───── */
const FK = {
  abc: [
    ["1","2","3","4","5","6","7","8","9","0"],
    ["q","w","e","r","t","y","u","i","o","p"],
    ["a","s","d","f","g","h","j","k","l"],
    [{m:"shift"},"z","x","c","v","b","n","m",{k:"backspace",l:"⌫",w:1.5}],
  ],
  sym: [
    ["!","@","#","$","%","^","&","*","(",")"],
    ["-","_","=","+","[","]","{","}",";",":"],
    ["/","\\","|","'","\"","`","~","?"],
    [{m:"shift"},"<",">",",",".","№","€",{k:"backspace",l:"⌫",w:1.5}],
  ],
};
let fkLayer = "abc", fkCaps = false, fkOpen = false;
function fkRender() {
  const rows = FK[fkLayer];
  let h = rows.map((row) => `<div class="fk-row">` + row.map((key) => {
    if (typeof key === "string") {
      const show = fkLayer === "abc" && /[a-z]/.test(key) ? (fkCaps ? key.toUpperCase() : key) : key;
      return `<button class="fk-key" data-fkc="${esc(key)}">${esc(show)}</button>`;
    }
    if (key.m) return `<button class="fk-key fk-mod" data-mod="${key.m}">⇧</button>`;
    return `<button class="fk-key fk-sp" data-k="${key.k}" style="flex:${key.w||1}">${esc(key.l)}</button>`;
  }).join("") + `</div>`).join("");
  // нижний ряд: модификаторы, пробел, навигация, enter
  h += `<div class="fk-row">
    <button class="fk-key fk-mod" data-mod="ctrl">Ctrl</button>
    <button class="fk-key fk-mod" data-mod="alt">Alt</button>
    <button class="fk-key fk-mod" data-mod="win">Win</button>
    <button class="fk-key fk-layer" data-fkx="layer">${fkLayer === "abc" ? "?#@" : "АБВ"}</button>
    <button class="fk-key fk-space" data-k="space" style="flex:4">пробел</button>
    <button class="fk-key fk-sp" data-k="enter" style="flex:1.6">⏎</button>
  </div>
  <div class="fk-row fk-nav">
    <button class="fk-key fk-sp" data-k="esc">Esc</button>
    <button class="fk-key fk-sp" data-k="tab">Tab</button>
    <button class="fk-key fk-sp" data-k="left">←</button>
    <button class="fk-key fk-sp" data-k="up">↑</button>
    <button class="fk-key fk-sp" data-k="down">↓</button>
    <button class="fk-key fk-sp" data-k="right">→</button>
    <button class="fk-key fk-sp" data-k="delete">Del</button>
  </div>`;
  $("#fkRows").innerHTML = h;
  $$("#fkRows [data-mod]").forEach((b) => b.classList.toggle("on", mods.has(b.dataset.mod) || (b.dataset.mod === "shift" && fkCaps)));
}
function showFullKb() {
  closeSheets(); hideKeyboard(); $("#kbbar").classList.add("hidden");
  fkOpen = true; $("#fullkb").classList.remove("hidden"); fkRender();
}
function hideFullKb() { fkOpen = false; $("#fullkb").classList.add("hidden"); mods.clear(); fkCaps = false; }
function fkKey(b) {
  if (b.dataset.mod) {
    const m = b.dataset.mod;
    if (m === "shift") fkCaps = !fkCaps;
    else { mods.has(m) ? mods.delete(m) : mods.add(m); }
    fkRender(); return;
  }
  if (b.dataset.fkx === "hide") return hideFullKb();
  if (b.dataset.fkx === "layer") { fkLayer = fkLayer === "abc" ? "sym" : "abc"; fkRender(); return; }
  if (b.dataset.k) { sendKey(b.dataset.k); flash(b); return; }
  const c = b.dataset.fkc;
  if (c == null) return;
  flash(b);
  if (mods.size) { sendKey(c.toLowerCase()); }          // Ctrl/Alt/Win + клавиша = комбинация
  else { const ch = fkCaps ? c.toUpperCase() : c; typeText(ch); if (fkCaps && /[a-zа-я]/i.test(c)) { fkCaps = false; fkRender(); } }
}
$("#fkRows").addEventListener("touchend", (e) => { const b = e.target.closest(".fk-key"); if (!b) return; e.preventDefault(); fkKey(b); }, { passive: false });
$("#fkRows").addEventListener("click", (e) => { if ("ontouchstart" in window) return; const b = e.target.closest(".fk-key"); if (b) fkKey(b); });
$("#fullkb").addEventListener("touchstart", (e) => { if (e.target.closest(".fk-key")) e.preventDefault(); }, { passive: false });
document.addEventListener("click", (e) => { const x = e.target.closest("[data-fkx=hide]"); if (x && !("ontouchstart" in window)) hideFullKb(); });

let kbTouchMoved = false;
$("#kbbar").addEventListener("touchstart", (e) => { kbTouchMoved = false; if (!e.target.closest(".scroll")) e.preventDefault(); }, { passive: false });
$("#kbbar").addEventListener("touchmove", () => { kbTouchMoved = true; }, { passive: true });
$("#kbbar").addEventListener("touchend", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  e.preventDefault();
  if (kbTouchMoved && e.target.closest(".scroll")) return;
  kbButton(b);
  if (!kbInput.matches(":focus") && !$("#kbbar").classList.contains("hidden")) kbInput.focus();
}, { passive: false });
$("#kbbar").addEventListener("click", (e) => { if ("ontouchstart" in window) return; const b = e.target.closest("button"); if (b) kbButton(b); });

let handledByBefore = false;
kbInput.addEventListener("beforeinput", (e) => {
  handledByBefore = true;
  switch (e.inputType) {
    case "insertText": case "insertReplacementText": if (e.data) typeText(e.data); break;
    case "insertLineBreak": case "insertParagraph": sendKey("enter"); break;
    case "deleteContentBackward": sendKey("backspace"); break;
    case "deleteWordBackward": send({ t: "key", k: "backspace", mods: ["ctrl"] }); break;
    case "deleteContentForward": sendKey("delete"); break;
    default: handledByBefore = false; return;
  }
  e.preventDefault();
});
kbInput.addEventListener("input", () => {
  const v = kbInput.value;
  if (!handledByBefore && v !== SENT) {
    if (v.startsWith(SENT) && v.length > SENT.length) typeText(v.slice(SENT.length));
    else if (v.length < SENT.length) for (let i = 0; i < SENT.length - v.length; i++) sendKey("backspace");
  }
  handledByBefore = false;
  kbInput.value = SENT;
  kbInput.setSelectionRange(SENT.length, SENT.length);
});
kbInput.addEventListener("keydown", (e) => {
  const map = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down", Escape: "esc", Tab: "tab" };
  if (map[e.key]) { e.preventDefault(); sendKey(map[e.key]); }
});
/* написать текст целиком */
function sendText(enter) {
  const s = $("#txtArea").value;
  if (s) send({ t: "text", s });
  if (enter) setTimeout(() => send({ t: "key", k: "enter", mods: [] }), 60);
  $("#txtArea").value = "";
  toast(enter ? "Отправлено + Enter" : "Отправлено");
}
$("#txtSend").onclick = () => sendText(false);
$("#txtSendEnter").onclick = () => sendText(true);
$("#txtLive").onclick = () => showKeyboard();

/* ═════════════ старт ═════════════ */
renderFavs();
const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
/* открыто на компьютере (есть настоящая мышь, нет сенсора) → режим «как за компьютером» */
const DESKTOP = !/iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent) && matchMedia("(pointer: fine)").matches;
document.body.classList.toggle("desktop", DESKTOP);
if (DESKTOP) {
  const bar = $("#deskbar");
  let hideT;
  const showBar = () => { bar.classList.remove("off"); clearTimeout(hideT); hideT = setTimeout(() => bar.classList.add("off"), 4500); };
  const hideBar = () => { bar.classList.add("off"); clearTimeout(hideT); };
  window.showDeskbar = showBar;
  // панель прячется и открывается только по кнопке-«ушку» — не выскакивает у края и не мешает браузеру
  $("#dbHandle").onclick = () => bar.classList.contains("off") ? showBar() : hideBar();
  bar.addEventListener("pointermove", showBar);
  $("#dbBack").onclick = disconnect;
  $("#dbHide").onclick = hideBar;
  $("#dbFull").onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); };
  // в полноэкранном режиме перехватываем системные клавиши браузера (Esc, Tab, Ctrl+W/T, F-клавиши…) и шлём их на компьютер
  document.addEventListener("fullscreenchange", () => {
    if (document.fullscreenElement && navigator.keyboard && navigator.keyboard.lock) {
      navigator.keyboard.lock().catch(() => {});
      toast("Полный захват клавиш включён. Выйти — удерживай Esc", 3500);
    } else if (navigator.keyboard && navigator.keyboard.unlock) { try { navigator.keyboard.unlock(); } catch {} }
  });
  bar.addEventListener("click", (e) => {
    const s = e.target.closest("[data-dsheet]");
    if (s) { openSheet(s.dataset.dsheet); hideBar(); return; }
    if (e.target.closest("[data-dk=esc]")) { send({ t: "key", k: "esc" }); return; }
    if (e.target.closest("[data-dk=win]")) { send({ t: "key", k: "win" }); return; }
    if (e.target.closest("[data-dk=taskmgr]")) { send({ t: "key", k: "esc", mods: ["ctrl", "shift"] }); toast("Открываю диспетчер задач"); }
  });
}
const STANDALONE = navigator.standalone || matchMedia("(display-mode: standalone)").matches;
if (IOS && !STANDALONE && !sessionStorage.getItem("pcr_noguide")) $("#guide").classList.remove("hidden");
$("#guideSkip").onclick = () => { $("#guide").classList.add("hidden"); sessionStorage.setItem("pcr_noguide", "1"); };
$("#dlBtn").href = HOSTED ? SETUP_URL : location.protocol.startsWith("http") ? location.origin + "/download" : "#";
if (!HOSTED && IOS && /^(192\.168|10\.|172\.)/.test(location.hostname)) $("#goUniversal").classList.remove("hidden");
(function autoStart() {
  const q = new URLSearchParams(location.search);
  const known = !HOSTED && getFavs().some((f) => candidates(f).includes(location.origin));
  if (q.get("code") && !known) {
    history.replaceState(null, "", location.pathname);
    openPair();
    const c = q.get("code").replace(/\D/g, "");
    $("#pCode").value = c.slice(0, 3) + " " + c.slice(3);
    $("#guideCode").innerHTML = `<small>Твой код (действует 10 минут)</small>${c.slice(0, 3)} ${c.slice(3)}`;
    $("#guideCode").classList.remove("hidden");
    return;
  }
  const once = sessionStorage.getItem("pcr_once");
  if (once) { try { connect(JSON.parse(once)); return; } catch {} }
  if (!getFavs().length) openPair();
})();
setInterval(() => { if (!cur) getFavs().forEach(checkOnline); }, 5000);

/* ═════════════ переключатель языка RU / EN ═════════════ */
(function () {
  const seg = document.getElementById("langSeg");
  if (!seg) return;
  seg.querySelectorAll("button").forEach((b) => {
    b.classList.toggle("on", b.dataset.lang === LANG);
    b.addEventListener("click", () => setLang(b.dataset.lang));
  });
})();
