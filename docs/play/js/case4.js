// Дело №4 «Золотой фонд». Все люди, места и устройства вымышлены.
'use strict';
Object.assign(WORDS, {
  oleg: { cat: 'who', t: T('Олег Тихонов', 'Oleg Tikhonov') },
  anton: { cat: 'who', t: T('Антон', 'Anton') },
  irina: { cat: 'who', t: T('Ирина', 'Irina') },
  valery: { cat: 'who', t: T('Валерий Соколов', 'Valery Sokolov') },
  alex: { cat: 'who', t: T('водитель Лёша', 'driver Lyosha') },
  fund: { cat: 'where', t: T('«Золотой фонд»', '"Golden Fund"') },
  bank: { cat: 'where', t: T('банк «Альфин»', 'Alfin bank') },
  dacha: { cat: 'where', t: T('дача', 'the dacha') },
  airport: { cat: 'where', t: T('аэропорт', 'the airport') },
  may12: { cat: 'when', t: T('май 2012', 'May 2012') },
  fri18: { cat: 'when', t: T('пятница, 18:00', 'Friday, 18:00') },
  t0230: { cat: 'when', t: T('02:30', '02:30') },
  twobooks: { cat: 'what', t: T('две бухгалтерии', 'two sets of books') },
  offshore: { cat: 'what', t: T('офшорный счёт', 'the offshore account') },
  savings: { cat: 'what', t: T('сбережения вкладчиков', "depositors' savings") },
  backup: { cat: 'what', t: T('резервная копия', 'the backup copy') },
  case7: { cat: 'what', t: T('чемодан с наличными', 'the suitcase of cash') },
});

const LETTER_FUND = T(
  `Добрый вечер.

Меня зовут Олег Тихонов, я бывший учитель физики. Три года назад я отнёс в «Золотой фонд» все свои сбережения и сбережения сестры, четыреста тысяч. В мае фонд закрылся за одну ночь. Деньги пропали.

Бухгалтера Антона Мирова все назвали вором. Он исчез в ту же ночь, жена его не нашла. Следователь сказал: «Дело ясное».

Но я помню Антона. Он единственный в офисе здоровался с вкладчиками по именам. Мне кажется, он не вор.

Его жена Ирина отдала мне ноутбук Антона и два телефона. Пароль она знает только по шуткам: «Золото плюс год вывески».

Помогите, пожалуйста. Мне больше некого просить.

— О. Тихонов`,
  `Good evening.

My name is Oleg Tikhonov, a retired physics teacher. Three years ago I put all my savings and my sister's, four hundred thousand, into "Golden Fund". In May the fund closed overnight. The money was gone.

Everybody called the accountant, Anton Mirov, a thief. He vanished the same night and his wife could not find him. The investigator said: "It is a clear case."

But I remember Anton. He was the only one in the office who greeted depositors by name. I do not think he is a thief.

His wife Irina gave me Anton's laptop and two phones. She only knows the password through jokes: "Gold plus the year of the sign".

Please help. I have nobody else to ask.

— O. Tikhonov`);

const PHONES_FUND = [
  {
    id: 'f_lap', lt: ['02:10', T('сб, 19 мая', 'Sat, May 19')], model: 'laptop', modelName: 'Kestrel 15', year: 2012,
    title: T('Ноутбук Антона', "Anton's laptop"), owner: T('Антон Миров, главный бухгалтер', 'Anton Mirov, chief accountant'),
    note: T('Строгий серый ноутбук. Вход по паролю.', 'A sober grey laptop. Password login.'),
    lock: { type: 'pass', code: 'gold2007', alt: ['Gold2007', 'GOLD2007', 'золото2007'], hint: T('Золото по-английски и год, когда повесили вывеску фонда: gold2007.', 'Gold in English plus the year the fund sign went up: gold2007.') },
    items: [
      { id: 'f_mail', app: 'mail', puzzle: 'hex', contact: T('Почта: удалённые', 'Mail: deleted'), gain: ['valery', 'twobooks', 'offshore'],
        msgs: [
          { s: 1, me: 0, tm: '12.05 10:01', t: T('Соколов: Антон, зайди. Нужно показать банку другие цифры. Те, что надо.', 'Sokolov: Anton, come in. We need to show the bank different numbers. The right ones.') },
          { s: 2, me: 1, tm: '12.05 10:40', t: T('Это вторая бухгалтерия. Я вёл её три года и не буду её подписывать.', 'That is the second set of books. I kept it for three years and I won\'t sign it.'), bad: 1 },
          { s: 3, me: 0, tm: '14.05 09:15', t: T('Соколов: Вкладчикам выплачиваем из новых вкладов. Так и работаем. Не усложняй.', 'Sokolov: Depositors are paid from new deposits. That is how we work. Don\'t make it complicated.') },
          { s: 4, me: 1, tm: '17.05 23:10', t: T('Я скопировал обе бухгалтерии. Офшорный счёт на Кипре, там четыре миллиона.', 'I copied both sets of books. The offshore account in Cyprus holds four million.'), bad: 1 },
          { s: 5, me: 0, tm: '18.05 17:30', t: T('Соколов: Сегодня вечером закрываем фонд. Останься, поможешь с бумагами.', 'Sokolov: We close the fund tonight. Stay and help with the papers.') },
        ] },
      { id: 'f_book', app: 'files', puzzle: 'strips', scene: 'ledger', stamp: '17.05.2012 22:48', name: 'FILE0001.JPG', gain: ['savings'],
        cap: T('Страница второй бухгалтерии: поступления вкладчиков идут напрямую на офшорный счёт, минуя банк.', 'A page of the second set of books: depositors\' money goes straight to the offshore account, bypassing the bank.') },
    ],
    board: {
      parts: [T('Антон вёл ', 'Anton kept '), { b: 'twobooks', c: 'what' }, T(' по просьбе ', ' at the request of '), { b: 'valery', c: 'who' }, T(' и узнал про ', ' and found out about '), { b: 'offshore', c: 'what' }, T(' со ', ' holding '), { b: 'savings', c: 'what' }, T('.', '.')],
      hint: T('Удалённые письма и страница бухгалтерии.', 'The deleted emails and the page of the books.'),
    },
    after: T(`Ирина звонит: «Он прятал второй телефон. В обычном лежала только жизнь, а в этом, наверное, правда».

Рабочий смартфон приходит вместе с запиской «Рисунок — цифра 7».`, `Irina calls: "He hid a second phone. His normal one held only his life, this one probably holds the truth."

The work smartphone arrives with a note: "The pattern is a number seven."`),
  },
  {
    id: 'f_phone', lt: ['18:02', T('пт, 18 мая', 'Fri, May 18')], model: 'smart', modelName: 'Nimbus 8', year: 2012,
    title: T('Рабочий смартфон Антона', "Anton's work smartphone"), owner: T('Антон Миров', 'Anton Mirov'),
    note: T('Чехол в пыли, на корпусе потёртость от кармана.', 'A dusty case, pocket wear on the body.'),
    lock: { type: 'pattern', code: '01258', hint: T('«Семёрка»: слева направо по верху (0, 1, 2), затем вниз по правому краю (5, 8).', 'A "seven": left to right along the top (0, 1, 2), then down the right edge (5, 8).') },
    wallpaper: 'rain',
    items: [
      { id: 'f_calls', app: 'calls', puzzle: 'timeline', name: T('Журнал звонков 18.05', 'Call log, 18 May'), gain: ['fri18', 'alex'],
        calls: [
          { time: '18:05', dur: '1:10', who: T('Соколов', 'Sokolov'), note: T('Соколов: «Фонд закрывается сегодня. Ты остаёшься».', 'Sokolov: "The fund closes today. You are staying."') },
          { time: '19:40', dur: '0:35', who: T('Ирина', 'Irina'), note: T('Антон: «Задерживаюсь. Не жди».', 'Anton: "Working late. Don\'t wait."') },
          { time: '22:12', dur: '2:00', who: T('Лёша (водитель)', 'Lyosha (driver)'), note: T('Лёша: «Валерий Петрович велел везти чемодан в аэропорт».', 'Lyosha: "Valery Petrovich ordered me to take the suitcase to the airport."') },
          { time: '23:55', dur: '0:50', who: T('Неизвестный номер', 'Unknown number'), note: T('Антон: «Я передам копию. Только не по телефону».', 'Anton: "I will hand over the copy. Just not by phone."') },
          { time: '02:30', dur: '0:15', who: T('Ирина (пропущенный)', 'Irina (missed)'), note: T('Она звонила дважды. Он не ответил.', 'She called twice. He did not answer.') },
        ] },
      { id: 'f_post', app: 'soc', puzzle: 'cipher', key: 7, name: T('Черновик письма следователю', 'Draft letter to the investigator'), gain: ['backup'],
        text: T('Копия обеих бухгалтерий лежит в банковской ячейке. Ключ в кармане детского пальто в шкафу. Фонд украл не я.', 'A copy of both sets of books is in a bank deposit box. The key is in the pocket of a child\'s coat in the wardrobe. I did not rob the fund.'),
        posts: [{ who: T('Антон Миров', 'Anton Mirov'), date: '18.05.2012', t: T('Копия обеих бухгалтерий лежит в банковской ячейке. Ключ в кармане детского пальто в шкафу. Фонд украл не я.', 'A copy of both sets of books is in a bank deposit box. The key is in the pocket of a child\'s coat in the wardrobe. I did not rob the fund.'), lk: T('черновик · не отправлен', 'draft · not sent') }] },
    ],
    board: {
      parts: [T('Вечером ', 'On '), { b: 'fri18', c: 'when' }, T(' Антон узнал, что водитель ', ', Anton learned that driver '), { b: 'alex', c: 'who' }, T(' везёт ', ' was taking '), { b: 'case7', c: 'what' }, T(', и оставил ', ', and he left '), { b: 'backup', c: 'what' }, T(' в ячейке.', ' in the deposit box.')],
      hint: T('Журнал звонков и зашифрованный черновик.', 'The call log and the encrypted draft.'),
    },
    after: T(`Ирина находит в шкафу пальто дочери, а в кармане — маленький ключ с номером. «Это от ячейки. Но в какой банк?»`, `Irina finds her daughter's coat in the wardrobe and a small numbered key in the pocket. "That is for a deposit box. But which bank?"`),
  },
  {
    id: 'f_usb', model: 'usb', modelName: 'USB 8 GB', year: 2012,
    title: T('Флешка из банка', 'The bank flash drive'), owner: T('Сотрудница банка «Альфин»', 'Alfin bank employee'),
    note: T('Служебная флешка, найденная у кассира банка. Файловая таблица стёрта.', 'A work drive found with a bank teller. The file table is wiped.'),
    lock: { type: 'none' },
    items: [
      { id: 'f_sig', app: 'files', puzzle: 'sig', name: T('Удалённые файлы', 'Deleted files'), gain: ['bank'],
        files: [{ name: 'FILE0001', ext: 'JPG', size: '300 KB' }, { name: 'FILE0002', ext: 'MP3', size: '3.4 MB', tail: '00 00 00 00 0F 76' }, { name: 'FILE0003', ext: 'PDF', size: '70 KB', tail: '2D 31 2E 34 0A 25' }, { name: 'FILE0004', ext: 'TXT', size: '1 KB', tail: 'D0 B0 D0 BB D0 B8' }, { name: 'FILE0005', ext: 'ZIP', size: '2.0 MB', tail: '14 00 06 00 08 00' }],
        text: T('Журнал ячеек: №112 арендована А. Мировым 17.05 на имя дочери. Доступ только с ключом и копией паспорта.', 'The box log: no. 112 was rented by A. Mirov on 17.05 in his daughter\'s name. Access only with the key and a copy of the passport.') },
      { id: 'f_talk', app: 'chat', puzzle: 'talk', name: T('Беседа с кассиром', 'Conversation with the teller'), gain: ['dacha'],
        talk: {
          who: T('кассир Марина', 'teller Marina'), patience: 5,
          open: T('Марина волнуется: банк просил её не говорить с посторонними.', 'Marina is nervous: the bank asked her not to talk to outsiders.'),
          q: [
            { ask: T('Кто арендовал ячейку 112?', 'Who rented box 112?'), ans: T('Мужчина с тихим голосом, с ребёнком. Назвался Антоном.', 'A quiet man with a child. He said his name was Anton.'), key: 1 },
            { ask: T('Приходил ли после этого кто-то ещё?', 'Did anyone else come after that?'), ans: T('Да, водитель с чемоданом. Просил открыть ячейку «по поручению Соколова», но ключа у него не было.', 'Yes, a driver with a suitcase. He asked to open the box "on behalf of Sokolov", but he had no key.'), key: 1 },
            { ask: T('Антон казался напуганным?', 'Did Anton seem scared?'), ans: T('Он всё время оглядывался и шептал дочери, что «скоро будем дома».', 'He kept looking around and whispering to his daughter that they would "be home soon".') },
            { ask: T('Куда уехал Антон после банка?', 'Where did Anton go after the bank?'), ans: T('Сказал таксисту «на дачу, к Мариной тёте». Я запомнила, потому что это моя тётя.', 'He told the taxi "to the dacha, to Marina\'s aunt". I remember because that\'s my aunt.'), key: 1 },
            { ask: T('Банк связан с Соколовым?', 'Is the bank connected to Sokolov?'), ans: T('Он наш самый крупный клиент. Вот почему мне велели молчать.', 'He is our biggest client. That is why I was told to stay quiet.') },
            { ask: T('Вы видели камеры на улице?', 'Did you see the street cameras?'), ans: T('Камеры есть, но мне их не показывали.', 'There are cameras, but they were not shown to me.') },
          ],
        } },
    ],
    board: {
      parts: [T('Антон оставил в ячейке ', 'Anton left in the box '), { b: 'backup', c: 'what' }, T(' банка ', ' of bank '), { b: 'bank', c: 'where' }, T(' и уехал на ', ' and went to the '), { b: 'dacha', c: 'where' }, T('.', '.')],
      hint: T('Журнал ячеек и разговор с кассиром.', 'The box log and the talk with the teller.'),
    },
    after: T(`Теперь известно, где он: тётя кассира, дача за городом. Но сначала нужно понять, кто ещё за ним охотится. Из банка присылают запись с камеры.`, `Now it is clear where he is: the teller's aunt, a dacha outside town. But first you must learn who else is hunting him. The bank sends a camera recording.`),
  },
  {
    id: 'f_sd', model: 'sd', modelName: 'SD 4 GB', year: 2012,
    title: T('Карта камеры банка', 'Bank camera card'), owner: T('Камера у входа в банк', 'The camera at the bank entrance'),
    note: T('Карта памяти из уличной камеры. Часть записей повреждена.', 'A memory card from a street camera. Some recordings are damaged.'),
    lock: { type: 'none' },
    items: [
      { id: 'f_video', app: 'vid', puzzle: 'video', name: 'CAM02_0518.AVI', gain: ['case7'],
        video: { scene: 'backdoor', frames: 24, at: 9, plate: 'А 777 МР', time: '18.05.2012 23:05' },
        cap: T('Чёрный джип Соколова у чёрного хода банка. В 23:05 из багажника достают чемодан: А 777 МР.', 'Sokolov\'s black SUV at the bank\'s back door. At 23:05 a suitcase is taken from the trunk: A 777 MR.') },
      { id: 'f_air', app: 'rec', puzzle: 'audio', name: 'CAM02_0518.WAV', len: '0:30', band: [300, 1600], gain: ['t0230'],
        lines: [T('(шаги по гравию)', '(footsteps on gravel)'), T('— Валерий Петрович, он сказал, что ячейка пустая.', '"Valery Petrovich, he said the box is empty."'), T('— Значит, всё у него. Найдите его до аэропорта.', '"Then he has it all. Find him before the airport."'), T('(хлопнула дверь машины)', '(a car door slams)')] },
    ],
    board: {
      parts: [T('У банка ', 'At the bank, '), { b: 'valery', c: 'who' }, T(' ждал с ', ' waited with '), { b: 'case7', c: 'what' }, T(' и требовал найти Антона к ', ' and demanded to find Anton by '), { b: 't0230', c: 'when' }, T('.', '.')],
      hint: T('Видео с камеры и звук.', 'The camera video and its audio.'),
    },
    after: T(`Остался телефон водителя Лёши, он принесёт его сам, когда решится. Код — дата его свадьбы.`, `Only the driver Lyosha's phone is left; he will bring it himself once he decides to. The code is his wedding date.`),
  },
  {
    id: 'f_drv', lt: ['23:20', T('пт, 18 мая', 'Fri, May 18')], model: 'bar', modelName: 'Basalt 100', year: 2012,
    title: T('Телефон Лёши', "Lyosha's phone"), owner: T('Алексей Зайцев, водитель', 'Alexey Zaitsev, driver'),
    note: T('Кнопочный, с брелком в виде руля. Заметки на обороте: «Свадьба 06.08».', 'A keypad phone with a steering-wheel charm. A note on the back: "Wedding 06.08".'),
    lock: { type: 'pin', code: '0608', hint: T('Дата свадьбы: 6 августа, 0608.', 'The wedding date: August 6, 0608.') },
    wallpaper: 'lcd',
    items: [
      { id: 'f_msg', app: 'msg', puzzle: 'hex', contact: T('Соколов', 'Sokolov'), gain: ['airport'],
        msgs: [
          { s: 1, me: 0, tm: '18.05 21:00', t: T('Соколов: Заедь за чемоданом к банку, потом в аэропорт. Рейс в 04:10.', 'Sokolov: Pick up the suitcase at the bank, then the airport. Flight at 04:10.') },
          { s: 2, me: 1, tm: '18.05 23:08', t: T('Ячейка пустая. Мирова уже не было.', 'The box is empty. Mirov was gone.'), bad: 1 },
          { s: 3, me: 0, tm: '18.05 23:20', t: T('Соколов: Тогда ищи его. Если найдёшь, сразу звони мне.', 'Sokolov: Then find him. When you do, call me at once.'), bad: 1 },
          { s: 4, me: 1, tm: '19.05 01:40', t: T('Я не буду этого делать. Я ухожу.', 'I won\'t do that. I am quitting.') },
        ] },
      { id: 'f_map', app: 'gal', puzzle: 'exif', name: T('Снимки ночи 18.05 (GPS)', 'Night of 18.05 photos (GPS)'), gain: ['dacha', 'airport'],
        places: [{ id: 'bank', x: 290, y: 170, name: T('Банк «Альфин»', 'Alfin bank') }, { id: 'dacha', x: 140, y: 300, name: T('Дачный посёлок', 'Dacha village') },
          { id: 'airport', x: 500, y: 80, name: T('Аэропорт', 'Airport') }, { id: 'depot', x: 380, y: 380, name: T('Автобаза', 'Depot') }, { id: 'market', x: 90, y: 110, name: T('Рынок', 'Market') }],
        photos: [
          { id: 'p1', file: 'IMG_0301.JPG', date: '18.05.2012 23:05:41', gps: '59.4301 N, 32.0521 E', at: 'bank', scene: 'backdoor', cam: 'Lumen DC-50', desc: T('Чёрный ход банка. Соколов у джипа.', 'The back door of the bank. Sokolov by the SUV.') },
          { id: 'p2', file: 'IMG_0303.JPG', date: '19.05.2012 02:10:10', gps: '59.4100 N, 32.0102 E', at: 'dacha', scene: 'rivercar', cam: 'Lumen DC-50', desc: T('Дачная дорога. Серая «Лада» Антона у реки.', "A dacha road. Anton's grey Lada by the river.") },
          { id: 'p3', file: 'IMG_0307.JPG', date: '19.05.2012 03:50:00', gps: '59.4480 N, 32.0900 E', at: 'airport', scene: 'platform', cam: 'Lumen DC-50', desc: T('Аэропорт. Соколов с чемоданом у стойки регистрации.', 'The airport. Sokolov with a suitcase at the check-in desk.') },
        ] },
    ],
    board: {
      parts: [T('Лёша видел, как ', 'Lyosha saw '), { b: 'valery', c: 'who' }, T(' ехал в ', ' heading to the '), { b: 'airport', c: 'where' }, T(', а Антон прятался на ', ' while Anton hid at the '), { b: 'dacha', c: 'where' }, T('.', '.')],
      hint: T('Сообщения Соколова и координаты снимков.', "Sokolov's texts and the photo coordinates."),
    },
    after: T(`Всё сходится. Антон не вор, он свидетель, и у него есть копия. Вы звоните Тихонову: «Я знаю, где он. И чем всё закончится, решать вам».`, `Everything fits. Anton is not a thief but a witness, and he has the copy. You phone Tikhonov: "I know where he is. And how this ends is up to you."`),
  },
];

const ENDINGS_FUND = {
  police: {
    btn: T('Передать копию следователю', 'Give the copy to the investigator'),
    title: T('Деньги вернулись', 'The money comes back'),
    text: T(`Копия бухгалтерий и запись банка уходят в прокуратуру. Соколова задерживают в аэропорту, на борту самолёта. Офшорный счёт арестован.

Через год вкладчикам возвращают шестьдесят процентов. Тихонов получает письмо с суммой и долго смотрит на цифры. Рядом лежит открытка от Антона: «Спасибо, что помнили моё имя».`,
    `The copy of the books and the bank footage go to the prosecutor. Sokolov is detained at the airport, aboard the plane. The offshore account is frozen.

A year later depositors get sixty percent back. Tikhonov receives a letter with the sum and stares at the figures for a long time. Beside it lies a card from Anton: "Thank you for remembering my name."`), shot: 'platform' },
  press: {
    btn: T('Опубликовать всё и сразу', 'Publish everything at once'),
    title: T('Фонд раскрыт', 'The fund exposed'),
    text: T(`Публикация выходит утром. К обеду Соколов пытается улететь, но его не выпускают. Вкладчики пикетируют фонд, и всё становится слишком громким, чтобы замять.

Антона находят целым и невредимым. Он дрожит, но улыбается: «Я не вор».`,
    `The story runs in the morning. By lunch Sokolov tries to fly out but is not let through. Depositors picket the fund and everything gets too loud to hush up.

Anton is found safe and sound. He trembles but smiles: "I am not a thief."`), shot: 'backdoor' },
  dacha: {
    btn: T('Поехать к Антону на дачу', 'Drive to Anton at the dacha'),
    title: T('Свидетель', 'The witness'),
    text: T(`Антон сидит на веранде и не удивляется вам. Он давно ждал, что кто-то придёт не с угрозой, а с вопросами.

Вы вместе едете в прокуратуру. Копии бухгалтерий он держит двумя руками, как ребёнка.`,
    `Anton sits on the porch and is not surprised to see you. He has long waited for someone to come not with threats but with questions.

You ride to the prosecutor together. He holds the copies of the books with both hands, like a child.`), shot: 'rivercar' },
};

CASES.push({ id: 'fund', no: 4, year: 2012, title: T('Золотой фонд', 'Golden Fund'), short: T('Бухгалтер исчез, а деньги вкладчиков пропали', 'The accountant vanished along with the depositors\' savings'),
  from: T('Посылка №4 · от Олега Тихонова', 'Parcel no. 4 · from Oleg Tikhonov'), letter: LETTER_FUND, phones: PHONES_FUND, endings: ENDINGS_FUND,
  start: ['oleg', 'anton', 'irina', 'fund', 'may12', 'savings'], num: '1805', board: T('Дело №1805 · Антон Миров', 'Case #1805 · Anton Mirov'),
  final: { title: T('Вор не Антон', 'Not Anton'), text: T('Фонд обокрал не бухгалтер, а директор Соколов: вторая бухгалтерия, офшорный счёт и чемодан в аэропорт. Антон спрятал копию и уехал, потому что знал, что его самого сделают виноватым.', 'It was not the accountant who robbed the fund but its director, Sokolov: the second set of books, the offshore account and the suitcase to the airport. Anton hid the copy and left because he knew he would be made the culprit.'), shot: 'platform' } });

ACH.push(
  { id: 'fund_end_police', t: T('Шестьдесят процентов', 'Sixty percent'), d: T('Дело №4: концовка «Деньги вернулись»', 'Case 4: ending "The money comes back"') },
  { id: 'fund_end_press', t: T('Фонд раскрыт', 'Fund exposed'), d: T('Дело №4: концовка «Публикация»', 'Case 4: ending "Publication"') },
  { id: 'fund_end_dacha', t: T('Свидетель', 'The witness'), d: T('Дело №4: концовка «Дача»', 'Case 4: ending "The dacha"') },
);
