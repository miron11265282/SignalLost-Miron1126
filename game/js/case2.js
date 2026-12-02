// Дело №2 «Мёртвый эфир». Все люди, места и устройства вымышлены.
'use strict';
Object.assign(WORDS, {
  ilya: { cat: 'who', t: T('Илья', 'Ilya') },
  sonya: { cat: 'who', t: T('Соня', 'Sonya') },
  vera2: { cat: 'who', t: T('Вера', 'Vera') },
  kalinin: { cat: 'who', t: T('Калинин', 'Kalinin') },
  scarf: { cat: 'who', t: T('Шарф', 'Scarf') },
  gleb: { cat: 'who', t: T('Глеб', 'Gleb') },
  listeners: { cat: 'who', t: T('слушатели', 'the listeners') },
  studio: { cat: 'where', t: T('студия', 'the studio') },
  river: { cat: 'where', t: T('река', 'the river') },
  station: { cat: 'where', t: T('вокзал', 'the railway station') },
  backdoor: { cat: 'where', t: T('чёрный ход', 'the back door') },
  roof: { cat: 'where', t: T('крыша', 'the roof') },
  mar03: { cat: 'when', t: T('3 марта', 'March 3') },
  t0113: { cat: 'when', t: T('01:13', '01:13') },
  t0120: { cat: 'when', t: T('01:20', '01:20') },
  t0540: { cat: 'when', t: T('05:40', '05:40') },
  t0000: { cat: 'when', t: T('полночь', 'midnight') },
  fakeads: { cat: 'what', t: T('фальшивая реклама', 'fake ad slots') },
  folder: { cat: 'what', t: T('папка с оригиналами', 'the folder of originals') },
  ledger: { cat: 'what', t: T('книга заказов', 'the order book') },
  car2: { cat: 'what', t: T('машина Ильи', "Ilya's car") },
  song: { cat: 'what', t: T('последняя песня', 'the last song') },
});

const LETTER_RADIO = T(
  `Здравствуйте.

Меня зовут Соня Зорина. Мой отец, Илья Зорин, вёл ночной эфир «Голос полуночи» на радио «Сольск 102,7». В ночь на 3 марта 2008 года эфир оборвался посреди песни. Студия была пустой, окно открыто. Утром его машину нашли у реки. Все решили, что он утонул сам.

Мне тогда было десять.

Мама недавно продала гараж. Там нашлись папина флешка и его старый ноутбук. Говорят, вы умеете возвращать стёртое. Пароль от ноутбука я не знаю. Папа шутил, что пароль — это я. И год, когда я появилась.

Я не хочу больше думать, что он просто ушёл от нас.

— Соня`,
  `Hello.

My name is Sonya Zorina. My father, Ilya Zorin, hosted the late-night show "Midnight Voice" on Solsk 102.7. On the night of March 3, 2008 the broadcast cut off mid-song. The studio was empty, the window open. In the morning his car was found by the river. Everyone decided he drowned himself.

I was ten.

Mum recently sold the garage. Dad's flash drive and his old laptop turned up there. They say you can bring back what was deleted. I don't know the laptop password. Dad used to joke that the password was me. And the year I came along.

I don't want to keep thinking he simply left us.

— Sonya`);

const PHONES_RADIO = [
  {
    id: 'r_usb', model: 'usb', modelName: 'USB 2 GB', year: 2008,
    title: T('Флешка Ильи', "Ilya's flash drive"), owner: T('Илья Зорин, ведущий', 'Ilya Zorin, radio host'),
    note: T('Безымянная флешка на шнурке. Файловая таблица затёрта.', 'An unbranded drive on a lanyard. The file table is wiped.'),
    lock: { type: 'none' },
    items: [
      { id: 'r_sig', app: 'files', puzzle: 'sig', name: T('Удалённые файлы', 'Deleted files'), gain: ['ledger'],
        files: [{ name: 'FILE0001', ext: 'JPG', size: '412 KB' }, { name: 'FILE0002', ext: 'MP3', size: '6.1 MB', tail: '00 00 00 00 0F 76' }, { name: 'FILE0003', ext: 'PDF', size: '88 KB', tail: '2D 31 2E 34 0A 25' }, { name: 'FILE0004', ext: 'TXT', size: '2 KB', tail: 'D0 B0 D0 BB D0 B8' }, { name: 'FILE0005', ext: 'ZIP', size: '1.3 MB', tail: '14 00 06 00 08 00' }],
        text: T('Список выходов рекламы «Сольск-Строй», февраль 2008: 40 выходов, 400 000 оплачено. Отметки «в эфир не шло» стоят напротив каждого.', 'Solsk-Stroy ad slots, February 2008: 40 slots, 400,000 paid. Every line is marked "did not air".') },
      { id: 'r_ledger', app: 'files', puzzle: 'strips', scene: 'ledger', stamp: '01.03.2008 23:02', name: 'FILE0001.JPG', gain: ['fakeads'],
        cap: T('Снимок страницы из книги заказов станции. Напротив сорока строк рукой Ильи: «не выходило».', 'A photo of the station order book. Next to forty lines, in Ilya\'s hand: "never aired".') },
      { id: 'r_air', app: 'files', puzzle: 'audio', name: 'FILE0002.MP3', len: '2:58', band: [300, 1500], gain: ['vera2', 't0113', 'mar03'],
        lines: [T('Это «Голос полуночи», третье марта, час ночи.', 'This is Midnight Voice, March third, one a.m.'),
          T('Сегодня без музыки. Я расскажу, куда уходят деньги за рекламу, которую вы ни разу не слышали.', 'No music tonight. I\'m going to tell you where the money goes for ads you\'ve never once heard.'),
          T('Сорок выходов. Ни одного в эфире. Деньги…', 'Forty slots. Not one aired. The money…'),
          T('(стук в дверь) Вера? Ты чего так поздно… Подожди, я сейчас. Поставлю песню.', '(a knock at the door) Vera? What are you doing here so late… Hold on. I\'ll put a song on.')] },
    ],
    board: {
      parts: [T('В ночь на ', 'On the night of '), { b: 'mar03', c: 'when' }, T(' Илья хотел рассказать в эфире про ', ' Ilya meant to tell listeners about '), { b: 'fakeads', c: 'what' },
        T('. Эфир оборвался в ', '. The broadcast cut off at '), { b: 't0113', c: 'when' }, T(', когда к нему в студию пришла ', ', when '), { b: 'vera2', c: 'who' }, T('.', ' came to the studio.')],
      hint: T('Последняя запись эфира и снимок книги заказов.', 'The last broadcast recording and the order book photo.'),
    },
    after: T(`Соня пишет: «Пароль сработал? Папа говорил, что пароль — это я. Я родилась в 1998-м».

Ноутбук уже на столе.`, `Sonya writes: "Did the password work? Dad said the password was me. I was born in 1998."

The laptop is already on the desk.`),
  },
  {
    id: 'r_laptop', model: 'laptop', modelName: 'Kestrel 14', year: 2008,
    title: T('Ноутбук Ильи', "Ilya's laptop"), owner: T('Илья Зорин', 'Ilya Zorin'),
    note: T('Тяжёлый ноутбук с наклейкой радиостанции. Вход по паролю.', 'A heavy laptop with a radio station sticker. Password login.'),
    lock: { type: 'pass', code: 'sonya1998', alt: ['соня1998', 'Sonya1998', 'SONYA1998'], hint: T('Имя дочери латиницей и год её рождения: sonya1998.', 'His daughter\'s name and birth year: sonya1998.') },
    items: [
      { id: 'r_mail', app: 'mail', puzzle: 'hex', contact: T('Почта: удалённые', 'Mail: deleted'), gain: ['kalinin', 't0540', 'folder'],
        msgs: [
          { s: 1, me: 0, tm: '27.02 22:10', t: T('Калинин: Илья, зайди после эфира. Поговорим о твоих «расследованиях».', 'Kalinin: Ilya, see me after the show. Let\'s talk about your "investigations".') },
          { s: 2, me: 1, tm: '27.02 23:40', t: T('Я видел книгу заказов. Сорок выходов «Сольск-Строя», ни одного в эфире.', 'I saw the order book. Forty Solsk-Stroy slots, not one aired.') },
          { s: 3, me: 0, tm: '28.02 09:02', t: T('Калинин: Это бухгалтерия. Не твоё дело. Подумай о дочери.', 'Kalinin: That\'s accounting. Not your business. Think of your daughter.'), bad: 1 },
          { s: 4, me: 1, tm: '01.03 14:15', t: T('В прокуратуру: направляю копии. Оригиналы в папке привезу лично, поезд 3 марта в 05:40.', 'To the prosecutor: sending copies. I\'ll bring the originals in a folder myself, train on March 3 at 05:40.'), bad: 1 },
          { s: 5, me: 0, tm: '01.03 16:30', t: T('Прокуратура: Ждём. Никому не сообщайте о поездке.', 'Prosecutor\'s office: We\'ll expect you. Tell nobody about the trip.') },
          { s: 6, me: 1, tm: '02.03 23:55', t: T('Вере: Сегодня последний эфир. Спасибо за всё. Не говори никому.', 'To Vera: Tonight is my last show. Thank you for everything. Tell no one.') },
        ] },
      { id: 'r_web', app: 'web', puzzle: 'tiles', scene: 'dj', stamp: '', name: T('Кэш браузера: форум «Ночные слушатели»', 'Browser cache: "Night Listeners" forum'), gain: ['gleb', 'listeners'],
        cap: T('Фото Ильи в студии с форума. Подпись автора: «Gleb_night, слушатель №0715. Я с вами каждую ночь».', 'A photo of Ilya in the studio from the forum. Posted by "Gleb_night, listener #0715. With you every night".') },
    ],
    board: {
      parts: [T('Илья собрал доказательства против ', 'Ilya gathered evidence against '), { b: 'kalinin', c: 'who' }, T(' и собирался увезти ', ' and planned to take '), { b: 'folder', c: 'what' },
        T(' в прокуратуру поездом в ', ' to the prosecutor on the train at '), { b: 't0540', c: 'when' }, T('.', '.')],
      hint: T('Удалённые письма в почте.', 'The deleted emails.'),
    },
    after: T(`На следующий день приходит конверт без обратного адреса. Внутри — слайдер в розовом чехле и записка печатными буквами:

«Это телефон Веры Лисицы, продюсера. Она умерла в прошлом году. Спросите её, кому она звонила той ночью».`, `The next day an envelope arrives with no return address. Inside is a slider phone in a pink case and a note in block letters:

"This is Vera Lisitsa's phone, the producer. She died last year. Ask her who she called that night."`),
  },
  {
    id: 'r_vera', lt: ['00:40', T('03.03.2008', '03.03.2008')], model: 'slider', modelName: 'Vela S20', year: 2008,
    title: T('Телефон Веры', "Vera's phone"), owner: T('Вера Лисица, продюсер эфира', 'Vera Lisitsa, show producer'),
    note: T('Розовый чехол, на задней крышке наклейка «102,7».', 'Pink case, a "102.7" sticker on the back.'),
    lock: { type: 'pin', code: '1027', hint: T('Наклейка на крышке — частота станции: 102,7. Четыре цифры.', 'The sticker on the back is the station frequency, 102.7. Four digits.') },
    wallpaper: 'sea',
    items: [
      { id: 'r_calls', app: 'calls', puzzle: 'timeline', name: T('Журнал звонков 02–03.03', 'Call log 02–03.03'), gain: ['scarf'],
        calls: [
          { time: '00:40', dur: '0:00', who: T('Илья (пропущенный)', 'Ilya (missed)'), note: T('Он звонил, пока шёл эфир — между песнями.', 'He called during the show, between songs.') },
          { time: '00:52', dur: '3:12', who: T('Калинин', 'Kalinin'), note: T('Калинин: «Он правда едет? Узнай, когда».', 'Kalinin: "Is he really going? Find out when."') },
          { time: '01:25', dur: '0:48', who: T('Калинин', 'Kalinin'), note: T('Вера уже знает время поезда — сразу после визита в студию.', 'Vera already knows the train time, right after her visit to the studio.') },
          { time: '01:31', dur: '1:05', who: T('Неизвестный «Ш.»', 'Unknown "S."'), note: T('Калинин передал ей номер: «Расскажи ему всё сама».', 'Kalinin gave her the number: "Tell him everything yourself."') },
          { time: '06:10', dur: '0:20', who: T('Калинин', 'Kalinin'), note: T('Утром, когда поезд уже ушёл.', 'In the morning, after the train had left.') },
        ] },
      { id: 'r_vmsg', app: 'msg', puzzle: 'hex', contact: T('К.', 'K.'), gain: [],
        msgs: [
          { s: 1, me: 0, tm: '00:55', t: T('Узнай, когда он едет. Это важно для нас обоих.', 'Find out when he\'s leaving. It matters to both of us.') },
          { s: 2, me: 1, tm: '01:22', t: T('Поезд в 05:40. Простите меня.', 'The 05:40 train. Forgive me.'), bad: 1 },
          { s: 3, me: 0, tm: '01:23', t: T('Ты всё сделала правильно. Долг закрыт.', 'You did the right thing. Your debt is cleared.') },
          { s: 4, me: 1, tm: '06:15', t: T('Что с ним?', 'What happened to him?'), bad: 1 },
          { s: 5, me: 0, tm: '06:40', t: T('Уехал. Пустым. Забудь эту ночь.', 'He left. Empty-handed. Forget this night.') },
        ] },
    ],
    board: {
      parts: [T('Про поезд в 05:40 Калинину рассказала ', 'It was '), { b: 'vera2', c: 'who' }, T(', а Калинин передал это человеку по прозвищу ', ' who told Kalinin about the 05:40 train, and Kalinin passed it on to a man called '), { b: 'scarf', c: 'who' }, T('.', '.')],
      hint: T('Журнал звонков и удалённые SMS от «К.».', 'The call log and the deleted texts from "K.".'),
    },
    after: T(`Соня присылает фото старого скриншота форума: «Gleb_night» писал папе каждую ночь. «Его телефон у меня — он сам отдал, когда узнал, что я ищу. Странный, но, кажется, безобидный».`,
      `Sonya sends a photo of an old forum screenshot: "Gleb_night" wrote to her dad every night. "I have his phone, he handed it over himself when he heard I was looking. Odd, but harmless, I think."`),
  },
  {
    id: 'r_gleb', lt: ['05:52', T('03.03.2008', '03.03.2008')], model: 'flip', modelName: 'Corvo F1', year: 2008,
    title: T('Телефон Глеба', "Gleb's phone"), owner: T('Глеб Тихонов, слушатель', 'Gleb Tikhonov, listener'),
    note: T('Раскладушка, исцарапанная до металла. Внутри наклейка «№0715».', 'A flip phone scratched down to the metal. A "#0715" sticker inside.'),
    lock: { type: 'pin', code: '0715', hint: T('Номер слушателя с форума и наклейки: 0715.', 'His listener number from the forum and the sticker: 0715.') },
    wallpaper: 'rain',
    items: [
      { id: 'r_window', app: 'gal', puzzle: 'strips', scene: 'window', stamp: '03.03.2008 01:12', name: 'DSC00412.JPG', gain: ['studio'],
        cap: T('Окно студии с улицы. Внутри двое: Илья и женщина в светлом пальто.', 'The studio window from the street. Two people inside: Ilya and a woman in a light coat.') },
      { id: 'r_gmsg', app: 'msg', puzzle: 'hex', contact: T('Марина (форум)', 'Marina (forum)'), gain: ['backdoor', 't0120'],
        msgs: [
          { s: 1, me: 1, tm: '01:15', t: T('Эфир пропал. Я стою напротив студии.', 'The show went off air. I\'m standing across from the studio.') },
          { s: 2, me: 0, tm: '01:16', t: T('Ты опять там стоишь? Глеб, это ненормально.', 'You\'re standing there again? Gleb, that\'s not normal.') },
          { s: 3, me: 1, tm: '01:21', t: T('Он вышел через чёрный ход в 01:20. С сумкой. Живой.', 'He left through the back door at 01:20. With a bag. Alive.'), bad: 1 },
          { s: 4, me: 1, tm: '01:22', t: T('Пошёл не к машине. К реке, потом к вокзалу.', 'Not to his car. Toward the river, then the station.') },
          { s: 5, me: 0, tm: '01:30', t: T('Иди домой. Это не наше дело.', 'Go home. It\'s none of our business.'), bad: 1 },
        ] },
    ],
    board: {
      parts: [{ b: 'gleb', c: 'who' }, T(' не причастен: он видел, как Илья живым вышел через ', ' had nothing to do with it: he saw Ilya leave alive through '), { b: 'backdoor', c: 'where' }, T(' в ', ' at '), { b: 't0120', c: 'when' }, T('.', '.')],
      hint: T('Фото окна и сообщения Марине.', 'The window photo and the texts to Marina.'),
    },
    after: T(`Глеб звонит сам. «В моём старом фотоаппарате была карта памяти. Я снимал ту ночь. Всю. Боялся отдавать — вдруг подумают на меня. Забирайте».`,
      `Gleb calls himself. "There was a memory card in my old camera. I photographed that night. All of it. I was scared to hand it over in case they blamed me. Take it."`),
  },
  {
    id: 'r_sd', model: 'sd', modelName: 'SD 1 GB', year: 2008,
    title: T('Карта памяти Глеба', "Gleb's memory card"), owner: T('Фотоаппарат Глеба', "Gleb's camera"),
    note: T('Карта из мыльницы. Снимки целы, метаданные тоже.', 'A card from a point-and-shoot. The photos survive, and so does the metadata.'),
    lock: { type: 'none' },
    items: [
      { id: 'r_map', app: 'files', puzzle: 'exif', name: T('Снимки ночи 03.03 (GPS)', 'Night of 03.03 photos (GPS)'), gain: ['river', 'station', 'car2'],
        places: [{ id: 'studio', x: 300, y: 180, name: T('Радиостанция', 'Radio station') }, { id: 'river', x: 132, y: 300, name: T('Набережная', 'Embankment') },
          { id: 'station', x: 420, y: 72, name: T('Вокзал', 'Station') }, { id: 'park', x: 520, y: 200, name: T('Парк', 'Park') }, { id: 'pier', x: 250, y: 360, name: T('Старый пирс', 'Old pier') }],
        photos: [
          { id: 'p1', file: 'DSC00413.JPG', date: '03.03.2008 01:20:41', gps: '59.4213 N, 32.0151 E', at: 'studio', scene: 'backdoor', desc: T('Чёрный ход, человек с сумкой.', 'The back door, a man with a bag.') },
          { id: 'p2', file: 'DSC00415.JPG', date: '03.03.2008 01:41:05', gps: '59.4170 N, 32.0088 E', at: 'river', scene: 'rivercar', desc: T('Машина у воды. Фары выключены, дверь открыта.', 'A car by the water. Lights off, door open.') },
          { id: 'p3', file: 'DSC00419.JPG', date: '03.03.2008 05:38:12', gps: '59.4262 N, 32.0197 E', at: 'station', scene: 'platform', desc: T('Перрон. Мужчина с папкой, за ним — человек в длинном шарфе.', 'The platform. A man with a folder, behind him someone in a long scarf.') },
        ] },
      { id: 'r_last', app: 'gal', puzzle: 'tiles', scene: 'platform', stamp: '03.03.2008 05:38', name: 'DSC00419.JPG', gain: [],
        cap: T('Последний снимок: Илья у вагона, без папки. Человек в шарфе уходит с ней к выходу.', 'The last shot: Ilya by the carriage, without the folder. The man in the scarf walks off with it.') },
    ],
    board: {
      parts: [T('Илья оставил ', 'Ilya left '), { b: 'car2', c: 'what' }, T(' у места «', ' at «'), { b: 'river', c: 'where' }, T('», чтобы все решили, что он утонул, а в 05:38 был на месте «', '» so everyone would think he drowned, and at 05:38 he was at «'), { b: 'station', c: 'where' }, T('».', '».')],
      hint: T('Карта по метаданным и последний снимок.', 'The metadata map and the last photo.'),
    },
    after: T(`Ещё один конверт. Внутри — старый кнопочный телефон и визитка: «А. Калинин, генеральный директор». Без записки.`,
      `One more envelope. Inside is an old keypad phone and a business card: "A. Kalinin, CEO". No note.`),
  },
  {
    id: 'r_kalinin', lt: ['04:00', T('пн, 3 марта', 'Mon, March 3')], model: 'bar', modelName: 'Basalt 90', year: 2008,
    title: T('Телефон Калинина', "Kalinin's phone"), owner: T('Аркадий Калинин, владелец станции', 'Arkady Kalinin, station owner'),
    note: T('Кнопочный «кирпич». На визитке ручкой: «код — сумма, которую он украл». ', 'A keypad brick. On the card, in pen: "the code is the sum he stole".'),
    lock: { type: 'pin', code: '0400', hint: T('Из книги заказов: 400 000 — четыре цифры, в тысячах: 0400.', 'From the order book: 400,000. Four digits, in thousands: 0400.') },
    wallpaper: 'lcd',
    items: [
      { id: 'r_kmsg', app: 'msg', puzzle: 'hex', contact: T('Шарф', 'Scarf'), gain: [],
        msgs: [
          { s: 1, me: 1, tm: '03.03 01:35', t: T('Поезд в 05:40. Встреть его на вокзале. Без шума. Забери папку.', 'Train at 05:40. Meet him at the station. No noise. Take the folder.') },
          { s: 2, me: 0, tm: '03.03 05:45', t: T('Сделано. Папка у меня.', 'Done. I have the folder.'), bad: 1 },
          { s: 3, me: 1, tm: '03.03 05:46', t: T('А он?', 'And him?') },
          { s: 4, me: 0, tm: '03.03 05:47', t: T('Сел в поезд. Пустой. Сказал, что не вернётся.', 'Got on the train. Empty-handed. Said he won\'t come back.'), bad: 1 },
        ] },
      { id: 'r_knote', app: 'note', puzzle: 'cipher', key: 5, name: T('Напоминание', 'Reminder'), gain: ['studio'],
        text: T('Папку не жечь. Лежит в сейфе студии, за третьей стойкой. Пока она у меня, он молчит. Пока он молчит, его дочь в порядке.',
          'Don\'t burn the folder. It\'s in the studio safe, behind the third rack. As long as I have it, he keeps quiet. As long as he keeps quiet, his daughter is fine.') },
    ],
    board: {
      parts: [T('Папку на вокзале забрал ', 'The folder was taken at the station by '), { b: 'scarf', c: 'who' }, T(', а Калинин спрятал её в сейфе места «', ', and Kalinin hid it in the safe at «'), { b: 'studio', c: 'where' }, T('» — как гарантию, что Илья будет молчать ради ', '» as a guarantee that Ilya would stay quiet for the sake of '), { b: 'sonya', c: 'who' }, T('.', '.')],
      hint: T('Сообщения Шарфу и зашифрованная заметка.', 'The texts to Scarf and the encrypted note.'),
    },
  },
];

const ENDINGS_RADIO = {
  press: {
    btn: T('Отдать всё журналистам', 'Give everything to the press'),
    title: T('Эфир восстановлен', 'Back on air'),
    text: T(`Статья выходит через неделю: снимок книги заказов, письма, переписка со «Шарфом». Калинин снимает свою кандидатуру с выборов, а ещё через месяц в старой студии вскрывают сейф. Папка на месте.

В тот же вечер Соне звонят с незнакомого номера. Голос узнаётся с первого слова — тот самый, полуночный.

«Соня. Это папа. Можно я приеду?»`,
    `The article runs a week later: the order book photo, the emails, the texts with "Scarf". Kalinin withdraws from the election, and a month later the safe in the old studio is opened. The folder is there.

That same evening Sonya gets a call from an unknown number. She knows the voice from the first word: the same one, the midnight one.

"Sonya. It's Dad. Can I come?"`), shot: 'dj' },
  sonya: {
    btn: T('Отдать всё Соне — пусть решит сама', 'Give it all to Sonya and let her decide'),
    title: T('Дочь', 'The daughter'),
    text: T(`Соня долго читает. Потом говорит: «Он не бросил нас. Он нас прятал».

Она сама едет на заброшенную радиостанцию, находит третью стойку и сейф. Внутри папка и конверт, подписанный папиной рукой: «Соне. Когда вырастет».

Что в письме, она вам не рассказывает. Но через месяц присылает фото: два человека на перроне, один сильно поседел.`,
    `Sonya reads for a long time. Then she says: "He didn't abandon us. He was hiding us."

She goes to the abandoned radio station herself, finds the third rack and the safe. Inside are the folder and an envelope in her father's hand: "To Sonya. When she's grown up."

She doesn't tell you what the letter says. But a month later she sends a photo: two people on a platform, one of them gone very grey.`), shot: 'platform' },
  burn: {
    btn: T('Стереть копии — прошлое опасно', 'Wipe the copies: the past is dangerous'),
    title: T('Тишина в эфире', 'Dead air'),
    text: T(`Вы стираете флешку и возвращаете Соне ноутбук: «Ничего не нашлось».

Калинин выигрывает выборы. Сейф в старой студии так никто и не открыл.

Иногда по ночам на частоте 102,7 слышно шипение. Вы ловите себя на том, что слушаете его до утра.`,
    `You wipe the drive and hand Sonya the laptop back: "Nothing turned up."

Kalinin wins the election. Nobody ever opens the safe in the old studio.

Some nights there's static on 102.7. You catch yourself listening to it until dawn.`), shot: 'window' },
};

CASES.push({ id: 'radio', no: 2, year: 2008, title: T('Мёртвый эфир', 'Dead Air'), short: T('Ведущий исчез посреди песни', 'A host vanished mid-song'),
  from: T('Посылка №2 · от Сони Зориной', 'Parcel no. 2 · from Sonya Zorina'), letter: LETTER_RADIO, phones: PHONES_RADIO, endings: ENDINGS_RADIO,
  start: ['sonya', 'ilya', 'listeners', 'studio', 'roof', 'mar03', 't0000', 'song'], num: '0303', board: T('Дело №0303 · Илья Зорин', 'Case #0303 · Ilya Zorin'),
  final: { title: T('Илья жив', 'Ilya is alive'), text: T('Илья не утонул. Он оставил машину у реки, чтобы его перестали искать, и сел в утренний поезд без доказательств. Все эти годы он молчал, потому что папка с оригиналами лежала в сейфе Калинина, а Калинин знал, где живёт его дочь. Копия — на флешке, которая теперь у вас.', 'Ilya didn\'t drown. He left his car by the river so they\'d stop looking, and boarded the morning train without the evidence. He kept quiet for years because the folder of originals sat in Kalinin\'s safe, and Kalinin knew where his daughter lived. The copy is on the drive now in your hands.'), shot: 'platform' } });

ACH.push(
  { id: 'radio_end_press', t: T('Снова в эфире', 'Back on air'), d: T('Дело №2: концовка «Эфир восстановлен»', 'Case 2: ending "Back on air"') },
  { id: 'radio_end_sonya', t: T('Письмо дочери', "A letter to his daughter"), d: T('Дело №2: концовка «Дочь»', 'Case 2: ending "The daughter"') },
  { id: 'radio_end_burn', t: T('Помехи', 'Static'), d: T('Дело №2: концовка «Тишина в эфире»', 'Case 2: ending "Dead air"') },
  { id: 'sig', t: T('По первым байтам', 'By the first bytes'), d: T('Определить файлы по сигнатурам', 'Identify files by their signatures') },
  { id: 'timeline', t: T('Хронометраж', 'Timekeeper'), d: T('Восстановить порядок звонков', 'Rebuild the order of calls') },
  { id: 'exif', t: T('Следы на карте', 'Tracks on the map'), d: T('Расставить снимки по координатам', 'Place photos by their coordinates') },
);
