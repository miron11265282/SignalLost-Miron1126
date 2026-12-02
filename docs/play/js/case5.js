// Дело №5 «Предыдущий мастер». Финал первой серии. Все люди, места и устройства вымышлены.
'use strict';
Object.assign(WORDS, {
  sever: { cat: 'who', t: T('Константин Север', 'Konstantin Sever') },
  zhanna: { cat: 'who', t: T('Жанна', 'Zhanna') },
  four: { cat: 'who', t: T('четверо клиентов', 'the four clients') },
  shop: { cat: 'where', t: T('мастерская', 'the workshop') },
  lighthouse: { cat: 'where', t: T('маяк', 'the lighthouse') },
  clinic: { cat: 'where', t: T('клиника', 'the clinic') },
  y2013: { cat: 'when', t: T('2013', '2013') },
  t0400: { cat: 'when', t: T('04:00', '04:00') },
  archive: { cat: 'what', t: T('архив дел', 'the case archive') },
  parcels: { cat: 'what', t: T('безымянные посылки', 'the anonymous parcels') },
  eyes: { cat: 'what', t: T('слепнущие глаза', 'failing eyesight') },
  successor: { cat: 'what', t: T('преемник', 'a successor') },
});

const LETTER_MASTER = T(
  `Без конверта и без подписи. Только записка, вложенная в коробку с ноутбуком:

«Вы уже видели, как я это делаю. Каждое дело приходило с моей руки: письмо от Артёма, телефон Веры, ключ от Рустама. Я не мог открыть их сам. Мне нужен был кто-то другой.

Теперь вы знаете, как возвращать стёртое. Ноутбук закрыт паролем из четырёх номеров. Вы их знаете.

Остальное расскажут устройства.»

Внизу от руки: «К. С.»`,
  `No envelope and no signature. Only a note tucked into a box with a laptop:

"You have already seen how I do it. Every case came from my hand: Artyom's letter, Vera's phone, Rustam's key. I could not open them myself. I needed someone else.

Now you know how to bring back what was erased. The laptop is locked with a password of four numbers. You know them.

The devices will tell you the rest."

At the bottom, by hand: "K. S."`);

const PHONES_MASTER = [
  {
    id: 'k_lap', lt: ['03:30', T('вт, 12 марта', 'Tue, March 12')], model: 'laptop', modelName: 'Kestrel 17', year: 2013,
    title: T('Ноутбук К. С.', "K. S.'s laptop"), owner: T('Константин Север, мастер', 'Konstantin Sever, repairman'),
    note: T('Тяжёлый ноутбук, наклейки с логотипами старых мастерских. Вход по паролю.', 'A heavy laptop with stickers from old workshops. Password login.'),
    lock: { type: 'pass', code: '1411030311121805', hint: T('Четыре номера дел подряд: 1411, 0303, 1112, 1805.', 'The four case numbers in a row: 1411, 0303, 1112, 1805.') },
    items: [
      { id: 'k_mail', app: 'mail', puzzle: 'hex', contact: T('Почта: удалённые', 'Mail: deleted'), gain: ['sever', 'parcels', 'eyes'],
        msgs: [
          { s: 1, me: 1, tm: '14.01', t: T('Врачу: Скажите прямо. Сколько мне осталось работать глазами?', 'To the doctor: Tell me straight. How long will my eyes last?') },
          { s: 2, me: 0, tm: '15.01', t: T('Клиника: Макулярная дегенерация, прогрессирует. Год. Может, два.', 'Clinic: Macular degeneration, progressing. A year. Maybe two.'), bad: 1 },
          { s: 3, me: 1, tm: '22.01', t: T('Жанне: Я больше не вижу мелкие дорожки на плате. Мне нужен кто-то, кто увидит за меня.', 'To Zhanna: I can no longer see the fine traces on a board. I need someone who will see for me.'), bad: 1 },
          { s: 4, me: 1, tm: '02.02', t: T('Жанне: Я отправил им четыре дела. Если справятся, значит, это они.', 'To Zhanna: I sent them four cases. If they manage, it will be them.') },
        ] },
      { id: 'k_book', app: 'files', puzzle: 'strips', scene: 'ledger', stamp: '03.03.2013 21:12', name: 'FILE0001.JPG', gain: ['archive'],
        cap: T('Страница журнала мастерской: четыре дела с пометками «передано», фамилии клиентов зачёркнуты, чтобы не спугнуть.', 'A page of the workshop log: four cases marked "handed on", the clients\' surnames crossed out so as not to scare them.') },
    ],
    board: {
      parts: [T('', ''), { b: 'sever', c: 'who' }, T(' терял зрение из-за ', ' was losing his sight because of '), { b: 'eyes', c: 'what' }, T(' и отправлял ', ' and sent out '), { b: 'parcels', c: 'what' }, T(', чтобы найти ', ' to find '), { b: 'successor', c: 'what' }, T('.', '.')],
      hint: T('Удалённые письма и журнал мастерской.', 'The deleted emails and the workshop log.'),
    },
    after: T(`Ноутбук вывел ещё одну запись: «Жанна знает, где меня искать». Вы находите в посылке телефон со старой наклейкой «Ж.».`, `The laptop revealed one more record: "Zhanna knows where to find me." In the parcel you find a phone with an old sticker "Zh.".`),
  },
  {
    id: 'k_phone', lt: ['04:00', T('вт, 12 марта', 'Tue, March 12')], model: 'slider', modelName: 'Vela S30', year: 2013,
    title: T('Телефон Жанны', "Zhanna's phone"), owner: T('Жанна, связная', 'Zhanna, the go-between'),
    note: T('Розовый слайдер с потёртым экраном и наклейкой «Ж.».', 'A pink slider with a worn screen and a "Zh." sticker.'),
    lock: { type: 'pin', code: '0312', hint: T('Дата на последнем сообщении из ноутбука: 12 марта, 0312.', 'The date on the last message in the laptop: March 12, 0312.') },
    wallpaper: 'sunset',
    items: [
      { id: 'k_calls', app: 'calls', puzzle: 'timeline', name: T('Звонки Жанны', "Zhanna's calls"), gain: ['zhanna', 't0400'],
        calls: [
          { time: '03:10', dur: '0:40', who: T('К. С.', 'K. S.'), note: T('К. С.: «Он открыл ноутбук. Они справились».', 'K. S.: "He opened the laptop. They managed."') },
          { time: '03:20', dur: '1:25', who: T('Клиника', 'Clinic'), note: T('Клиника: «Приезжайте на повторное обследование. Зрение падает быстрее».', 'Clinic: "Come for a repeat examination. The vision is dropping faster."') },
          { time: '03:35', dur: '0:15', who: T('Жанна → К. С.', 'Zhanna → K. S.'), note: T('Жанна: «Не уходи один. Подожди меня».', 'Zhanna: "Don\'t go alone. Wait for me."') },
          { time: '03:50', dur: '0:50', who: T('К. С.', 'K. S.'), note: T('К. С.: «Я у маяка. Скажи им, где искать».', 'K. S.: "I am at the lighthouse. Tell them where to look."') },
          { time: '04:00', dur: '0:00', who: T('К. С. (пропущенный)', 'K. S. (missed)'), note: T('Последний звонок. Она не успела ответить.', 'The last call. She did not make it in time.') },
        ] },
      { id: 'k_post', app: 'soc', puzzle: 'cipher', key: 4, name: T('Записка для мастера', 'A note for the repairman'), gain: ['lighthouse', 'clinic'],
        text: T('Он у маяка. Он слепнет, поэтому не пишет, а оставляет следы. Идите в клинику у вокзала, там его карта и последнее слово.', 'He is at the lighthouse. He is going blind, so he does not write but leaves traces. Go to the clinic by the station: his file and last word are there.'),
        posts: [{ who: T('Жанна', 'Zhanna'), date: '12.03.2013', t: T('Он у маяка. Он слепнет, поэтому не пишет, а оставляет следы. Идите в клинику у вокзала, там его карта и последнее слово.', 'He is at the lighthouse. He is going blind, so he does not write but leaves traces. Go to the clinic by the station: his file and last word are there.'), lk: T('черновик · не отправлен', 'draft · not sent') }] },
    ],
    board: {
      parts: [T('Жанна связывала ', 'Zhanna was the go-between for '), { b: 'sever', c: 'who' }, T(', а в ', ', and at '), { b: 't0400', c: 'when' }, T(' он был у ', ' he was at the '), { b: 'lighthouse', c: 'where' }, T('.', '.')],
      hint: T('Звонки и зашифрованная записка.', 'The calls and the encrypted note.'),
    },
    after: T(`Теперь известно, куда ехать. Остались клиника и маяк, откуда Константин не вернулся.`, `Now you know where to go. The clinic and the lighthouse are left, where Konstantin did not come back from.`),
  },
  {
    id: 'k_usb', model: 'usb', modelName: 'USB 16 GB', year: 2013,
    title: T('Флешка из клиники', 'The clinic flash drive'), owner: T('Клиника «Зрение»', 'Vision clinic'),
    note: T('Флешка из регистратуры клиники. Таблица стёрта.', 'A drive from the clinic front desk. The file table is wiped.'),
    lock: { type: 'none' },
    items: [
      { id: 'k_sig', app: 'files', puzzle: 'sig', name: T('Удалённые файлы', 'Deleted files'), gain: ['clinic'],
        files: [{ name: 'FILE0001', ext: 'JPG', size: '280 KB' }, { name: 'FILE0002', ext: 'MP3', size: '4.1 MB', tail: '00 00 00 00 0F 76' }, { name: 'FILE0003', ext: 'PDF', size: '90 KB', tail: '2D 31 2E 34 0A 25' }, { name: 'FILE0004', ext: 'TXT', size: '1 KB', tail: 'D0 B0 D0 BB D0 B8' }, { name: 'FILE0005', ext: 'ZIP', size: '1.5 MB', tail: '14 00 06 00 08 00' }],
        text: T('Карта пациента К. Север, 61 год: центральное зрение 5%, рекомендована операция, пациент отказался: «Я ещё не закончил».', 'Patient file K. Sever, 61: central vision 5%, surgery recommended, the patient refused: "I am not finished yet."') },
      { id: 'k_talk', app: 'chat', puzzle: 'talk', name: T('Беседа с медсестрой', 'Conversation with the nurse'), gain: ['lighthouse'],
        talk: {
          who: T('медсестра Ольга', 'nurse Olga'), patience: 5,
          open: T('Ольга оглядывается: «Мне нельзя, но ему я должна».', 'Olga glances around: "I am not allowed, but I owe him."'),
          q: [
            { ask: T('Как Константин выглядел в последний раз?', 'How did Konstantin look the last time?'), ans: T('Спокойным. Сказал, что скоро придёт «тот, кто справится», и просил передать ему ключ.', 'Calm. He said "the one who can manage it" would come soon and asked me to give him a key.'), key: 1 },
            { ask: T('Какой ключ?', 'What key?'), ans: T('От мастерской на маяке. Он оборудовал её много лет назад.', 'To the workshop in the lighthouse. He set it up years ago.'), key: 1 },
            { ask: T('Он говорил о ком-нибудь из клиентов?', 'Did he mention any of the clients?'), ans: T('Он говорил, что Лиза, Соня, Надя и Олег живут, потому что кто-то им помог.', 'He said Lisa, Sonya, Nadya and Oleg are alive because someone helped them.') },
            { ask: T('Он боялся чего-то?', 'Was he afraid of anything?'), ans: T('Только темноты. Той, что приходит навсегда.', 'Only the dark. The kind that comes for good.') },
            { ask: T('Где он сейчас?', 'Where is he now?'), ans: T('Он сказал: «У маяка, где я начинал».', 'He said: "At the lighthouse, where I began."'), key: 1 },
            { ask: T('Кто платил за лечение?', 'Who paid for the treatment?'), ans: T('Не знаю. Платили наличными.', 'I do not know. It was paid in cash.') },
          ],
        } },
    ],
    board: {
      parts: [T('В ', 'At the '), { b: 'clinic', c: 'where' }, T(' Константин узнал о ', ' Konstantin learned about '), { b: 'eyes', c: 'what' }, T(' и оставил ключ от ', ' and left a key to the '), { b: 'lighthouse', c: 'where' }, T('.', '.')],
      hint: T('Карта пациента и разговор с медсестрой.', 'The patient file and the nurse conversation.'),
    },
    after: T(`Ключ от маяка пришёл по почте в маленьком конверте. Осталась карта памяти из камеры на маяке.`, `The key to the lighthouse arrived by mail in a small envelope. Only the memory card from the lighthouse camera remains.`),
  },
  {
    id: 'k_sd', model: 'sd', modelName: 'SD 8 GB', year: 2013,
    title: T('Карта камеры маяка', 'Lighthouse camera card'), owner: T('Камера на маяке', 'The camera at the lighthouse'),
    note: T('Карта памяти из камеры на маяке. Видны следы соли.', 'A memory card from the lighthouse camera. Traces of salt are visible.'),
    lock: { type: 'none' },
    items: [
      { id: 'k_map', app: 'gal', puzzle: 'exif', name: T('Снимки маяка (GPS)', 'Lighthouse photos (GPS)'), gain: ['lighthouse', 'shop'],
        places: [{ id: 'lighthouse', x: 540, y: 120, name: T('Маяк', 'Lighthouse') }, { id: 'clinic', x: 260, y: 150, name: T('Клиника', 'Clinic') },
          { id: 'shop', x: 140, y: 300, name: T('Мастерская', 'Workshop') }, { id: 'station', x: 400, y: 380, name: T('Вокзал', 'Station') }, { id: 'pier', x: 330, y: 260, name: T('Пирс', 'Pier') }],
        photos: [
          { id: 'p1', file: 'IMG_0401.JPG', date: '10.03.2013 18:20:00', gps: '59.5001 N, 32.2001 E', at: 'lighthouse', scene: 'festival', cam: 'Lumen DC-50', desc: T('Маяк в сумерках. На верхней площадке свет.', 'The lighthouse at dusk. A light on the top deck.') },
          { id: 'p2', file: 'IMG_0402.JPG', date: '11.03.2013 09:10:00', gps: '59.4900 N, 32.1500 E', at: 'clinic', scene: 'cafe', cam: 'Lumen DC-50', desc: T('Кафе напротив клиники. Он сидит у окна.', 'The café opposite the clinic. He sits by the window.') },
          { id: 'p3', file: 'IMG_0403.JPG', date: '12.03.2013 04:00:00', gps: '59.4800 N, 32.1000 E', at: 'shop', scene: 'ledger', cam: 'Lumen DC-50', desc: T('Тетрадь с записями и ключ от мастерской.', 'A notebook with records and the workshop key.') },
        ] },
      { id: 'k_air', app: 'rec', puzzle: 'audio', name: 'MAYAK.WAV', len: '0:40', band: [200, 1200], gain: ['successor'],
        lines: [T('(шум волн, скрип лестницы)', '(waves, a creaking stair)'), T('— Если вы слышите это, значит, вы справились.', '"If you can hear this, you managed."'), T('— Я больше не вижу плату, но вижу, как вы смотрите на чужие телефоны. Так смотрят только настоящие мастера.', '"I can no longer see the board, but I see how you look at other people\'s phones. Only real repairmen look like that."'), T('— Берите мастерскую. Берите архив. Решайте сами, что с ними делать.', '"Take the workshop. Take the archive. Decide for yourself what to do with them."')] },
    ],
    board: {
      parts: [T('На ', 'At the '), { b: 'lighthouse', c: 'where' }, T(' Константин оставил ', ' Konstantin left '), { b: 'successor', c: 'what' }, T(' свою ', ' his '), { b: 'shop', c: 'where' }, T(' и ', ' and '), { b: 'archive', c: 'what' }, T('.', '.')],
      hint: T('Снимки маяка и запись голоса.', 'The lighthouse photos and the voice recording.'),
    },
    after: T(`Вы знаете всё. Константин ждёт вас на маяке. Решение за вами.`, `You know everything. Konstantin is waiting at the lighthouse. The decision is yours.`),
  },
];

const ENDINGS_MASTER = {
  take: {
    btn: T('Принять мастерскую', 'Accept the workshop'),
    title: T('Новый мастер', 'The new repairman'),
    text: T(`Константин сидит на верхней площадке маяка. Он не поворачивает голову, но улыбается, когда слышит ваши шаги. «Я думал, вы придёте позже».

Он передаёт вам ключ, и в тот же вечер на столе мастерской загорается лампа. Новые посылки уже ждут у двери. Каждая с запиской без подписи.`,
    `Konstantin sits on the top deck of the lighthouse. He does not turn his head but smiles when he hears your steps. "I thought you would come later."

He hands you the key, and that evening a lamp lights up on the workshop desk. New parcels already wait at the door. Each with an unsigned note.`), shot: 'festival' },
  archive: {
    btn: T('Опубликовать архив четырёх дел', 'Publish the archive of the four cases'),
    title: T('Открытый архив', 'The open archive'),
    text: T(`Вы выкладываете восстановленные данные, без имён клиентов, но со всем, что можно доказать. Через месяц пересматривают два дела. Рустама приглашают выступить свидетелем против Сидорова.

Константин читает об этом с экрана, увеличенного втрое. «Всё-таки хорошо, что я не отправил им пятое дело», говорит он.`,
    `You upload the recovered data, without the clients' names but with everything that can be proved. A month later two cases are reviewed. Rustam is invited to testify against Sidorov.

Konstantin reads about it on a screen enlarged threefold. "Good thing I never sent them the fifth case after all," he says.`), shot: 'sea' },
  burn: {
    btn: T('Стереть архив и закрыть мастерскую', 'Wipe the archive and shut the workshop'),
    title: T('Тишина', 'Silence'),
    text: T(`Вы стираете флешки и запираете дверь. Лампа остаётся гореть: выключатель никто не нашёл.

Иногда в трубке у вас шипит незнакомый номер. Вы не берёте. Каждый раз он перезванивает через ровно сорок секунд.`,
    `You wipe the drives and lock the door. The lamp stays on because nobody can find the switch.

Sometimes an unknown number hisses in your handset. You do not answer. Each time it calls back exactly forty seconds later.`), shot: 'closed' },
};

CASES.push({ id: 'master', no: 5, year: 2013, title: T('Предыдущий мастер', 'The Previous Repairman'), short: T('Четыре дела пришли от одного человека', 'Four cases came from one person'),
  from: T('Посылка №5 · без подписи', 'Parcel no. 5 · unsigned'), letter: LETTER_MASTER, phones: PHONES_MASTER, endings: ENDINGS_MASTER,
  start: ['four', 'shop', 'y2013'], num: '0312', board: T('Дело №0312 · Константин Север', 'Case #0312 · Konstantin Sever'),
  final: { title: T('Мастер найден', 'The repairman is found'), text: T('Четыре дела пришли от Константина Севера. Он слепнет, а потому искал преемника: тех, кто сумеет увидеть то, что он больше не видит. Все ответы собраны. Осталось решить, что с ними делать.', 'All four cases came from Konstantin Sever. He is going blind and so was looking for a successor, someone who can see what he no longer can. All answers are gathered. All that is left is to decide what to do with them.'), shot: 'festival' } });

ACH.push(
  { id: 'master_end_take', t: T('Новый мастер', 'The new repairman'), d: T('Дело №5: концовка «Принять мастерскую»', 'Case 5: ending "Accept the workshop"') },
  { id: 'master_end_archive', t: T('Открытый архив', 'The open archive'), d: T('Дело №5: концовка «Опубликовать архив»', 'Case 5: ending "Publish the archive"') },
  { id: 'master_end_burn', t: T('Тишина', 'Silence'), d: T('Дело №5: концовка «Стереть всё»', 'Case 5: ending "Wipe everything"') },
);
