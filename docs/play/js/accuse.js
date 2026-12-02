// Обвинение: перед финалом дела нужно назвать виновного. Ложные подозреваемые отвечают за себя.
'use strict';
const SUSPECTS = {
  radio: [
    { id: 'r_kalinin', name: T('Аркадий Калинин', 'Arkady Kalinin'), role: T('владелец станции', 'station owner'), guilty: 1, why: T('Это он украл рекламные деньги, вызвал «Шарфа» и забрал папку на вокзале.', 'He stole the ad money, summoned "Scarf" and took the folder at the station.') },
    { id: 'r_vera', name: T('Вера Лисица', 'Vera Lisitsa'), role: T('продюсер эфира', 'show producer'), why: T('Вера сообщила время поезда, но её шантажировали. Она не организатор.', 'Vera passed on the train time, but she was blackmailed. She is not the organiser.') },
    { id: 'r_gleb', name: T('Глеб', 'Gleb'), role: T('слушатель №0715', 'listener #0715'), why: T('Глеб только снимал и слушал. Это он сохранил снимки той ночи.', 'Gleb only filmed and listened. He is the one who saved the photos of that night.') },
  ],
  hit: [
    { id: 'sus_rustam', name: T('Рустам Гайфуллин', 'Rustam Gaifullin'), role: T('таксист', 'taxi driver'), why: T('Чек терминала подтверждает: в 23:37 он был на вокзале.', 'The terminal receipt confirms he was at the station at 23:37.') },
    { id: 'sus_dmitry', name: T('Дмитрий Сидоров', 'Dmitry Sidorov'), role: T('студент, сын депутата', 'student, deputy\'s son'), guilty: 1, why: T('Его «Ровер» К417ВО на видео с шлема, а голос на аудио.', 'His Rover K417BO is on the helmet video and his voice on the audio.') },
    { id: 'sus_egor', name: T('Егор', 'Egor'), role: T('друг Дмитрия', 'Dmitry\'s friend'), why: T('Егор сидел рядом и пытался остановить Диму. Он свидетель, а не водитель.', 'Egor sat beside him and tried to stop Dima. A witness, not the driver.') },
  ],
  fund: [
    { id: 'sus_anton', name: T('Антон Миров', 'Anton Mirov'), role: T('бухгалтер', 'accountant'), why: T('Антон вёл вторую бухгалтерию под давлением и сохранил копию. Он вор только для следствия.', 'Anton kept the second set of books under pressure and saved a copy. A thief only to the investigator.') },
    { id: 'sus_valery', name: T('Валерий Соколов', 'Valery Sokolov'), role: T('директор фонда', 'fund director'), guilty: 1, why: T('Офшорный счёт, чемодан и фальшивые цифры — всё это его.', 'The offshore account, the suitcase and the fake figures are all his.') },
    { id: 'sus_alex', name: T('Лёша Зайцев', 'Lyosha Zaitsev'), role: T('водитель', 'driver'), why: T('Лёша возил чемодан по приказу, но ушёл и принёс телефон сам.', 'Lyosha drove the suitcase on orders, but quit and brought his phone himself.') },
  ],
};
function accuse() {
  const list = SUSPECTS[CASE.id]; if (!list || C.accused) return choice();
  const el = $('#ending'); el.innerHTML = '';
  const inn = h('div', 'in'); inn.style.cssText = 'flex-direction:column;align-items:center;gap:22px;justify-content:center';
  const r = h('div', 'acc', `<h2>${t('Кто виноват?', 'Who is guilty?')}</h2><div class="txt" style="text-align:center">${t('Выбери человека, которого ты обвинишь. Ошибка стоит доверия, но разговор можно продолжить.', 'Pick the person you accuse. A mistake costs trust, but the talk can go on.')}</div>`);
  const row = h('div', 'accrow'); const msg = h('div', 'tnote', ''); msg.style.minHeight = '48px'; msg.style.maxWidth = '640px';
  list.forEach(s => {
    const c = h('div', 'sus'); const pc = PORTRAIT.render(s.id); if (pc) c.appendChild(pc);
    c.appendChild(h('b', '', esc(L(s.name)))); c.appendChild(h('span', '', esc(L(s.role))));
    c.onclick = () => {
      SND.fx.click();
      if (s.guilty) { C.accused = 1; save(); if (!C.miss) ach('sharp'); msg.textContent = L(s.why); setTimeout(choice, 1700); }
      else { C.miss = (C.miss || 0) + 1; save(); SND.fx.bad(); msg.textContent = L(s.why); c.classList.add('no'); }
    };
    row.appendChild(c);
  });
  r.append(row, msg); inn.appendChild(r); el.appendChild(inn); show('ending');
}
ACH.push({ id: 'sharp', t: T('Верный глаз', 'Sharp eye'), d: T('Назвать виновного с первой попытки', 'Name the culprit on the first try') });
