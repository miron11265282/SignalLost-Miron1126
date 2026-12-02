// Signal Lost — дело Лизы Орловой. Все люди, места и устройства вымышлены.
'use strict';
const T = (ru, en) => ({ ru, en });

// Слова для доски улик. cat: who | where | when | what
const WORDS = {
  lisa: { cat: 'who', t: T('Лиза', 'Lisa') },
  artyom: { cat: 'who', t: T('Артём', 'Artyom') },
  viktor: { cat: 'who', t: T('Виктор', 'Viktor') },
  mark: { cat: 'who', t: T('Марк', 'Mark') },
  goose: { cat: 'who', t: T('Гусь', 'Goose') },
  anna: { cat: 'who', t: T('Анна Север', 'Anna Sever') },
  lighthouse: { cat: 'where', t: T('маяк', 'the lighthouse') },
  square: { cat: 'where', t: T('площадь', 'the square') },
  oldpier: { cat: 'where', t: T('старый пирс', 'the old pier') },
  severny: { cat: 'where', t: T('Северный', 'Severny') },
  aunt: { cat: 'where', t: T('у тётки', "her aunt's") },
  cafe: { cat: 'where', t: T('кафе «Маяк»', 'the Lighthouse Café') },
  t2300: { cat: 'when', t: T('23:00', '23:00') },
  t2217: { cat: 'when', t: T('22:17', '22:17') },
  t0240: { cat: 'when', t: T('02:40', '02:40') },
  oct14: { cat: 'when', t: T('14 октября', 'October 14') },
  oct17: { cat: 'when', t: T('17 октября', 'October 17') },
  y2012: { cat: 'when', t: T('2012 год', '2012') },
  gull: { cat: 'what', t: T('катер «Чайка»', 'the boat «Gull»') },
  debt: { cat: 'what', t: T('долг', 'a debt') },
  house: { cat: 'what', t: T('дом', 'the house') },
  postcard: { cat: 'what', t: T('открытка', 'a postcard') },
  jail: { cat: 'what', t: T('приговор Гусю', "Goose's sentence") },
  car: { cat: 'what', t: T('машина', 'a car') },
};
const START_LISA = ['lisa', 'artyom', 'viktor', 'lighthouse', 'square', 'oct14', 't2300', 'car'];

const LETTER_LISA = T(
  `Здравствуйте.

Мне сказали, что вы умеете доставать из старых телефонов то, что люди стёрли.

Моя сестра Лиза пропала 14 октября 2011 года, в ночь Праздника маяка в Сольске. Ей было девятнадцать. Последний раз её видели на площади около 23:00. Полиция решила, что она утонула. Тело так и не нашли.

Я не верю. Неделю назад на чердаке старой радиостанции нашли её телефон. Отправляю его вам. Если найдётся что-то ещё — пришлю.

Пароль? Лиза ставила на всё один и тот же код: день и месяц, который любила больше всего в году. Это был праздник маяка.

Пожалуйста. Мне нужно знать.

— Артём`,
  `Hello.

I was told you can pull out of old phones what people have deleted.

My sister Lisa went missing on October 14, 2011, the night of the Lighthouse Festival in Solsk. She was nineteen. She was last seen on the square around 23:00. The police decided she drowned. No body was ever found.

I don't believe it. A week ago her phone was found in the attic of the old radio station. I'm sending it to you. If anything else turns up, I'll send it too.

The password? Lisa used the same code for everything: the day and month she loved most in the year. It was the Lighthouse Festival.

Please. I need to know.

— Artyom`);

const PHONES_LISA = [
  {
    id: 'lisa', model: 'slider', modelName: 'Vela S21', year: 2011,
    title: T('Телефон Лизы', "Lisa's phone"),
    owner: T('Лиза Орлова, 19 лет', 'Lisa Orlova, 19'),
    note: T('Слайдер, найден на чердаке радиостанции. Корпус в пыли, батарея держит.', 'Slider found in the radio station attic. Dusty case, battery still holds.'),
    lock: { type: 'pin', code: '1410', hint: T('Артём пишет: день и месяц праздника маяка. Праздник был 14 октября — ДДММ.', 'Artyom says: day and month of the Lighthouse Festival. October 14 — DDMM.') },
    wallpaper: 'sunset',
    items: [
      { id: 'l_msg', app: 'msg', puzzle: 'hex', contact: T('М.', 'M.'), words: ['mark'],
        msgs: [
          { s: 1, me: 0, tm: '21:03', t: T('Ты придёшь на праздник?', 'Are you coming to the festival?') },
          { s: 2, me: 1, tm: '21:10', t: T('Приду. Виктор опять орал. Я так больше не могу.', 'I will. Viktor was yelling again. I can\'t do this anymore.') },
          { s: 3, me: 0, tm: '21:12', t: T('Я всё подготовил. «Чайка» заправлена.', 'Everything\'s ready. The «Gull» is fuelled.'), bad: 1 },
          { s: 4, me: 1, tm: '21:15', t: T('Во сколько?', 'What time?') },
          { s: 5, me: 0, tm: '21:16', t: T('В 2:40, у старого пирса. Это ещё и мой пароль, смешно.', '2:40, at the old pier. That\'s my phone code too, funny.'), bad: 1 },
          { s: 6, me: 1, tm: '21:20', t: T('Артёму ни слова. Его будут спрашивать первым.', 'Not a word to Artyom. They\'ll ask him first.') },
          { s: 7, me: 0, tm: '21:21', t: T('Обещаю. Сотри всё это. — Марк', 'Promise. Delete all of this. — Mark') },
        ], gain: ['mark', 'oldpier', 't0240', 'gull'] },
      { id: 'l_fest', app: 'gal', puzzle: 'strips', scene: 'festival', stamp: '14.10.2011 22:17', name: 'IMG_0412.JPG', gain: ['t2217'],
        cap: T('Праздник маяка. У пирса — катер с надписью на борту.', 'Lighthouse Festival. A boat with a name on its hull by the pier.') },
      { id: 'l_note', app: 'gal', puzzle: 'tiles', scene: 'note', stamp: '14.10.2011 19:40', name: 'IMG_0409.JPG', gain: ['oldpier'],
        cap: T('Записка, приколотая к доске на пирсе.', 'A note pinned to a board on the pier.') },
      { id: 'l_sun', app: 'gal', scene: 'sunset', stamp: '02.09.2011 19:58', name: 'IMG_0377.JPG', ok: 1,
        cap: T('Лиза и Артём на берегу, сентябрь.', 'Lisa and Artyom on the shore, September.') },
    ],
    board: {
      parts: [T('В ночь на 14 октября Лиза ушла к месту «', 'On the night of October 14 Lisa went to «'), { b: 'oldpier', c: 'where' },
        T('» к ', '» at '), { b: 't0240', c: 'when' }, T('. Там её ждал ', '. Waiting for her was '), { b: 'mark', c: 'who' },
        T(' на борту: ', ' aboard '), { b: 'gull', c: 'what' }, T('.', '.')],
      hint: T('Всё есть в восстановленной переписке с «М.» и на фото праздника.', 'It\'s all in the recovered chat with «M.» and the festival photo.'),
    },
    after: T(`Через два дня приходит ещё одна посылка. Внутри раскладушка с потёртой наклейкой «М.» и записка:

«Это телефон Марка Ветрова, сына смотрителя маяка. Он уехал из Сольска в 2012-м, телефон остался у его матери. Она отдала его без вопросов. — Артём»`,
    `Two days later another parcel arrives. Inside is a flip phone with a worn «M.» sticker and a note:

"This is the phone of Mark Vetrov, the lighthouse keeper's son. He left Solsk in 2012, the phone stayed with his mother. She gave it to me without questions. — Artyom"`),
  },
  {
    id: 'mark', model: 'flip', modelName: 'Corvo F2', year: 2011,
    title: T('Телефон Марка', "Mark's phone"),
    owner: T('Марк Ветров, 21 год', 'Mark Vetrov, 21'),
    note: T('Раскладушка. Следы морской воды под аккумулятором.', 'Flip phone. Traces of sea water under the battery.'),
    lock: { type: 'pin', code: '0240', hint: T('Марк сам писал Лизе, что время встречи — это и его пароль.', 'Mark himself wrote to Lisa that the meeting time is also his code.') },
    wallpaper: 'boat',
    items: [
      { id: 'm_voice', app: 'rec', puzzle: 'audio', name: 'REC_015.AMR', len: '0:41', band: [520, 1650], gain: ['severny', 'goose'],
        lines: [T('Пятнадцатое октября, утро.', 'October fifteenth, morning.'),
          T('Я довёз её до Северного. Обратно шёл без огней.', 'I took her all the way to Severny. Came back without lights.'),
          T('Она сказала: если Гусь узнает, где она, он придёт за Виктором. А потом за Артёмом.', 'She said: if Goose finds out where she is, he\'ll come for Viktor. Then for Artyom.'),
          T('Я буду молчать. Если кто-то это слышит — значит, я не смог.', 'I\'ll keep quiet. If anyone hears this, it means I couldn\'t.')] },
      { id: 'm_msg', app: 'msg', puzzle: 'hex', contact: T('Неизвестный', 'Unknown'), words: [],
        msgs: [
          { s: 1, me: 0, tm: '16.10 08:02', t: T('Где девчонка?', 'Where is the girl?') },
          { s: 2, me: 1, tm: '16.10 08:30', t: T('Не понимаю, о чём вы.', 'I don\'t know what you mean.') },
          { s: 3, me: 0, tm: '16.10 08:31', t: T('Её отчим должен мне триста. Она была моей гарантией.', 'Her stepfather owes me three hundred. She was my guarantee.'), bad: 1 },
          { s: 4, me: 0, tm: '16.10 08:33', t: T('Найду катер — найду её.', 'I find the boat, I find her.') },
          { s: 5, me: 1, tm: '17.10 01:10', t: T('Катер затонул. Ищите на дне.', 'The boat sank. Look on the seabed.'), bad: 1 },
          { s: 6, me: 0, tm: '17.10 01:12', t: T('Я терпеливый. — Гусь', 'I\'m patient. — Goose') },
        ], gain: ['debt', 'goose'] },
      { id: 'm_book', app: 'gal', puzzle: 'strips', scene: 'notebook', stamp: '13.10.2011 18:05', name: 'DSC00231.JPG', gain: [],
        cap: T('Страница блокнота: девять точек и линия. Подпись «на всякий — А.»', 'A notebook page: nine dots and a line. Signed "just in case — A."') },
      { id: 'm_boat', app: 'gal', scene: 'boat', stamp: '12.10.2011 16:44', name: 'DSC00228.JPG', ok: 1,
        cap: T('«Чайка» у причала, за два дня до праздника.', 'The «Gull» at the dock, two days before the festival.') },
    ],
    board: {
      parts: [T('Марк отвёз Лизу в ', 'Mark took Lisa to '), { b: 'severny', c: 'where' }, T(', потому что ', ', because '),
        { b: 'goose', c: 'who' }, T(' требовал с Виктора ', ' was demanding '), { b: 'debt', c: 'what' }, T('.', ' from Viktor.')],
      hint: T('Голосовая заметка и сообщения от неизвестного.', 'The voice memo and the messages from the unknown number.'),
    },
    after: T(`Артём звонит поздно вечером.

«Отчим умер прошлой зимой. Разбирал его вещи — нашёл старый кнопочный телефон. Виктор за всю жизнь ничего в настройках не менял, даже заводской код. Высылаю».`,
    `Artyom calls late in the evening.

"My stepfather died last winter. Going through his things, I found an old keypad phone. Viktor never changed a single setting in his life, not even the factory code. Sending it over."`),
  },
  {
    id: 'viktor', model: 'bar', modelName: 'Basalt 100', year: 2011,
    title: T('Телефон Виктора', "Viktor's phone"),
    owner: T('Виктор Орлов, отчим', 'Viktor Orlov, stepfather'),
    note: T('Кнопочный «кирпич». Под крышкой — наклейка из инструкции: «Код защиты по умолчанию: 12345».', 'Keypad "brick". Under the cover a sticker from the manual: "Default security code: 12345".'),
    lock: { type: 'pin', code: '12345', hint: T('Заводской код защиты — на наклейке под крышкой: 12345.', 'The factory security code is on the sticker under the cover: 12345.') },
    wallpaper: 'lcd',
    items: [
      { id: 'v_note', app: 'note', puzzle: 'cipher', key: 3, name: T('Без названия', 'Untitled'), gain: ['oct17', 'house'],
        text: T('Сказал Гусю, что она уехала к тётке. В полицию пошёл только семнадцатого, когда понял, что она не вернётся. Продал дом, закрыл долг. Пусть хоть она будет свободна.',
          'Told Goose she went to her aunt. Went to the police only on the seventeenth, when I understood she would not come back. Sold the house, paid the debt. Let at least her be free.') },
      { id: 'v_msg', app: 'msg', puzzle: 'hex', contact: T('Г.', 'G.'), words: [],
        msgs: [
          { s: 1, me: 0, tm: '10.10.11', t: T('Срок вышел, Виктор.', 'Time\'s up, Viktor.') },
          { s: 2, me: 1, tm: '10.10.11', t: T('Дай неделю.', 'Give me a week.') },
          { s: 3, me: 0, tm: '15.10.11', t: T('Где твоя падчерица?', 'Where is your stepdaughter?'), bad: 1 },
          { s: 4, me: 1, tm: '15.10.11', t: T('Уехала к тётке. Её не трогай.', 'Went to her aunt. Leave her out of it.') },
          { s: 5, me: 1, tm: '03.03.12', t: T('Деньги на счёте. Мы в расчёте.', 'The money is in the account. We\'re square.'), bad: 1 },
          { s: 6, me: 0, tm: '03.03.12', t: T('В расчёте. Пока.', 'Square. For now.') },
        ], gain: ['aunt'] },
      { id: 'v_card', app: 'gal', puzzle: 'tiles', scene: 'postcard', stamp: '', name: 'IMG004.JPG', gain: ['postcard', 'y2012'],
        cap: T('Открытка без обратного адреса. Штемпель — Северный.', 'A postcard with no return address. Postmark: Severny.') },
    ],
    board: {
      parts: [T('Виктор заявил о пропаже только ', 'Viktor reported her missing only on '), { b: 'oct17', c: 'when' }, T(', закрыл долг, продав ', ', paid the debt by selling '),
        { b: 'house', c: 'what' }, T(', а в ', ', and in '), { b: 'y2012', c: 'when' }, T(' получил из Северного ', ' he received from Severny '), { b: 'postcard', c: 'what' }, T('.', '.')],
      hint: T('Зашифрованная заметка и фото открытки.', 'The encrypted note and the postcard photo.'),
    },
    after: T(`Утром у двери мастерской лежит коробка без марок и без обратного адреса. Внутри — современный смартфон и картонка, на которой ровным почерком:

«Вы почти дошли. Пора закончить. — А.»`,
    `In the morning there's a box at the workshop door, no stamps, no return address. Inside is a modern smartphone and a piece of cardboard with neat handwriting:

"You're almost there. Time to finish it. — A."`),
  },
  {
    id: 'anna', model: 'smart', modelName: 'Nimbus 8', year: 2026,
    title: T('Неизвестный смартфон', 'Unknown smartphone'),
    owner: T('Владелец не указан', 'Owner unknown'),
    note: T('Подброшен к двери мастерской. Блокировка графическим ключом.', 'Left at the workshop door. Locked with a pattern.'),
    lock: { type: 'pattern', code: '0124678', hint: T('Фото страницы блокнота из телефона Марка: «на всякий — А.» Повтори линию по точкам.', 'The notebook photo from Mark\'s phone: "just in case — A." Trace the same line through the dots.') },
    wallpaper: 'sea',
    items: [
      { id: 'a_cafe', app: 'gal', puzzle: 'strips', scene: 'cafe', stamp: '', name: 'PXL_20190611.jpg', gain: ['cafe'],
        cap: T('Набережная Северного. Вывеска кафе, женщина у двери.', 'Severny seafront. A café sign, a woman at the door.') },
      { id: 'a_kids', app: 'gal', puzzle: 'tiles', scene: 'kids', stamp: '', name: 'scan_0001.jpg', gain: [],
        cap: T('Скан старого порванного снимка: «Лиза и Тёма, 2001».', 'Scan of an old torn print: "Lisa and Tyoma, 2001".') },
      { id: 'a_voice', app: 'rec', puzzle: 'audio', name: 'Запись 12', len: '1:04', band: [380, 1200], gain: ['anna', 'jail'],
        lines: [T('Тёма, это я. Лиза.', 'Tyoma, it\'s me. Lisa.'),
          T('Уже давно меня зовут Анна. Анна Север.', 'For a long time now my name has been Anna. Anna Sever.'),
          T('Весной Гуся посадили — приговор на двенадцать лет. Теперь можно.', 'In spring Goose was sentenced. Twelve years. Now it\'s safe.'),
          T('Я попросила Марка, чтобы телефоны дошли до тебя через мастера, которому можно верить.', 'I asked Mark to get the phones to you through a repairer you could trust.'),
          T('Я в Северном, на набережной. Приезжай, если сможешь простить.', 'I\'m in Severny, on the seafront. Come if you can forgive me.')] },
      { id: 'a_msg', app: 'msg', puzzle: 'hex', contact: T('Марк', 'Mark'), words: [],
        msgs: [
          { s: 1, me: 1, tm: '18.11.26', t: T('Он отнёс телефоны мастеру?', 'Did he take the phones to the repairer?') },
          { s: 2, me: 0, tm: '18.11.26', t: T('Да. Коробка уже там. Мать отдала мой без вопросов.', 'Yes. The box is there. My mother handed mine over, no questions.') },
          { s: 3, me: 1, tm: '24.11.26', t: T('Мастер вскрыл Виктора. Пора отправлять последний.', 'The repairer opened Viktor\'s. Time to send the last one.'), bad: 1 },
          { s: 4, me: 0, tm: '24.11.26', t: T('Ты уверена?', 'Are you sure?') },
          { s: 5, me: 1, tm: '24.11.26', t: T('Пятнадцать лет уверена.', 'I\'ve been sure for fifteen years.'), bad: 1 },
        ], gain: [] },
    ],
    board: {
      parts: [T('Лиза жива и теперь зовётся ', 'Lisa is alive and now goes by '), { b: 'anna', c: 'who' }, T('. Она держит ', '. She runs '),
        { b: 'cafe', c: 'where' }, T(' в Северном и вышла на связь из-за того, что вынесен ', ' in Severny, and reached out because of '), { b: 'jail', c: 'what' }, T('.', '.')],
      hint: T('Фото набережной и голосовая запись.', 'The seafront photo and the voice recording.'),
    },
  },
];

const ENDINGS_LISA = {
  call: {
    btn: T('Позвонить Артёму и рассказать всё', 'Call Artyom and tell him everything'),
    title: T('Набережная', 'The seafront'),
    text: T(`Артём долго молчит в трубке. Потом спрашивает только одно: «Какой адрес?»

Через неделю приходит фотография без подписи. Набережная Северного, вечер, кафе с вывеской «Маяк». Двое за столиком у окна. Один из них смеётся так, как смеются только дома.

Телефоны Лизы, Марка и Виктора лежат у вас в ящике. Теперь в них нечего искать.`,
    `Artyom is silent on the line for a long time. Then he asks just one thing: "What's the address?"

A week later a photo arrives with no caption. The Severny seafront, evening, a café with a «Lighthouse» sign. Two people at a window table. One of them is laughing the way people only laugh at home.

Lisa's, Mark's and Viktor's phones sit in your drawer. There's nothing left to find in them.`), shot: 'reunion' },
  write: {
    btn: T('Сначала написать Анне', 'Write to Anna first'),
    title: T('Ответ', 'The reply'),
    text: T(`Вы отправляете с её же телефона одно слово: «Нашёл».

Ответ приходит через минуту: «Спасибо. Скажите ему сами, ладно? У меня пятнадцать лет не получается».

Вечером вы набираете номер Артёма. Говорите медленно, с самого начала — с ночи праздника маяка.`,
    `From her own phone you send a single word: "Found."

The reply comes a minute later: "Thank you. Tell him yourself, will you? I haven't managed for fifteen years."

In the evening you dial Artyom. You speak slowly, from the very beginning, from the night of the Lighthouse Festival.`), shot: 'reunion' },
  police: {
    btn: T('Передать всё полиции', 'Hand everything to the police'),
    title: T('Дело закрыто', 'Case closed'),
    text: T(`Дело Лизы Орловой закрывают за неделю: «пропавшая обнаружена живой». Фамилия «Север» попадает в местную газету.

Кафе «Маяк» на набережной закрывается без объявления. Номер больше не отвечает.

Артём благодарит вас коротким сообщением. Вы не знаете, успел ли он доехать.`,
    `The Lisa Orlova case is closed in a week: "missing person found alive". The name "Sever" makes the local paper.

The Lighthouse Café on the seafront closes without notice. The number no longer answers.

Artyom thanks you with a short message. You don't know if he made it in time.`), shot: 'closed' },
};

const ACH = [
  { id: 'open1', t: T('Первый сигнал', 'First signal'), d: T('Разблокировать телефон Лизы', "Unlock Lisa's phone") },
  { id: 'photo', t: T('Проявка', 'Developer'), d: T('Восстановить первое фото', 'Restore your first photo') },
  { id: 'hex', t: T('Шестнадцатеричный', 'Hexadecimal'), d: T('Достать все удалённые сообщения из одного телефона', 'Carve every deleted message from one phone') },
  { id: 'voice', t: T('Чистый звук', 'Clean signal'), d: T('Расшифровать голосовую запись', 'Clean up a voice recording') },
  { id: 'cipher', t: T('Сдвиг на три', 'Shift by three'), d: T('Прочитать заметку Виктора', "Read Viktor's note") },
  { id: 'board', t: T('Всё сходится', 'It all fits'), d: T('Закрыть все четыре листа доски улик', 'Complete all four sheets of the evidence board') },
  { id: 'nohint', t: T('Без подсказок', 'No hints'), d: T('Пройти дело, не открыв ни одной подсказки', 'Finish the case without opening a single hint') },
  { id: 'end_call', t: T('Дом', 'Home'), d: T('Концовка «Набережная»', 'Ending "The seafront"') },
  { id: 'end_write', t: T('Своими словами', 'In your own words'), d: T('Концовка «Ответ»', 'Ending "The reply"') },
  { id: 'end_police', t: T('По правилам', 'By the book'), d: T('Концовка «Дело закрыто»', 'Ending "Case closed"') },
];

// Архив дел. Новые дела добавляются сюда (см. js/cases/*.js — они дописывают CASES.push(...)).
const CASES = [
  { id: 'lisa', no: 1, year: 2011, title: T('Дело Лизы Орловой', 'The Lisa Orlova case'), short: T('Пропавшая в ночь маяка', 'Gone on Lighthouse Night'),
    from: T('Посылка №1 · от Артёма Орлова', 'Parcel no. 1 · from Artyom Orlov'), letter: LETTER_LISA, phones: PHONES_LISA, endings: ENDINGS_LISA, start: START_LISA,
    num: '1411', board: T('Дело №1411 · Лиза Орлова', 'Case #1411 · Lisa Orlova'),
    final: { title: T('Вы знаете правду', 'You know the truth'), text: T('Лиза жива. Пятнадцать лет она ждала, когда сможет вернуться, и выбрала вас, чтобы правда дошла до брата. Её номер — в последнем телефоне. Номер Артёма — в вашем.', 'Lisa is alive. For fifteen years she waited until she could come back, and she chose you to carry the truth to her brother. Her number is in the last phone. Artyom\'s is in yours.'), shot: 'cafe' } },
];
