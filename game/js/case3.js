// Дело №3 «Чужой номер». Все люди, места и устройства вымышлены.
'use strict';
Object.assign(WORDS, {
  pasha: { cat: 'who', t: T('Паша', 'Pasha') },
  nadya: { cat: 'who', t: T('Надя', 'Nadya') },
  rustam: { cat: 'who', t: T('Рустам', 'Rustam') },
  dmitry: { cat: 'who', t: T('Дмитрий', 'Dmitry') },
  egor: { cat: 'who', t: T('Егор', 'Egor') },
  sidorov: { cat: 'who', t: T('депутат Сидоров', 'deputy Sidorov') },
  mostovaya: { cat: 'where', t: T('Мостовая', 'Mostovaya road') },
  bridge: { cat: 'where', t: T('мост', 'the bridge') },
  cottage: { cat: 'where', t: T('коттеджи', 'the cottages') },
  club: { cat: 'where', t: T('клуб «Неон»', 'club "Neon"') },
  nov12: { cat: 'when', t: T('12 ноября', 'November 12') },
  t2339: { cat: 'when', t: T('23:39', '23:39') },
  t0015: { cat: 'when', t: T('00:15', '00:15') },
  hitrun: { cat: 'what', t: T('наезд', 'the hit-and-run') },
  car3: { cat: 'what', t: T('чёрный «Ровер»', 'the black Rover') },
  plate: { cat: 'what', t: T('номер К417ВО', 'plate K417BO') },
  bumper: { cat: 'what', t: T('разбитый бампер', 'the smashed bumper') },
  helmet: { cat: 'what', t: T('камера на шлеме', 'the helmet camera') },
  alibi: { cat: 'what', t: T('алиби таксиста', "the taxi driver's alibi") },
});

const LETTER_HIT = T(
  `Здравствуйте.

Меня зовут Надя Белова. Моего брата Пашу сбили на Мостовой вечером 12 ноября 2009 года. Он был курьером, ехал домой на велосипеде. Машина уехала.

Полиция нашла виновного за неделю: таксиста Рустама Гайфуллина. Его белая «Волга» стояла рядом. Рустам всё отрицал, но дело закрыли. Он до сих пор живёт под этим клеймом.

Я не верю, что это он. У Паши на шлеме была камера, и он всегда писал мне, где едет. Вот его телефон, карта из шлема и флешка Рустама, которую мне отдала его жена.

Пожалуйста, найдите, кто был за рулём.

— Надя`,
  `Hello.

My name is Nadya Belova. My brother Pasha was hit on Mostovaya road on the evening of November 12, 2009. He was a courier riding home on his bike. The car drove off.

The police found the culprit within a week: a taxi driver, Rustam Gaifullin. His white Volga was parked nearby. Rustam denied everything, but the case was closed. He still lives with that stain.

I don't believe it was him. Pasha had a camera on his helmet and always texted me where he was. Here are his phone, the card from the helmet and Rustam's flash drive, which his wife gave me.

Please find out who was behind the wheel.

— Nadya`);

const PHONES_HIT = [
  {
    id: 'c_phone', lt: ['23:41', T('чт, 12 ноября', 'Thu, November 12')], model: 'smart', modelName: 'Nimbus 6', year: 2009,
    title: T('Телефон Паши', "Pasha's phone"), owner: T('Павел Белов, 24 года, курьер', 'Pavel Belov, 24, courier'),
    note: T('Треснутый экран. На обратной стороне наклейка с велосипедом.', 'A cracked screen. A bike sticker on the back.'),
    lock: { type: 'pattern', code: '03678', hint: T('Паша рисовал «Г» наоборот: сверху вниз по левому краю, потом вправо по нижнему ряду.', 'Pasha drew an "L": down the left edge, then right along the bottom row.') },
    wallpaper: 'rain',
    items: [
      { id: 'c_sms', app: 'msg', puzzle: 'hex', contact: T('Надя (сестра)', 'Nadya (sister)'), gain: ['mostovaya', 't2339', 'car3'],
        msgs: [
          { s: 1, me: 0, tm: '22:30', t: T('Надя: Ты где? Мама волнуется.', 'Nadya: Where are you? Mum is worried.') },
          { s: 2, me: 1, tm: '22:31', t: T('Еду по Мостовой, шлемная камера включена. Через десять минут дома.', 'Riding along Mostovaya, helmet camera on. Home in ten minutes.') },
          { s: 3, me: 0, tm: '22:32', t: T('Надя: Не гони, там скользко.', 'Nadya: Don\'t rush, it\'s slippery.') },
          { s: 4, me: 1, tm: '23:38', t: T('Сзади чёрная машина без фар, идёт прямо на меня…', 'A black car behind me with no headlights, heading straight at me…'), bad: 1 },
          { s: 5, me: 1, tm: '23:39', t: T('Это не «Волга». Это «Ровер». Номер К…', 'It\'s not a Volga. It\'s a Rover. The plate K…'), bad: 1 },
        ] },
      { id: 'c_post', app: 'soc', puzzle: 'cipher', key: 3, name: T('Черновик поста', 'Draft post'), gain: ['plate', 'hitrun'],
        text: T('Вчера меня чуть не сбила чёрная машина. Номер К417ВО. Если со мной что-то случится, запись у меня на шлеме.', 'Yesterday a black car nearly hit me. Plate K417BO. If something happens to me, the footage is on my helmet.'),
        posts: [{ who: T('Паша Белов', 'Pasha Belov'), date: '11.11.2009', t: T('Вчера меня чуть не сбила чёрная машина. Номер К417ВО. Если со мной что-то случится, запись у меня на шлеме.', 'Yesterday a black car nearly hit me. Plate K417BO. If something happens to me, the footage is on my helmet.'), lk: T('3 отметки «нравится» · черновик не опубликован', '3 likes · draft never posted') }] },
    ],
    board: {
      parts: [T('Паша знал номер ', 'Pasha knew the plate '), { b: 'plate', c: 'what' }, T(' и успел написать, что за ним едет ', ' and managed to write that behind him was '), { b: 'car3', c: 'what' },
        T(' на ', ' on '), { b: 'mostovaya', c: 'where' }, T(' в ', ' at '), { b: 't2339', c: 'when' }, T('.', '.')],
      hint: T('Последние сообщения и зашифрованный черновик.', 'The last texts and the encrypted draft.'),
    },
    after: T(`Надя звонит: «Рустам не сбивал, но молчит. Он боится кого-то. Вот его флешка, там что-то про вызовы такси».

Через час курьер приносит коробку.`, `Nadya calls: "Rustam didn't do it, but he stays silent. He's afraid of someone. Here is his flash drive, something about taxi orders."

An hour later a courier brings the box.`),
  },
  {
    id: 'c_usb', model: 'usb', modelName: 'USB 4 GB', year: 2009,
    title: T('Флешка Рустама', "Rustam's flash drive"), owner: T('Рустам Гайфуллин, таксист', 'Rustam Gaifullin, taxi driver'),
    note: T('Старая флешка с брелоком в виде шашечек.', 'An old drive with a taxi checker keychain.'),
    lock: { type: 'none' },
    items: [
      { id: 'c_sig', app: 'files', puzzle: 'sig', name: T('Удалённые файлы', 'Deleted files'), gain: ['alibi'],
        files: [{ name: 'FILE0001', ext: 'JPG', size: '380 KB' }, { name: 'FILE0002', ext: 'MP3', size: '2.2 MB', tail: '00 00 00 00 0F 76' }, { name: 'FILE0003', ext: 'PDF', size: '61 KB', tail: '2D 31 2E 34 0A 25' }, { name: 'FILE0004', ext: 'TXT', size: '1 KB', tail: 'D0 B0 D0 BB D0 B8' }, { name: 'FILE0005', ext: 'ZIP', size: '900 KB', tail: '14 00 06 00 08 00' }],
        text: T('Путевой лист Рустама за 12 ноября: с 22:50 до 00:30 он стоял на вокзале с пассажиром, это подтверждает чек терминала в 23:37.', 'Rustam\'s waybill for November 12: from 22:50 to 00:30 he waited at the station with a fare, confirmed by a terminal receipt at 23:37.') },
      { id: 'c_talk', app: 'chat', puzzle: 'talk', name: T('Запись разговора с диспетчером', 'Recorded call with the dispatcher'), gain: ['dmitry', 'sidorov'],
        talk: {
          who: T('диспетчер Лена', 'dispatcher Lena'), patience: 5,
          open: T('Лена соглашается поговорить, но у неё мало времени.', 'Lena agrees to talk, but she is short on time.'),
          q: [
            { ask: T('Где был Рустам в 23:39?', 'Where was Rustam at 23:39?'), ans: T('На вокзале, он принял вызов в 23:30. Чек терминала есть, полиция его не смотрела.', 'At the station, he took a call at 23:30. There is a terminal receipt; the police never looked at it.'), key: 1 },
            { ask: T('Рустам ругался с Пашей раньше?', 'Did Rustam ever argue with Pasha?'), ans: T('Нет, они даже не были знакомы. Рустам вообще не ездит по Мостовой.', 'No, they had never met. Rustam doesn\'t even drive Mostovaya.') },
            { ask: T('Кто на самом деле звонил диспетчерам в ту ночь?', 'Who really phoned the dispatchers that night?'), ans: T('Звонил молодой, говорил, что «пригнать машину за коттеджи». Назвался Димой Сидоровым.', 'A young man called and asked to "send a car to the cottages". He said his name was Dima Sidorov.'), key: 1 },
            { ask: T('Почему полиция обвинила Рустама?', 'Why did the police blame Rustam?'), ans: T('Позвонил депутат Сидоров, попросил «не раздувать». И дело быстро закрыли.', 'Deputy Sidorov phoned and asked not to "blow it up". And the case was closed quickly.'), key: 1 },
            { ask: T('У Рустама была белая «Волга» с вмятиной?', 'Did Rustam have a white Volga with a dent?'), ans: T('Вмятина старая, с лета. Он показывал, никто не слушал.', 'The dent is old, from the summer. He showed it, nobody listened.') },
            { ask: T('А соседи что-нибудь видели?', 'Did the neighbours see anything?'), ans: T('Не знаю, я диспетчер, а не следователь.', 'I don\'t know. I\'m a dispatcher, not an investigator.') },
          ],
        } },
    ],
    board: {
      parts: [T('Рустам в ', 'Rustam at '), { b: 't2339', c: 'when' }, T(' был на вокзале, это его ', ' was at the station, that is his '), { b: 'alibi', c: 'what' }, T('. А виновным его сделал звонок ', '. He was made guilty by a call from '), { b: 'sidorov', c: 'who' }, T('.', '.')],
      hint: T('Путевой лист и разговор с диспетчером.', 'The waybill and the talk with the dispatcher.'),
    },
    after: T(`Рустам читает бумаги и впервые за месяц плачет. «Значит, вы знаете. Тогда вам нужна карта памяти с шлема».

Карта приходит в маленьком конверте.`, `Rustam reads the papers and, for the first time in a month, cries. "Then you know. You need the memory card from the helmet."

The card arrives in a small envelope.`),
  },
  {
    id: 'c_sd', model: 'sd', modelName: 'SD 2 GB', year: 2009,
    title: T('Карта шлема', 'Helmet card'), owner: T('Камера Паши', "Pasha's camera"),
    note: T('Карта из шлемной камеры. Трещина на корпусе.', 'A card from the helmet camera. A crack in the case.'),
    lock: { type: 'none' },
    items: [
      { id: 'c_video', app: 'vid', puzzle: 'video', name: 'REC_0037.AVI', gain: ['helmet', 'plate'],
        video: { scene: 'road', frames: 24, at: 9, plate: 'К 417 ВО', time: '12.11.2009 23:39' },
        cap: T('Последняя запись. На 10-м кадре чёрный «Ровер» с выключенными фарами, номер читается: К 417 ВО.', 'The last recording. At frame 15 a black Rover with its lights off; the plate reads K 417 BO.') },
      { id: 'c_air', app: 'rec', puzzle: 'audio', name: 'REC_0037.WAV', len: '0:21', band: [250, 1400], gain: ['egor'],
        lines: [T('(скрежет, удар)', '(a screech, a thud)'), T('— Дима, ты что наделал?!', '"Dima, what have you done?!"'), T('— Заткнись, Егор. Едем. Быстро.', '"Shut up, Egor. Drive. Now."'), T('(двигатель, голоса затихают)', '(engine, voices fade)')] },
    ],
    board: {
      parts: [T('На камере ', 'On the camera: '), { b: 'car3', c: 'what' }, T(', номер ', ', plate '), { b: 'plate', c: 'what' }, T(' и голоса ', ' and the voices of '), { b: 'dmitry', c: 'who' }, T(' и ', ' and '), { b: 'egor', c: 'who' }, T('.', '.')],
      hint: T('Видео с шлема и звуковая дорожка.', 'The helmet video and its sound track.'),
    },
    after: T(`Номер совпадает с чёрным «Ровером» Дмитрия Сидорова. Осталось найти телефон самого Дмитрия, его принёс Егор, вдруг решивший «отдать всё».

На коробке записка: «Код — день рождения Димы».`, `The plate belongs to Dmitry Sidorov's black Rover. Only Dmitry's own phone is left, brought by Egor, who suddenly decided to "give everything away".

A note on the box: "The code is Dima's birthday."`),
  },
  {
    id: 'c_son', lt: ['00:15', T('пт, 13 ноября', 'Fri, November 13')], model: 'flip', modelName: 'Corvo F2', year: 2009,
    title: T('Телефон Дмитрия', "Dmitry's phone"), owner: T('Дмитрий Сидоров, студент', 'Dmitry Sidorov, student'),
    note: T('Глянцевая раскладушка с брелоком от «Ровера».', 'A glossy flip phone with a Rover key fob.'),
    lock: { type: 'pin', code: '1409', hint: T('День рождения Димы: 14 сентября, 1409.', 'Dima\'s birthday: September 14, 1409.') },
    wallpaper: 'sea',
    items: [
      { id: 'c_calls', app: 'calls', puzzle: 'timeline', name: T('Журнал звонков 12–13.11', 'Call log 12–13 Nov'), gain: ['sidorov', 't0015'],
        calls: [
          { time: '23:52', dur: '0:40', who: T('Егор', 'Egor'), note: T('Егор: «Я не могу так. Мы кого-то сбили».', 'Egor: "I can\'t do this. We hit someone."') },
          { time: '23:58', dur: '1:20', who: T('Папа', 'Dad'), note: T('Папа: «Езжай в гараж за коттеджами. Никому ни слова».', 'Dad: "Go to the garage by the cottages. Not a word to anyone."') },
          { time: '00:15', dur: '0:25', who: T('Автосервис «Гараж 7»', 'Auto shop "Garage 7"'), note: T('Дима: «Нужно перебить бампер, срочно, плачу вдвое».', 'Dima: "I need the bumper redone, urgent, I\'ll pay double."') },
          { time: '07:10', dur: '2:05', who: T('Папа', 'Dad'), note: T('Папа: «Всё решено. Виноватого найдут».', 'Dad: "It\'s sorted. They will find someone to blame."') },
          { time: '12:30', dur: '0:50', who: T('Капитан Рябов', 'Captain Ryabov'), note: T('Рябов: «Таксист подходит, Дмитрий Сергеевич. Спите спокойно».', 'Ryabov: "The taxi driver fits, Dmitry Sergeyevich. Sleep well."') },
        ] },
      { id: 'c_map', app: 'gal', puzzle: 'exif', name: T('Снимки ночи 12.11 (GPS)', 'Night of 12.11 photos (GPS)'), gain: ['club', 'cottage', 'bumper', 'bridge'],
        places: [{ id: 'club', x: 330, y: 90, name: T('Клуб «Неон»', 'Club "Neon"') }, { id: 'bridge', x: 150, y: 235, name: T('Мост', 'Bridge') },
          { id: 'cottage', x: 470, y: 300, name: T('Коттеджи', 'Cottages') }, { id: 'depot', x: 250, y: 380, name: T('Автопарк', 'Depot') }, { id: 'market', x: 540, y: 150, name: T('Рынок', 'Market') }],
        photos: [
          { id: 'p1', file: 'IMG_0212.JPG', date: '12.11.2009 22:10:03', gps: '59.4231 N, 32.0411 E', at: 'club', scene: 'dj', cam: 'Lumen DC-50', desc: T('Клуб, вечеринка. Дима с бокалом.', 'The club, a party. Dima with a glass.') },
          { id: 'p2', file: 'IMG_0214.JPG', date: '12.11.2009 23:41:50', gps: '59.4170 N, 32.0238 E', at: 'bridge', scene: 'road', cam: 'Lumen DC-50', desc: T('Дорога у моста. Велосипедное колесо на обочине.', 'The road by the bridge. A bike wheel on the shoulder.') },
          { id: 'p3', file: 'IMG_0216.JPG', date: '13.11.2009 00:15:12', gps: '59.4101 N, 32.0510 E', at: 'cottage', scene: 'garage', cam: 'Lumen DC-50', desc: T('Гараж. «Ровер» с разбитым передним бампером.', 'A garage. The Rover with a smashed front bumper.') },
        ] },
    ],
    board: {
      parts: [T('Дмитрий в ', 'At '), { b: 't0015', c: 'when' }, T(' был в гараже у ', ' Dmitry was in the garage at '), { b: 'cottage', c: 'where' }, T(', снял ', ', he photographed '), { b: 'bumper', c: 'what' }, T(' и звонил отцу — ', ' and called his father, '), { b: 'sidorov', c: 'who' }, T('.', '.')],
      hint: T('Звонки и геометки снимков.', 'The calls and the photo coordinates.'),
    },
    after: T(`Все четыре устройства рассказали свою часть. Надя ждёт ответа в кафе напротив станции. Рядом сидит Рустам. Они ещё не знают, что дальше.`, `All four devices have told their part. Nadya waits for an answer in the café across from the station. Rustam sits beside her. They do not yet know what comes next.`),
  },
];

const ENDINGS_HIT = {
  police: {
    btn: T('Передать всё в прокуратуру', 'Hand everything to the prosecutor'),
    title: T('Дело пересмотрено', 'The case is reopened'),
    text: T(`Через две недели Рустама вызывают в прокуратуру уже как свидетеля. Видео с шлема, звонки и снимки уходят в Москву, в обход местных.

Дмитрий получает пять лет. Депутат Сидоров слагает полномочия «по состоянию здоровья». Капитан Рябов исчезает из списков.

Надя приходит на могилу и кладёт рядом шлем. «Номер прочитали, Паш».`,
    `Two weeks later Rustam is called to the prosecutor's office as a witness. The helmet video, the calls and the photos go to the capital, bypassing the locals.

Dmitry gets five years. Deputy Sidorov resigns "for health reasons". Captain Ryabov vanishes from the rosters.

Nadya visits the grave and puts the helmet beside it. "They read the plate, Pasha."`), shot: 'road' },
  press: {
    btn: T('Отдать журналистам', 'Give it to journalists'),
    title: T('Всё всплыло', 'It all surfaced'),
    text: T(`Видео разлетается за сутки. Ролик с номером К417ВО смотрят миллионы, и пока местные чиновники ищут слова, прокуратура всё равно вынуждена действовать.

Рустаму приносят публичные извинения. Он смотрит их по телевизору в гараже и молчит. Потом выключает звук.`,
    `The video spreads within a day. The clip with plate K417BO gets millions of views, and while local officials look for words, the prosecutor has to act anyway.

Rustam receives public apologies. He watches them on the garage TV in silence. Then he turns the sound off.`), shot: 'garage' },
  quiet: {
    btn: T('Прийти к Дмитрию лично', 'Go to Dmitry in person'),
    title: T('Разговор без свидетелей', 'A talk without witnesses'),
    text: T(`Дмитрий ждёт на веранде и выглядит очень усталым. Он выслушивает всё и впервые за месяц говорит правду.

Через неделю он сам идёт в прокуратуру. Отец не успевает его остановить. Надя не прощает, но говорит: «Это был его выбор».`,
    `Dmitry waits on the porch and looks very tired. He hears everything out and, for the first time in a month, tells the truth.

A week later he walks into the prosecutor's office himself. His father is too late to stop him. Nadya does not forgive, but says: "It was his choice."`), shot: 'garage' },
};

CASES.push({ id: 'hit', no: 3, year: 2009, title: T('Чужой номер', 'The Wrong Plate'), short: T('Курьера сбили, а виноватым назначили другого', 'A courier was run down and the wrong man took the blame'),
  from: T('Посылка №3 · от Нади Беловой', 'Parcel no. 3 · from Nadya Belova'), letter: LETTER_HIT, phones: PHONES_HIT, endings: ENDINGS_HIT,
  start: ['nadya', 'pasha', 'rustam', 'mostovaya', 'nov12', 'hitrun'], num: '1112', board: T('Дело №1112 · Павел Белов', 'Case #1112 · Pavel Belov'),
  final: { title: T('Виновный найден', 'The culprit is found'), text: T('За рулём чёрного «Ровера» сидел Дмитрий Сидоров, сын депутата. Таксиста назначили виноватым, потому что так было удобно. Теперь у вас есть всё: номер, голоса, звонки и гараж.', 'Dmitry Sidorov, the deputy\'s son, was behind the wheel of the black Rover. The taxi driver was made the culprit because it was convenient. Now you have everything: the plate, the voices, the calls and the garage.'), shot: 'road' } });

ACH.push(
  { id: 'hit_end_police', t: T('Номер прочитали', 'They read the plate'), d: T('Дело №3: концовка «Дело пересмотрено»', 'Case 3: ending "Reopened"') },
  { id: 'hit_end_press', t: T('Всё всплыло', 'It all surfaced'), d: T('Дело №3: концовка «Журналисты»', 'Case 3: ending "Journalists"') },
  { id: 'hit_end_quiet', t: T('Разговор на веранде', 'Talk on the porch'), d: T('Дело №3: концовка «Лично»', 'Case 3: ending "In person"') },
  { id: 'talk', t: T('Следователь', 'Investigator'), d: T('Провести допрос без потери терпения свидетеля', 'Finish an interview without the witness leaving') },
  { id: 'video', t: T('Стоп-кадр', 'Freeze frame'), d: T('Найти нужный кадр на видео', 'Find the right frame in a video') },
);
