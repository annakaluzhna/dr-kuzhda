(() => {
  'use strict';

  /* ============ Утиліти ============ */
  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&', '<': '<', '>': '>', '"': '"' }[c]));
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ============ ДАНІ ============ */
  const TEL = 'tel:+380679411279';
  const CERT_BASE = 'assets/images/';

  const ICONS = {
    knee:     '<path d="M9 3v6c0 2-1 3-1 5v7M15 3v5c0 2 1 3 1 5v8"/><circle cx="12" cy="12" r="3.2"/>',
    ligament: '<path d="M7 4c0 5 10 6 10 11v5M17 4c0 5-10 6-10 11v5"/><path d="M5 4h4M15 4h4M5 20h4M15 20h4"/>',
    shoulder: '<circle cx="15" cy="8" r="3.5"/><path d="M4 21c0-6 3-9 7-9l1.5-.5M10 21v-5"/><path d="M18 12c2 1 3 3 3 6"/>',
    bone:     '<path d="M6 4a2.2 2.2 0 1 0-2 3l11 11a2.2 2.2 0 1 0 3 2 2.2 2.2 0 1 0 2-3L8 6a2.2 2.2 0 0 0-2-2z"/><path d="M10 10l2 2M13 7l2 2"/>',
    implant:  '<circle cx="9" cy="6" r="3.2"/><path d="M11.5 8.5L17 14l-2 2-5.5-5.5M15 16l4 4M5 21c0-3 1.5-5 3.5-6"/>',
    syringe:  '<path d="M14 4l6 6M15.5 5.5l-8 8-3 5 1.5 1.5 5-3 8-8M11 9l4 4M4 20l-1.5 1.5"/>',
    spine:    '<path d="M12 3v18M9 6h6M8 10h8M8 14h8M9 18h6"/>',
    consult:  '<path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6M9 16h4"/>'
  };
  const icon = (key, size = 26) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[key]}</svg>`;

  const DIRECTIONS = [
    { title: 'Консультації та діагностика', icon: 'consult', cats: ['cons'],
      text: 'Первинний та повторний огляд, аналіз рентгену і МРТ, складання плану лікування та післяопераційний контроль.',
      facts: [['Формат', 'Очний огляд'], ['Локації', '3 міста']] },
    { title: 'Лікування переломів, вивихів і гіпсування', icon: 'bone', cats: ['trauma'],
      text: 'Консервативне лікування переломів, вивихів і розтягнень, репозиція уламків, накладання гіпсових та полімерних пов\'язок.',
      facts: [['Фіксація', 'Гіпс / полімер'], ['Травми', 'Гострі та давні']] },
    { title: 'Оперативне лікування переломів та остеосинтез', icon: 'bone', cats: ['trauma', 'surgery'],
      text: 'Операції при переломах зі встановленням пластин, штифтів, гвинтів та металоконструкцій (металоостеосинтез).',
      facts: [['Метод', 'Пластини / штифти'], ['Операція', 'м. Яворів']] },
    { title: 'Ендопротезування (заміна) суглобів', icon: 'implant', cats: ['joints', 'surgery'],
      text: 'Хірургічна заміна кульшового та колінного суглобів за показаннями при вираженому артрозі або складних пошкодженнях.',
      facts: [['Суглоби', 'Кульшовий / колінний'], ['Операція', 'м. Яворів']] },
    { title: 'Захворювання суглобів і хребта', icon: 'spine', cats: ['joints', 'cons'],
      text: 'Лікування артритів, артрозів, остеохондрозу та гриж міжхребцевих дисків: консервативна терапія, зняття болю, реабілітація.',
      facts: [['Напрямок', 'Суглоби та хребет'], ['Підхід', 'Індивідуальний']] },
    { title: 'Ортопедичні патології стоп і постави', icon: 'ligament', cats: ['ortho', 'cons'],
      text: 'Діагностика та лікування деформацій стоп (плоскостопість, вальгусна та варусна деформації) і порушень постави.',
      facts: [['Стопи', 'Плоскостопість / вальгус'], ['Постава', 'Корекція']] },
    { title: 'Внутрішньосуглобові ін\'єкції та блокади', icon: 'syringe', cats: ['cons', 'joints'],
      text: 'Лікувальні блокади при гострому болю, PRP-терапія та ін\'єкції гіалуронової кислоти при артрозі й тендинопатіях.',
      facts: [['Процедура', '20–30 хв'], ['Госпіталізація', 'Не потрібна']] },
    { title: 'Артроскопія коліна і плеча, пластика ПХЗ', icon: 'knee', cats: ['joints', 'trauma', 'surgery'],
      text: 'Малоінвазивне лікування розривів меніска, передньої хрестоподібної зв\'язки (ПХЗ) та ротаторної манжети плеча.',
      facts: [['Доступ', 'Проколи 5–8 мм'], ['Операція', 'м. Яворів']] }
  ];
  const DIRECTION_TABS = [
    ['all', 'Усі послуги'],
    ['trauma', 'Травми та остеосинтез'],
    ['joints', 'Суглоби і хребет'],
    ['ortho', 'Ортопедія'],
    ['surgery', 'Операції'],
    ['cons', 'Консультації та ін\'єкції']
  ];

  const COMPARE = [
    ['Розмір розрізу',        '2–3 проколи по 5–8 мм',              '8–15 см і більше'],
    ['Перебування в клініці', '1–2 дні, часто в день операції',     '4–7 днів'],
    ['Повернення до ходьби',  'У день операції або наступного дня', 'Через 2–4 дні'],
    ['Косметичний шрам',      'Майже непомітні точки',              'Помітний рубець']
  ];

  const REVIEWS = [
    { name: 'Андрій К.', place: 'Артроскопія меніска, м. Яворів', text: 'Після консультації мені чітко пояснили, що саме пошкоджено і чому потрібна операція. Наступного дня вже ходив, шви зняли за два тижні.' },
    { name: 'Ірина М.', place: 'Пластика ПХЗ, м. Львів', text: 'Боялася операції після розриву зв\'язки на тренуванні. Усе розписали по етапах, реабілітацію контролювали на кожному огляді.' },
    { name: 'Василь Р.', place: 'Біль у плечі, м. Судова Вишня', text: 'Обійшлося без операції: ін\'єкції та вправи. Було приємно, що лікар не пропонував зайвого й пояснив, коли операція справді потрібна.' }
  ];

  const PREP = {
    acute:   { name: 'Гостра травма / Перелом / Вивих',
               list: ['Рентген-знімки, якщо вже є (диск, плівка або фото)', 'Виписка з травмпункту чи інформація про накладений гіпс або шину (якщо зверталися)', 'Паспорт і РНОКПП', 'Перелік ліків, які приймаєте, та алергій', 'Зручний одяг, який легко зняти з травмованої ділянки'] },
    chronic: { name: 'Суглоби, хребет, стопи та постава',
               list: ['Рентген-знімки суглоба, хребта або стоп (якщо є)', 'МРТ чи КТ на диску з описом (якщо робили)', 'Попередні виписки та результати лікування', 'Нотатки: коли болить, що посилює біль', 'Список ліків та алергій (для проблем стоп — зручне повсякденне взуття)'] },
    surgery: { name: 'Операція, остеосинтез, протезування',
               list: ['Усі наявні рентген-знімки (якщо є), КТ або МРТ на диску й описи УЗД', 'Виписки з попередніх госпіталізацій', 'Загальні аналізи й ЕКГ, якщо вже є', 'Список постійних ліків, особливо розріджувачів крові', 'Не їжте, якщо планується госпіталізація в день звернення'] },
    control: { name: 'Контроль після операції або гіпсування',
               list: ['Виписка з операції або рекомендації після остеосинтезу / накладання гіпсу', 'Контрольні рентген-знімки (якщо є або призначали)', 'Протокол реабілітації, якщо видавали', 'Нотатки про біль, набряк і рухи в суглобі', 'Зручний одяг для огляду'] }
  };

  const LOCATIONS = [
    {
      city: 'Львів',
      name: 'м. Львів',
      address: 'вул. Личаківська, 31',
      days: 'Вівторок, четвер, субота',
      hours: '14:00–19:00',
      how: 'Поруч із перехрестям з вул. Димитрія Яреми, навпроти Військового госпіталю',
      mapQuery: 'Львів, вул. Личаківська, 31'
    },
    {
      city: 'Судова Вишня',
      name: 'м. Судова Вишня',
      address: 'пл. І. Франка, 10, прим. 1',
      days: 'Понеділок – п\'ятниця',
      hours: '08:00–12:00',
      how: 'Центр міста, площа Івана Франка (поруч із міською радою)',
      mapQuery: 'Судова Вишня, площа Івана Франка, 10'
    },
    {
      city: 'Яворів',
      name: 'м. Яворів (Центральна лікарня)',
      address: 'вул. Лозинського, 4',
      days: 'Понеділок, середа, п\'ятниця',
      hours: '13:00–20:00',
      how: 'Травматологічне відділення Яворівської центральної районної лікарні',
      mapQuery: 'Яворів, вул. Лозинського, 4'
    }
  ];

   const DOCS = [
  {
    "year": "2026",
    "title": "2026-2082-1028812-109052",
    "src": "assets/images/2026/2026-2082-1028812-109052.jpg"
  },
  {
    "year": "2026",
    "title": "2026-2082-1028827-184155",
    "src": "assets/images/2026/2026-2082-1028827-184155.jpg"
  },
  {
    "year": "2026",
    "title": "2026 07 11-04 58 20-ЮРІЙ-КУЖДА-Medpresso-modules-certification",
    "src": "assets/images/2026/2026_07_11-04_58_20-ЮРІЙ-КУЖДА-Medpresso-modules-certification.jpg"
  },
  {
    "year": "2026",
    "title": "25929 Кужда Юрій Тимофійович",
    "src": "assets/images/2026/25929_Кужда_Юрій_Тимофійович.jpg"
  },
  {
    "year": "2026",
    "title": "36401 ariymcorp@i.ua",
    "src": "assets/images/2026/36401_ariymcorp@i.ua.jpg"
  },
  {
    "year": "2026",
    "title": "certificate-100494",
    "src": "assets/images/2026/certificate-100494.jpg"
  },
  {
    "year": "2026",
    "title": "certificate-102713",
    "src": "assets/images/2026/certificate-102713.jpg"
  },
  {
    "year": "2026",
    "title": "certificate-103255",
    "src": "assets/images/2026/certificate-103255.jpg"
  },
  {
    "year": "2026",
    "title": "Сертифікат 2026-2128-1022534-102181 - 20.02.2026. (Учасник)",
    "src": "assets/images/2026/Кужда Юрій Тимофійович - Сертифікат 2026-2128-1022534-102181 - 20.02.2026. (Учасник).jpg"
  },
  {
    "year": "2026",
    "title": "Сертифікат 2026-2128-1026008-100540 - 09.04.2026. (НПК Слухач)",
    "src": "assets/images/2026/Кужда Юрій Тимофійович - Сертифікат 2026-2128-1026008-100540 - 09.04.2026. (НПК Слухач).jpg"
  },
  {
    "year": "2026",
    "title": "Сертифікат 2026-2163-1025583-101271 - 03.04.2026. (МК2 Учасник)",
    "src": "assets/images/2026/Кужда Юрій Тимофійович - Сертифікат 2026-2163-1025583-101271 - 03.04.2026. (МК2 Учасник).jpg"
  },
  {
    "year": "2026",
    "title": "сертифікат 19.03.2026",
    "src": "assets/images/2026/сертифікат 19.03.2026.jpg"
  },
  {
    "year": "2026",
    "title": "сертифікат 26.02.2026",
    "src": "assets/images/2026/сертифікат 26.02.2026.jpg"
  },
  {
    "year": "2025",
    "title": "Cертифікат PainControl – мистецтво контролювати біль (1)",
    "src": "assets/images/2025/Cертифікат PainControl – мистецтво контролювати біль (1).jpg"
  },
  {
    "year": "2025",
    "title": "Кужда Юріи Тимофіиович",
    "src": "assets/images/2025/Кужда Юріи Тимофіиович.jpg"
  },
  {
    "year": "2025",
    "title": "Кужда Юріи Тимофіиович2",
    "src": "assets/images/2025/Кужда Юріи Тимофіиович2.jpg"
  },
  {
    "year": "2025",
    "title": "Сертифікат 2025-2055-1010617-101500 - 3-6.09.2025 (НПК Слухач) (1)",
    "src": "assets/images/2025/Кужда Юрій Тимофійович - Сертифікат 2025-2055-1010617-101500 - 3-6.09.2025 (НПК Слухач) (1).jpg"
  },
  {
    "year": "2025",
    "title": "Сертифікат 2025-2055-1017662-100043 - 19.12.2025. (Учасник)",
    "src": "assets/images/2025/Кужда Юрій Тимофійович - Сертифікат 2025-2055-1017662-100043 - 19.12.2025. (Учасник).jpg"
  },
  {
    "year": "2025",
    "title": "Сертифікат 2025-2055-1017662-100043 - 19.12.2025. (Учасник1)",
    "src": "assets/images/2025/Кужда Юрій Тимофійович - Сертифікат 2025-2055-1017662-100043 - 19.12.2025. (Учасник1).jpg"
  },
  {
    "year": "2025",
    "title": "Сертифікат 2025-2128-1018742-111874 - 29.11.2025. (МК Учасник)",
    "src": "assets/images/2025/Кужда Юрій Тимофійович - Сертифікат 2025-2128-1018742-111874 - 29.11.2025. (МК Учасник).jpg"
  },
  {
    "year": "2025",
    "title": "Сертифікат 2025-2128-1018844-108028 - 28-29.11.2025 (НПК Слухач)",
    "src": "assets/images/2025/Кужда Юрій Тимофійович - Сертифікат 2025-2128-1018844-108028 - 28-29.11.2025 (НПК Слухач).jpg"
  },
  {
    "year": "2025",
    "title": "Сертифікат 2025-2163-1005736-100483 (МК1 учасник)",
    "src": "assets/images/2025/Кужда Юрій Тимофійович - Сертифікат 2025-2163-1005736-100483 (МК1 учасник).jpg"
  },
  {
    "year": "2025",
    "title": "Сертифікат 2025-2163-1005875-102111 - 25.02.2025. (МК1 учасник)",
    "src": "assets/images/2025/Кужда Юрій Тимофійович - Сертифікат 2025-2163-1005875-102111 - 25.02.2025. (МК1 учасник).jpg"
  },
  {
    "year": "2025",
    "title": "Сертифікат 2025-2163-1006012-100480 (НПК учасник)",
    "src": "assets/images/2025/Кужда Юрій Тимофійович - Сертифікат 2025-2163-1006012-100480 (НПК учасник).jpg"
  },
  {
    "year": "2025",
    "title": "Сертифікат 2025-2163-1017314-104409 - 25.11.2025. (МК Учасник)",
    "src": "assets/images/2025/Кужда Юрій Тимофійович - Сертифікат 2025-2163-1017314-104409 - 25.11.2025. (МК Учасник).jpg"
  },
  {
    "year": "2025",
    "title": "Сертифікат 2025-2163-1018049-102799 - 29.11.2025. (НПК Слухач)",
    "src": "assets/images/2025/Кужда Юрій Тимофійович - Сертифікат 2025-2163-1018049-102799 - 29.11.2025. (НПК Слухач).jpg"
  },
  {
    "year": "2025",
    "title": "Сертифікат 2025-2163-1018234-102791 - 29.11.2025. (МК Учасник)",
    "src": "assets/images/2025/Кужда Юрій Тимофійович - Сертифікат 2025-2163-1018234-102791 - 29.11.2025. (МК Учасник).jpg"
  },
  {
    "year": "2025",
    "title": "Сертифікат 2025-2163-1019067-100133 - 10.12.2025. (МК Учасник)",
    "src": "assets/images/2025/Кужда Юрій Тимофійович - Сертифікат 2025-2163-1019067-100133 - 10.12.2025. (МК Учасник).jpg"
  },
  {
    "year": "2025",
    "title": "Сертифікат 2025-2163-1019332-104268 - 09.12.2025. (МК Учасник)",
    "src": "assets/images/2025/Кужда Юрій Тимофійович - Сертифікат 2025-2163-1019332-104268 - 09.12.2025. (МК Учасник).jpg"
  },
  {
    "year": "2025",
    "title": "Сертифікат 2025-2163-1019632-102178 - 20.12.2025. (МК1 Учасник)",
    "src": "assets/images/2025/Кужда Юрій Тимофійович - Сертифікат 2025-2163-1019632-102178 - 20.12.2025. (МК1 Учасник).jpg"
  },
  {
    "year": "2025",
    "title": "Сертифікат 2025-2163-1019673-102709 - 20.12.2025. (НПК Слухач)",
    "src": "assets/images/2025/Кужда Юрій Тимофійович - Сертифікат 2025-2163-1019673-102709 - 20.12.2025. (НПК Слухач).jpg"
  },
  {
    "year": "2025",
    "title": "Кужда Юрій Тимофійович",
    "src": "assets/images/2025/Кужда Юрій Тимофійович.jpg"
  },
  {
    "year": "2025",
    "title": "Кужда Юрій Тимофійович 2025-2056-1017864-103061",
    "src": "assets/images/2025/Кужда Юрій Тимофійович_2025-2056-1017864-103061.jpg"
  },
  {
    "year": "2025",
    "title": "Кужда Юрій Тимофійович 2025-2134-1014799-100225",
    "src": "assets/images/2025/Кужда Юрій Тимофійович_2025-2134-1014799-100225.jpg"
  },
  {
    "year": "2024",
    "title": "IMG 9497",
    "src": "assets/images/2024/IMG_9497.jpg"
  },
  {
    "year": "2024",
    "title": "Сертифікат 2024-1037-3708233-100459 (НПК Учасник)",
    "src": "assets/images/2024/Кужда Юрій Тимофійович - Сертифікат 2024-1037-3708233-100459 (НПК Учасник).jpg"
  },
  {
    "year": "2024",
    "title": "Сертифікат 2024-1352-3703889-100419 (Учасник)",
    "src": "assets/images/2024/Кужда Юрій Тимофійович - Сертифікат 2024-1352-3703889-100419 (Учасник).jpg"
  },
  {
    "year": "2024",
    "title": "Сертифікат 2024-2055-1002917-100125 (МК Учасник)",
    "src": "assets/images/2024/Кужда Юрій Тимофійович - Сертифікат 2024-2055-1002917-100125 (МК Учасник).jpg"
  },
  {
    "year": "2024",
    "title": "Сертифікат 2024-2128-1001791-102282 (МК2 Учасник)",
    "src": "assets/images/2024/Кужда Юрій Тимофійович - Сертифікат 2024-2128-1001791-102282 (МК2 Учасник).jpg"
  },
  {
    "year": "2024",
    "title": "Сертифікат 2024-2128-1001792-102250 (МК3 Учасник)",
    "src": "assets/images/2024/Кужда Юрій Тимофійович - Сертифікат 2024-2128-1001792-102250 (МК3 Учасник).jpg"
  },
  {
    "year": "2024",
    "title": "Сертифікат 2024-2128-1001793-102004 (МК4 Учасник)",
    "src": "assets/images/2024/Кужда Юрій Тимофійович - Сертифікат 2024-2128-1001793-102004 (МК4 Учасник).jpg"
  },
  {
    "year": "2024",
    "title": "Сертифікат 2024-2128-1001794-102010 (МК5 Учасник)",
    "src": "assets/images/2024/Кужда Юрій Тимофійович - Сертифікат 2024-2128-1001794-102010 (МК5 Учасник).jpg"
  },
  {
    "year": "2024",
    "title": "Сертифікат 2024-2128-1001804-102307 (МК1 Учасник)",
    "src": "assets/images/2024/Кужда Юрій Тимофійович - Сертифікат 2024-2128-1001804-102307 (МК1 Учасник).jpg"
  },
  {
    "year": "2024",
    "title": "Сертифікат 2025-2055-1010617-101500 - 3-6.09.2025 (НПК Слухач)",
    "src": "assets/images/2024/Кужда Юрій Тимофійович - Сертифікат 2025-2055-1010617-101500 - 3-6.09.2025 (НПК Слухач).jpg"
  },
  {
    "year": "2024",
    "title": "2024-2134-1001098-100650",
    "src": "assets/images/2024/КУЖДА ЮРІЙ ТИМОФІЙОВИЧ_2024-2134-1001098-100650.jpg"
  },
  {
    "year": "2024",
    "title": "Кужда Юрій Тимофійович",
    "src": "assets/images/2024/Кужда_Юрій_Тимофійович.jpg"
  },
  {
    "year": "2023",
    "title": "Сертифікат 2023-1037-5502424-100841 (Учасник)",
    "src": "assets/images/2023/Кужда Юрій Тимофійович - Сертифікат 2023-1037-5502424-100841 (Учасник).jpg"
  },
  {
    "year": "2023",
    "title": "Сертифікат 2023-1037-5502515-100841 (Учасник МК)",
    "src": "assets/images/2023/Кужда Юрій Тимофійович - Сертифікат 2023-1037-5502515-100841 (Учасник МК).jpg"
  },
  {
    "year": "2023",
    "title": "Сертифікат 2023-1039-5502865-100190 (Учасник)",
    "src": "assets/images/2023/Кужда Юрій Тимофійович - Сертифікат 2023-1039-5502865-100190 (Учасник).jpg"
  },
  {
    "year": "2023",
    "title": "Сертифікат 2023-1053-5500933-101214 (Учасник)",
    "src": "assets/images/2023/Кужда Юрій Тимофійович - Сертифікат 2023-1053-5500933-101214 (Учасник).jpg"
  },
  {
    "year": "2023",
    "title": "Кужда-Юрій-Тимофійович-4-640B8B4EEFCD3-2023-03-10-21-55-59",
    "src": "assets/images/2023/Кужда-Юрій-Тимофійович-4-640B8B4EEFCD3-2023-03-10-21-55-59.jpg"
  },
  {
    "year": "2023",
    "title": "Кужда-Юрій-Тимофійович-5-6434233F29E43-2023-04-10-17-54-55",
    "src": "assets/images/2023/Кужда-Юрій-Тимофійович-5-6434233F29E43-2023-04-10-17-54-55.jpg"
  },
  {
    "year": "2023",
    "title": "Кужда-Юрій-Тимофійович-7-643FE734969EC-2023-04-19-16-05-56",
    "src": "assets/images/2023/Кужда-Юрій-Тимофійович-7-643FE734969EC-2023-04-19-16-05-56.jpg"
  },
  {
    "year": "2022",
    "title": "certificate-6377b5e5183d3-6377b5e5183d3",
    "src": "assets/images/2022/certificate-6377b5e5183d3-6377b5e5183d3.jpg"
  },
  {
    "year": "2022",
    "title": "certificate-6390c66c77c73",
    "src": "assets/images/2022/certificate-6390c66c77c73.jpg"
  },
  {
    "year": "2022",
    "title": "document-pdf (2)",
    "src": "assets/images/2022/document-pdf (2).jpg"
  },
  {
    "year": "2022",
    "title": "document-pdf (3)",
    "src": "assets/images/2022/document-pdf (3).jpg"
  },
  {
    "year": "2022",
    "title": "document-pdf (6)",
    "src": "assets/images/2022/document-pdf (6).jpg"
  },
  {
    "year": "2022",
    "title": "Reconstruction techniques in modern orthopaedic surgery",
    "src": "assets/images/2022/Reconstruction techniques in modern orthopaedic surgery.jpg"
  },
  {
    "year": "2022",
    "title": "Сертифікат 100091 (учасник)",
    "src": "assets/images/2022/Кужда Юрій Тимофійович - Сертифікат 100091 (учасник).jpg"
  },
  {
    "year": "2022",
    "title": "Науково-практична конференція  «Реконструктивно-відновні оперативні втручання в сучасній ортопедії-травматології» 95-річчя Харківського обласного осередку ВГО «УАОТ»",
    "src": "assets/images/2022/Науково-практична конференція  «Реконструктивно-відновні оперативні втручання в сучасній ортопедії-травматології» 95-річчя Харківського обласного осередку ВГО «УАОТ».jpg"
  },
  {
    "year": "2021",
    "title": "Cертифікат PainControl ONLINE в Запоріжжі",
    "src": "assets/images/2021/Cертифікат PainControl ONLINE в Запоріжжі.jpg"
  },
  {
    "year": "2021",
    "title": "Cертифікат PRO palliative  надія є",
    "src": "assets/images/2021/Cертифікат PRO palliative_ надія є_.jpg"
  },
  {
    "year": "2021",
    "title": "Cертифікат Нехімічна аддикція",
    "src": "assets/images/2021/Cертифікат Нехімічна аддикція.jpg"
  },
  {
    "year": "2021",
    "title": "document-pdf (1)",
    "src": "assets/images/2021/document-pdf (1).jpg"
  },
  {
    "year": "2021",
    "title": "document-pdf (1)1",
    "src": "assets/images/2021/document-pdf (1)1.jpg"
  },
  {
    "year": "2021",
    "title": "document-pdf (2)",
    "src": "assets/images/2021/document-pdf (2).jpg"
  },
  {
    "year": "2021",
    "title": "document-pdf",
    "src": "assets/images/2021/document-pdf.jpg"
  },
  {
    "year": "2021",
    "title": "Кужда Юрій Тимофійович 182 (2)",
    "src": "assets/images/2021/Кужда Юрій Тимофійович 182 (2).jpg"
  },
  {
    "year": "2021",
    "title": "Сертификат 24.11.21 (1)",
    "src": "assets/images/2021/Сертификат 24.11.21 (1).jpg"
  },
  {
    "year": "2021",
    "title": "Сертификат 29.10.2021",
    "src": "assets/images/2021/Сертификат 29.10.2021.jpg"
  },
  {
    "year": "2021",
    "title": "Сертификат c (2)",
    "src": "assets/images/2021/Сертификат c (2).jpg"
  }
];

  /* ============ Універсальні таби ============ */
  function initTabs(host, items, onSelect, first = 0) {
    if (!host) return;
    host.innerHTML = items.map(([key, label]) =>
      `<button type="button" role="tab" class="tab" data-key="${esc(key)}" aria-selected="false">${esc(label)}</button>`).join('');

    const select = (key) => {
      $$('.tab', host).forEach((b) => b.setAttribute('aria-selected', b.dataset.key === key));
      onSelect(key);
    };
    host.addEventListener('click', (e) => {
      const btn = e.target.closest('.tab');
      if (btn) select(btn.dataset.key);
    });
    host.addEventListener('keydown', (e) => {
      if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
      const tabs = $$('.tab', host);
      const i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      next.focus();
      next.click();
    });
    if (first !== null) select(items[first][0]);
  }

  /* ============ Напрямки (симетричні картки) ============ */
  const phoneIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>';

  initTabs($('#dirTabs'), DIRECTION_TABS, (cat) => {
    $('#dirGrid').innerHTML = DIRECTIONS
      .filter((d) => cat === 'all' || d.cats.includes(cat))
      .map((d) => `
        <article class="dir h-full">
          <div class="absolute -right-6 -top-6 text-brand opacity-[.07] pointer-events-none">${icon(d.icon, 150)}</div>
          <div class="dir-tile relative w-14 h-14 rounded-2xl bg-gradient-to-br from-brand to-brand2 text-white grid place-items-center shadow-lg shadow-brand/30 shrink-0">${icon(d.icon, 28)}</div>
          <h3 class="relative mt-5 text-lg sm:text-xl font-bold leading-snug sm:min-h-[3.5rem] flex items-center">${esc(d.title)}</h3>
          <p class="relative mt-2 text-sm text-ink/75 flex-1 leading-relaxed">${esc(d.text)}</p>
          <div class="relative mt-5 grid grid-cols-2 gap-2.5 items-stretch">
            ${d.facts.map(([label, value]) => `<div class="rounded-xl bg-mint p-3 flex flex-col justify-center min-h-[4.25rem]"><div class="text-xs text-ink/60">${esc(label)}</div><div class="font-bold text-brand text-sm mt-0.5 leading-tight">${esc(value)}</div></div>`).join('')}
          </div>
          <a href="${TEL}" class="relative mt-5 pt-4 border-t border-[#eef5f2] inline-flex items-center gap-2 font-bold text-brand hover:text-cta2 transition-colors">${phoneIcon} Записатися за телефоном</a>
        </article>`).join('');
  });

  /* ============ Порівняння ============ */
  const cmpRow = (label, value, strong) =>
    `<div class="py-3"><dt class="text-xs text-ink/60">${esc(label)}</dt><dd class="${strong ? 'font-bold text-brand' : 'font-semibold text-ink/70'}">${esc(value)}</dd></div>`;
  $('#cmpA').innerHTML = COMPARE.map((r) => cmpRow(r[0], r[1], true)).join('');
  $('#cmpB').innerHTML = COMPARE.map((r) => cmpRow(r[0], r[2], false)).join('');

  /* ============ Відгуки + свайпер на мобільному ============ */
  const revGrid = $('#reviewGrid');
  revGrid.innerHTML = REVIEWS.map((r) => `
    <figure class="card p-5 sm:p-6 flex flex-col shrink-0 w-[85vw] sm:w-[340px] md:w-auto snap-start">
      <div class="text-cta tracking-widest" aria-label="5 з 5">★★★★★</div>
      <blockquote class="mt-3 text-sm sm:text-base text-ink/85 flex-1 leading-relaxed">«${esc(r.text)}»</blockquote>
      <figcaption class="mt-5 flex items-center gap-3">
        <span class="w-10 h-10 rounded-full bg-brand text-white grid place-items-center font-bold shrink-0">${esc(r.name[0])}</span>
        <span class="text-sm"><b class="block">${esc(r.name)}</b><span class="text-ink/65">${esc(r.place)}</span></span>
      </figcaption>
    </figure>`).join('');

  const slideRev = (dir) => {
    const w = (revGrid.firstElementChild?.offsetWidth || 300) + 16;
    const atEnd = revGrid.scrollLeft + revGrid.clientWidth >= revGrid.scrollWidth - 4;
    const atStart = revGrid.scrollLeft <= 4;
    if (dir > 0 && atEnd) revGrid.scrollTo({ left: 0, behavior: 'smooth' });
    else if (dir < 0 && atStart) revGrid.scrollTo({ left: revGrid.scrollWidth, behavior: 'smooth' });
    else revGrid.scrollBy({ left: dir * w, behavior: 'smooth' });
  };
  $('#revNext')?.addEventListener('click', () => slideRev(1));
  $('#revPrev')?.addEventListener('click', () => slideRev(-1));

  /* ============ Сертифікати: свайпер + фільтр за роками ============ */
  const docThumb = (d) => `
    <div class="relative w-full h-full bg-mint pointer-events-none">
      <img src="${encodeURI(d.src)}"
           alt="${esc(d.title)}"
           loading="lazy"
           onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
           class="w-full h-full object-cover object-top">
      <div style="display:none" class="doc w-full h-full flex-col justify-center items-center p-4 text-center">
        <b class="fh text-brand text-xs leading-snug">${esc(d.title)}</b>
      </div>
      <span class="absolute top-2 left-2 rounded-full bg-brand/90 text-white text-[11px] font-bold px-2.5 py-0.5 shadow-xs">${esc(d.year)}</span>
    </div>`;

  const track = $('#docTrack');
  let filteredDocs = [...DOCS];

  const DOC_TABS = [
    ['all', `Усі (${DOCS.length})`],
    ['2026', '2026'],
    ['2025', '2025'],
    ['2024', '2024'],
    ['2023', '2023'],
    ['2022', '2022'],
    ['2021', '2021']
  ];

  initTabs($('#docTabs'), DOC_TABS, (year) => {
    filteredDocs = year === 'all' ? [...DOCS] : DOCS.filter((d) => d.year === year);
    track.scrollTo({ left: 0, behavior: 'auto' });
    track.innerHTML = filteredDocs.map((d, i) =>
      `<button type="button" class="card snap-start shrink-0 w-40 sm:w-48 aspect-[3/4] overflow-hidden !rounded-xl p-0 cursor-pointer" data-doc="${i}" aria-label="Відкрити: ${esc(d.title)}">${docThumb(d)}</button>`).join('');
  });

  const step = () => (track.firstElementChild?.offsetWidth || 160) + 14;
  const slide = (dir) => {
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    const atStart = track.scrollLeft <= 4;
    if (dir > 0 && atEnd) track.scrollTo({ left: 0 });
    else if (dir < 0 && atStart) track.scrollTo({ left: track.scrollWidth });
    else track.scrollBy({ left: dir * step() });
  };
  $('#docNext').addEventListener('click', () => slide(1));
  $('#docPrev').addEventListener('click', () => slide(-1));

  let paused = false;
  ['mouseenter', 'focusin', 'touchstart'].forEach((ev) => track.addEventListener(ev, () => { paused = true; }, { passive: true }));
  ['mouseleave', 'focusout', 'touchend'].forEach((ev) => track.addEventListener(ev, () => { paused = false; }));
  if (!reduceMotion) setInterval(() => { if (!paused && !document.hidden && !lb?.open) slide(1); }, 3200);

  /* ============ Lightbox (надійне відкриття на мобільних і ПК) ============ */
  const lb = $('#lightbox'), stage = $('#lbStage');
  let current = 0, touchStartX = 0, touchStartY = 0;

  function showDoc(i) {
    if (!filteredDocs.length) return;
    current = (i + filteredDocs.length) % filteredDocs.length;
    const d = filteredDocs[current];
    stage.innerHTML = `<img src="${encodeURI(d.src)}" alt="${esc(d.title)}" class="w-full h-full object-contain bg-neutral-900">`;
    stage.classList.remove('pop'); void stage.offsetWidth; stage.classList.add('pop');
    $('#lbCap').textContent = `${d.title} (${d.year}) · ${current + 1} / ${filteredDocs.length}`;
  }

  function openDoc(idx) {
    showDoc(idx);
    if (typeof lb.showModal === 'function') {
      if (!lb.open) lb.showModal();
    } else {
      lb.setAttribute('open', '');
    }
  }

  function closeLightbox() {
    if (typeof lb.close === 'function' && lb.open) lb.close();
    else lb.removeAttribute('open');
  }

  track.addEventListener('click', (e) => {
    const b = e.target.closest('[data-doc]');
    if (!b) return;
    e.preventDefault();
    openDoc(Number(b.dataset.doc));
  });

  $('#lbPrev').addEventListener('click', (e) => { e.stopPropagation(); showDoc(current - 1); });
  $('#lbNext').addEventListener('click', (e) => { e.stopPropagation(); showDoc(current + 1); });
  $('#lbClose').addEventListener('click', (e) => { e.stopPropagation(); closeLightbox(); });
  $('#lbWrap').addEventListener('click', (e) => { if (e.target.id === 'lbWrap') closeLightbox(); });

  lb.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') showDoc(current - 1);
    if (e.key === 'ArrowRight') showDoc(current + 1);
  });
  lb.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      showDoc(current + (dx < 0 ? 1 : -1));
    }
  }, { passive: true });

  /* ============ Підготовка до прийому ============ */
  initTabs($('#prepTabs'), Object.entries(PREP).map(([k, v]) => [k, v.name]), (key) => {
    $('#prepOut').innerHTML = `<p class="font-bold text-brand">Що взяти з собою:</p>
      <ul class="mt-3 space-y-2">${PREP[key].list.map((i) => `<li class="flex gap-2"><span class="text-brand font-bold" aria-hidden="true">✓</span>${esc(i)}</li>`).join('')}</ul>`;
  });

  /* ============ Локації + жива інтерактивна карта місцевості ============ */
  const mapsDirUrl = (l) => 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(l.mapQuery);
  const mapsEmbedUrl = (l) => 'https://maps.google.com/maps?q=' + encodeURIComponent(l.mapQuery) + '&t=&z=16&ie=UTF8&iwloc=&output=embed';

  initTabs($('#locTabs'), LOCATIONS.map((l) => [l.city, 'м. ' + l.city]), (city) => {
    const l = LOCATIONS.find((x) => x.city === city);
    $('#locOut').innerHTML = `
      <div class="grid md:grid-cols-2">
        <div class="p-5 sm:p-6 md:p-8 flex flex-col justify-between">
          <div>
            <h3 class="text-xl sm:text-2xl font-extrabold">${esc(l.name)}</h3>
            <dl class="mt-4 space-y-3 text-sm">
              <div><dt class="text-ink/60">Адреса</dt><dd class="font-semibold">${esc(l.address)}</dd></div>
              <div><dt class="text-ink/60">Дні прийому</dt><dd class="font-semibold">${esc(l.days)}</dd></div>
              <div><dt class="text-ink/60">Графік</dt><dd class="font-semibold">${esc(l.hours)}</dd></div>
              <div><dt class="text-ink/60">Як дістатися</dt><dd class="leading-relaxed">${esc(l.how)}</dd></div>
            </dl>
          </div>
          <div class="mt-6 flex flex-wrap gap-3">
            <a href="${TEL}" class="btn cta w-full sm:w-auto">${phoneIcon} Записатися за телефоном</a>
          </div>
        </div>
        <div class="relative min-h-[260px] sm:min-h-[300px] md:min-h-full bg-mint border-t md:border-t-0 md:border-l border-[#dcebe6]">
          <iframe
            title="Карта проїзду: ${esc(l.name)}"
            src="${mapsEmbedUrl(l)}"
            class="w-full h-full min-h-[260px] sm:min-h-[300px] border-0"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"></iframe>
          <a href="${mapsDirUrl(l)}" target="_blank" rel="noopener"
             class="glass absolute bottom-3 left-3 right-3 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold text-brand text-center shadow-md hover:bg-brand hover:text-white transition-colors">
            Прокласти маршрут у Google Maps ↗
          </a>
        </div>
      </div>`;
  });

  /* ============ Розумна шапка + Прогрес скролу + Кнопка "Догори" ============ */
  const header = $('#siteHeader');
  const burger = $('#burger');
  const mobileNav = $('#mnav');
  const bar = $('#scrollProgress');
  const btt = $('#backToTop');
  const ring = $('#bttRing');
  const CIRC = 131.95;

  let lastScrollY = Math.max(0, window.scrollY);
  let anchorY = lastScrollY;

  function setHeaderHidden(hidden) {
    if (!header) return;
    header.classList.toggle('-translate-y-full', hidden);
    header.classList.toggle('is-hidden', hidden);
  }

  function onScroll() {
    const y = Math.max(0, window.scrollY);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;

    if (bar) bar.style.transform = `scaleX(${p})`;
    if (ring) ring.style.strokeDashoffset = String(CIRC * (1 - p));

    // Кнопка "Догори"
    if (btt) {
      const show = y > 350;
      btt.classList.toggle('opacity-0', !show);
      btt.classList.toggle('pointer-events-none', !show);
      btt.classList.toggle('translate-y-3', !show);
    }

    // Розумна шапка: на десктопі (>= 1280px) завжди видима; на мобільних/планшетах (< 1280px) ховається при скролі вниз (після 70px) і з'являється при русі вгору (на 2–3px)
    const isDesktop = window.innerWidth >= 1280;
    const menuOpen = mobileNav && !mobileNav.classList.contains('hidden');
    if (header) {
      if (isDesktop || menuOpen || y <= 70) {
        setHeaderHidden(false);
        anchorY = y;
      } else {
        if ((y > lastScrollY && anchorY < lastScrollY) || (y < lastScrollY && anchorY > lastScrollY)) {
          anchorY = lastScrollY;
        }
        if (y - anchorY >= 4) {
          setHeaderHidden(true);
          anchorY = y;
        } else if (anchorY - y >= 2) {
          setHeaderHidden(false);
          anchorY = y;
        }
      }
    }
    lastScrollY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1280) setHeaderHidden(false);
  }, { passive: true });
  onScroll();

  btt?.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* ============ Виділення номера для "Копіювати" по правому кліку ============ */
  $$('[data-copy-phone]').forEach((link) => {
    link.addEventListener('contextmenu', () => {
      const span = link.querySelector('span') || link;
      const range = document.createRange();
      range.selectNodeContents(span);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    });
  });

  /* ============ Розумний перехід у Viber ============ */
  $$('a[href^="viber://"]').forEach((link) => {
    link.addEventListener('click', () => {
      const start = Date.now();
      setTimeout(() => {
        if (document.hasFocus() && Date.now() - start < 2200) {
          navigator.clipboard?.writeText('+380679411279');
          alert('Додаток Viber не знайдено на цьому пристрої.\nНомер +38 (067) 941-12-79 скопійовано — вставте його у Viber вручну.');
        }
      }, 1500);
    });
  });

  /* ============ Підкреслення активного розділу при скролі ============ */
  const navLinks = $$('.nav-link');
  const mnavLinks = $$('.mnav-link');
  const sections = navLinks
    .map((a) => $(a.getAttribute('href')))
    .filter(Boolean);

  function updateActiveNav() {
    const scrollPos = window.scrollY + 140;
    let currentId = '';

    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    }

    navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`));
    mnavLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`));
  }
  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  /* ============ Мобільне меню ============ */
  burger.addEventListener('click', () => {
    const hidden = mobileNav.classList.toggle('hidden');
    burger.setAttribute('aria-expanded', String(!hidden));
    if (!hidden) setHeaderHidden(false);
  });
  mobileNav.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      mobileNav.classList.add('hidden');
      burger.setAttribute('aria-expanded', 'false');
    }
  });
})();