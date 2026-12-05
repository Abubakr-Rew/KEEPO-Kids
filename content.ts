/**
 * Все тексты лендинга KEEPO Kids.
 *
 * Правьте тексты здесь, вёрстку трогать не нужно.
 * Экраны приложения на сайте — иллюстрация по UI kit с примером данных
 * (ребёнок Айдана, 8 лет; улицы условные), а не реальное местоположение.
 */

export type IconKey =
  | "standing"
  | "walking"
  | "running"
  | "fall"
  | "transport"
  | "detached"
  | "device"
  | "route"
  | "building"
  | "mail"
  | "instagram";

export const site = {
  name: "KEEPO Kids",
  brand: "KEEPO",
  slogan: "Stay Safe. Stay Connected.",
  title: "KEEPO Kids — умный GPS-трекер для детей с AI на устройстве",
  description:
    "Компактный GPS-трекер с AI прямо на устройстве и приложение для родителей. Запоминает обычный распорядок ребёнка и предупреждает только о нетипичных ситуациях. Подходит в том числе для детей с РАС.",
};

export const nav = {
  links: [
    { href: "#day", label: "Как работает" },
    { href: "#ai", label: "AI" },
    { href: "#zones", label: "Геозоны" },
    { href: "#formats", label: "Форматы" },
    { href: "#plans", label: "Планы" },
  ],
  cta: { href: "#contact", label: "Связаться" },
  skipLink: "Перейти к содержанию",
  menuOpen: "Открыть меню",
  menuClose: "Закрыть меню",
};

/** Пример данных для экранов приложения. */
export const sample = {
  child: "Айдана",
  age: "8 лет",
  home: "Дом",
  school: "Школа",
  club: "Кружок",
  homeAddress: "ул. Садовая, 18",
  schoolAddress: "ул. Школьная, 5",
  streetA: "УЛ. САДОВАЯ",
  streetB: "УЛ. ШКОЛЬНАЯ",
  park: "Парк",
  battery: 78,
  mapNote: "Иллюстративная карта · пример данных",
};

export const hero = {
  title: "Трекер, который понимает, что происходит с ребёнком",
  accent: "понимает",
  text: "Компактный GPS-трекер с AI прямо на устройстве и приложение для родителей. Предупреждает только о нетипичных ситуациях.",
  primaryCta: { href: "#day", label: "Как это работает" },
  secondaryCta: { href: "#contact", label: "Связаться" },
  facts: ["AI прямо на устройстве", "Клипса, браслет или кулон", "Подходит детям с РАС"],
  phoneLabel:
    "Пример экрана приложения KEEPO Kids: живая карта, Айдана идёт в школу, статус Live. Когда она приходит, приходит уведомление «Айдана пришла в школу».",
  orbit: {
    ring: "KEEPO KIDS · STAY SAFE · STAY CONNECTED · ",
    radii: ["100 м", "200 м", "500 м"],
    live: "Live",
    battery: "Заряд 78%",
    inZone: "В зоне «Школа»",
    formats: ["Клипса", "Браслет", "Кулон"],
  },
  status: {
    way: "В пути",
    school: "В школе",
    notifTitle: "Айдана пришла в школу",
    notifTime: "8:05",
  },
  pause: "Остановить анимацию",
  play: "Запустить анимацию",
};

export const day = {
  id: "day",
  title: "Обычный трекер ставит точку. KEEPO знает день ребёнка",
  accent: "день ребёнка",
  mapTitle: "Утро Айданы",
  mapLabel:
    "Иллюстрация: пунктир маршрута от дома до школы, отметки 7:42 «Ушла из дома», 7:56 «В пути», 8:05 «Пришла в школу».",
  stamps: ["7:42", "7:56", "8:05"],
  lead: "Трекер запоминает привычный распорядок и предупреждает родителя только о нетипичных ситуациях. Меньше лишних тревог, больше понимания.",
  timelineTitle: "День Айданы",
  events: [
    { time: "7:42", text: "Ушла из дома", alert: false },
    { time: "8:05", text: "Пришла в школу", alert: false },
    { time: "14:10", text: "Пришла на кружок", alert: false },
    { time: "15:40", text: "Ушла из зоны «Кружок» раньше обычного", alert: true },
    { time: "17:30", text: "Пришла домой", alert: false },
  ],
  quietNote: "Обычные события приходят тихо",
  alertTitle: "Тревога",
  alertText: "Айдана ушла из зоны «Кружок» в 15:40. Обычно она уходит в 17:00.",
  autism: {
    id: "ras",
    title: "Особенно важно для детей с РАС",
    accent: "с РАС",
    text: "Дети с расстройствами аутистического спектра могут внезапно уйти из безопасного места и не всегда могут объяснить, где находятся. KEEPO Kids знает их обычный день и замечает нетипичное, поэтому родитель узнаёт об этом сразу, а не тогда, когда ребёнка уже ищут.",
  },
  historyPlan: "История маршрутов — в KEEPO+, в планах",
};

export const ai = {
  id: "ai",
  title: "Как работает AI",
  accent: "AI",
  big: { value: "6", label: "состояний распознаёт AI прямо на трекере" },
  lead: "Лёгкая модель прямо на устройстве анализирует акселерометр и определяет, что происходит с ребёнком.",
  pickLabel: "Выберите состояние",
  pipeline: ["Акселерометр", "AI на устройстве", "Родитель"],
  recognized: "Распознано",
  states: [
    { key: "standing", icon: "standing" as IconKey, label: "Стоит", tone: "ok", title: "Айдана стоит на месте", text: "Тревоги нет. GPS выключен." },
    { key: "walking", icon: "walking" as IconKey, label: "Идёт", tone: "ok", title: "Айдана идёт", text: "Обычная дорога. Тревоги нет." },
    { key: "running", icon: "running" as IconKey, label: "Бежит", tone: "routine", title: "Айдана бежит", text: "Уведомление придёт, только если это вне обычного распорядка." },
    { key: "fall", icon: "fall" as IconKey, label: "Упала", tone: "alert", title: "Тревога: Айдана упала", text: "Трекер распознал падение." },
    { key: "transport", icon: "transport" as IconKey, label: "Едет в транспорте", tone: "ok", title: "Айдана едет в транспорте", text: "Поездка распознана. Тревоги нет." },
    { key: "detached", icon: "detached" as IconKey, label: "Трекер сорвали", tone: "alert", title: "Тревога: трекер сорвали", text: "Устройство больше не на ребёнке." },
  ] as { key: string; icon: IconKey; label: string; tone: "ok" | "routine" | "alert"; title: string; text: string }[],
  compare: [
    { who: "Обычный трекер", what: "Точка на карте. Много ложных уведомлений." },
    { who: "KEEPO Kids", what: "Понимает, что происходит, и тревожит только при нетипичном." },
  ],
  battery: "GPS включается только при движении, поэтому батарея держит дольше.",
  sos: "Ребёнок может сам подать SOS-сигнал с трекера.",
  phoneLabel: "Уведомление родителю о состоянии Айданы.",
};

export const zones = {
  id: "zones",
  title: "Геозоны: дом, школа, кружок",
  accent: "Геозоны",
  big: { value: "100–500 м", label: "радиус геозоны на выбор" },
  lead: "Отметьте безопасные места и выберите радиус. Сообщение придёт, когда ребёнок пришёл в зону или покинул её.",
  radii: [100, 150, 200, 500],
  steps: [100, 200, 500],
  alertsTitle: "Сообщать, когда Айдана",
  arrive: "Пришла",
  leave: "Ушла",
  phoneLabel:
    "Пример экранов «Геозоны» и «Геозона „Школа“»: круг радиуса на карте и сегменты 100, 150, 200 и 500 м, включены уведомления «Пришла» и «Ушла».",
};

export const offline = {
  id: "offline",
  title: "Нет связи? Покажем честно",
  accent: "честно",
  cardLabelOnline: "Иллюстрация: Айдана в школе, трекер на связи, статус Live.",
  cardLabelOffline: "Иллюстрация: трекер не в сети, на карте последнее известное место, обновлено 15 минут назад.",
  lastKnown: "Последнее известное место",
  lastKnownTime: "Обновлено 15 мин назад",
  liveTitle: "Айдана в школе",
  liveTime: "Обновлено 12 с назад",
  lead: "Если трекер не в сети, приложение не делает вид, что всё в порядке. Оно показывает последнее известное место и время обновления.",
  online: "Связь есть",
  offline: "Нет связи",
};

export const formats = {
  id: "formats",
  title: "Три формата — как удобнее ребёнку",
  accent: "удобнее",
  big: { value: "3", label: "формата одного трекера" },
  lead: "Один и тот же компактный трекер можно носить по-разному.",
  items: [
    { kind: "clip" as const, title: "Клипса", text: "Крепится на одежду." },
    { kind: "bracelet" as const, title: "Браслет", text: "Носится на руке." },
    { kind: "pendant" as const, title: "Кулон", text: "Носится на шее." },
  ],
  pairTitle: "Подключение по коду",
  pairText: "Включите трекер и введите 6 цифр с устройства.",
  code: "482169",
  connected: "Трекер подключён",
  phoneLabel: "Пример экрана «Привязка трекера»: код 482169 вводится по цифре, затем приходит «Трекер подключён».",
  connectedText: "Клипса Айданы на связи",
};

export const plans = {
  id: "plans",
  title: "Модель и планы",
  accent: "планы",
  note: "Это планы команды, а не готовое предложение. Условия могут измениться.",
  badge: "В планах",
  items: [
    {
      icon: "device" as IconKey,
      title: "Устройство",
      text: "Трекер планируется продавать почти по себестоимости.",
      list: [] as string[],
    },
    {
      icon: "route" as IconKey,
      title: "Подписка KEEPO+",
      price: "около 199 сом в месяц",
      text: "Что планируется в подписке:",
      list: ["AI-тревоги", "История маршрутов", "Несколько доверенных контактов"],
    },
    {
      icon: "building" as IconKey,
      title: "Для организаций",
      text: "Кому планируем предлагать KEEPO Kids:",
      list: ["Центры для детей с РАС", "Школы", "Частные детские сады", "НКО и социальные программы"],
    },
  ],
};

export const mission = {
  quote:
    "Мы верим, что современные технологии должны не только упрощать повседневную жизнь, но и помогать сохранять самое важное — безопасность наших детей. KEEPO — это больше, чем GPS-трекер.",
  author: "Команда KEEPO",
};

export const contact = {
  id: "contact",
  title: "Давайте поговорим",
  accent: "поговорим",
  text: "Хотите узнать о проекте больше, предложить сотрудничество или поддержать команду? Напишите нам.",
  // href "http…" открывается в новой вкладке; iconLabel — подпись иконки для скринридеров
  channels: [
    { icon: "mail" as IconKey, label: "Почта", value: "keepoenactus@gmail.com", href: "mailto:keepoenactus@gmail.com" },
    {
      icon: "instagram" as IconKey,
      label: "Instagram",
      value: "@keepo_kg",
      href: "https://www.instagram.com/keepo_kg/",
      iconLabel: "Instagram KEEPO",
    },
  ] as { icon: IconKey; label: string; value: string; href: string; iconLabel?: string }[],
};

export const footer = {
  tagline: "Stay Safe. Stay Connected.",
  note: "KEEPO Kids — проект команды Enactus.",
  rights: "Все права защищены.",
  toTop: "Наверх",
};
