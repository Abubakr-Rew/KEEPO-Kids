/**
 * Все тексты лендинга KEEPO Kids.
 *
 * Правьте тексты здесь, вёрстку трогать не нужно.
 * Значения в [КВАДРАТНЫХ СКОБКАХ] — плейсхолдеры: замените их реальными данными.
 * Если у контакта пустой href, на сайте он показывается как плейсхолдер, а не как ссылка.
 */

export type IconKey =
  | "map"
  | "geofence"
  | "bell"
  | "sos"
  | "battery"
  | "standing"
  | "walking"
  | "running"
  | "fall"
  | "transport"
  | "detached"
  | "sensor"
  | "chip"
  | "parent"
  | "route"
  | "contacts"
  | "device"
  | "building"
  | "mail"
  | "instagram"
  | "telegram";

export const site = {
  name: "KEEPO Kids",
  brand: "KEEPO",
  slogan: "Stay Safe. Stay Connected.",
  title: "KEEPO Kids — умный GPS-трекер для детей с AI на устройстве",
  description:
    "Компактный GPS-трекер с AI прямо на устройстве и приложение для родителей. Запоминает обычный распорядок ребёнка и предупреждает только о нетипичных ситуациях. Подходит в том числе для детей с РАС.",
  // Адрес сайта после публикации, например https://keepo.kg
  url: "[URL САЙТА]",
};

export const nav = {
  links: [
    { href: "#problem", label: "Проблема" },
    { href: "#ai", label: "Как работает" },
    { href: "#formats", label: "Форматы" },
    { href: "#app", label: "Приложение" },
    { href: "#plans", label: "Планы" },
  ],
  cta: { href: "#contact", label: "Связаться" },
  skipLink: "Перейти к содержанию",
  menuOpen: "Открыть меню",
  menuClose: "Закрыть меню",
};

export const hero = {
  slogan: "Stay Safe. Stay Connected.",
  title: "Трекер, который понимает, что происходит с ребёнком",
  text: "KEEPO Kids — компактный GPS-трекер с AI прямо на устройстве и мобильное приложение для родителей. Он запоминает обычный распорядок ребёнка и предупреждает только о нетипичных ситуациях. Подходит в том числе для детей с РАС и другими особенностями развития.",
  primaryCta: { href: "#solution", label: "Узнать больше" },
  secondaryCta: { href: "#contact", label: "Связаться" },
  facts: ["AI прямо на устройстве", "Клипса, браслет или кулон", "Подходит детям с РАС"],
  // Данные для макета экрана приложения в первом экране
  mock: {
    ariaLabel:
      "Пример экрана приложения KEEPO Kids: карта с местоположением ребёнка внутри геозоны «Школа», статус «Идёт» и заряд трекера",
    appTitle: "KEEPO Kids",
    childName: "Ребёнок",
    updated: "Обновлено только что",
    zoneName: "Школа",
    statusLabel: "Состояние",
    status: "Идёт",
    zoneLabel: "Геозона",
    zoneStatus: "Внутри",
    batteryLabel: "Заряд трекера",
    sosLabel: "SOS",
    sosStatus: "Сигналов нет",
  },
};

export const problem = {
  id: "problem",
  title: "Ребёнок не всегда может сам позвать на помощь",
  lead: "Дети теряются и попадают в опасные ситуации. Но позвонить, объяснить, что случилось, или попросить взрослых о помощи получается не всегда.",
  autism: {
    title: "Особенно это касается детей с РАС",
    text: "Дети с расстройствами аутистического спектра часто внезапно уходят из безопасного места и не могут объяснить, где находятся. Родителю важно узнать об этом сразу, а не тогда, когда ребёнка уже ищут.",
  },
  trackersTitle: "А обычный GPS-трекер просто ставит точку на карте",
  trackers: [
    {
      title: "Нет понимания ситуации",
      text: "Родитель видит координаты, но не знает, что происходит с ребёнком.",
    },
    {
      title: "Много ложных уведомлений",
      text: "Тревоги приходят часто и без повода, а важное теряется среди лишнего.",
    },
    {
      title: "Быстро разряжается",
      text: "Устройства быстро садятся, и их приходится постоянно заряжать.",
    },
  ],
};

export const solution = {
  id: "solution",
  title: "KEEPO Kids знает обычный день ребёнка",
  lead: "Трекер запоминает привычный распорядок ребёнка и предупреждает родителя только о нетипичных ситуациях. Меньше лишних тревог, больше понимания.",
  quote: {
    before: "Обычный трекер показывает, где ребёнок.",
    after: "KEEPO понимает, что с ним происходит.",
  },
  compare: {
    caption: "Чем KEEPO Kids отличается от обычного GPS-трекера",
    columns: ["", "Обычный трекер", "KEEPO Kids"],
    rows: [
      {
        label: "Что видит родитель",
        regular: "Точку на карте",
        keepo: "Местоположение и состояние ребёнка",
      },
      {
        label: "Когда приходят уведомления",
        regular: "Часто, много ложных",
        keepo: "Только при нетипичной ситуации",
      },
      {
        label: "Распорядок ребёнка",
        regular: "Не учитывается",
        keepo: "Трекер его запоминает",
      },
      {
        label: "Батарея",
        regular: "Быстро разряжается",
        keepo: "GPS включается только при движении",
      },
    ],
  },
};

export const ai = {
  id: "ai",
  title: "Как работает AI",
  lead: "Лёгкая модель работает прямо на устройстве. Она анализирует данные акселерометра и определяет, что сейчас происходит с ребёнком.",
  pipeline: [
    {
      icon: "sensor" as IconKey,
      title: "Акселерометр",
      text: "Трекер фиксирует движения ребёнка.",
    },
    {
      icon: "chip" as IconKey,
      title: "AI на устройстве",
      text: "Модель определяет состояние прямо в трекере.",
    },
    {
      icon: "parent" as IconKey,
      title: "Родитель",
      text: "Получает уведомление, если ситуация нетипична.",
    },
  ],
  statesTitle: "Какие состояния распознаёт трекер",
  states: [
    { icon: "standing" as IconKey, label: "Стоит" },
    { icon: "walking" as IconKey, label: "Идёт" },
    { icon: "running" as IconKey, label: "Бежит" },
    { icon: "fall" as IconKey, label: "Упал" },
    { icon: "transport" as IconKey, label: "Едет в транспорте" },
    { icon: "detached" as IconKey, label: "Устройство сорвали" },
  ],
  battery: {
    title: "GPS работает, только когда нужен",
    text: "Модуль GPS включается только при движении, поэтому батарея держит дольше.",
    idle: { label: "Ребёнок на месте", gps: "GPS выключен" },
    moving: { label: "Ребёнок в движении", gps: "GPS включён" },
  },
};

export const formats = {
  id: "formats",
  title: "Три формата — как удобнее ребёнку",
  lead: "Один и тот же компактный трекер можно носить по-разному.",
  items: [
    { kind: "clip" as const, title: "Клипса", text: "Крепится на одежду." },
    { kind: "bracelet" as const, title: "Браслет", text: "Носится на руке." },
    { kind: "pendant" as const, title: "Кулон", text: "Носится на шее." },
  ],
};

export const app = {
  id: "app",
  title: "Приложение для родителя",
  lead: "Всё, что нужно знать о ребёнке, собрано в одном приложении.",
  features: [
    {
      icon: "map" as IconKey,
      title: "Карта в реальном времени",
      text: "Местоположение ребёнка прямо сейчас.",
    },
    {
      icon: "geofence" as IconKey,
      title: "Геозоны",
      text: "Отметьте безопасные места: дом, школу, центр занятий.",
    },
    {
      icon: "bell" as IconKey,
      title: "Уведомления о выходе из зоны",
      text: "Сообщение приходит, когда ребёнок покидает геозону.",
    },
    {
      icon: "sos" as IconKey,
      title: "SOS-сигнал от ребёнка",
      text: "Ребёнок может подать сигнал тревоги с трекера.",
    },
    {
      icon: "battery" as IconKey,
      title: "Заряд трекера",
      text: "Видно, когда устройство пора зарядить.",
    },
  ],
  mock: {
    ariaLabel: "Пример экрана уведомлений в приложении KEEPO Kids",
    title: "Уведомления",
    items: [
      {
        tone: "alert" as const,
        title: "SOS-сигнал",
        text: "Ребёнок подал сигнал тревоги",
      },
      {
        tone: "warn" as const,
        title: "Нетипичная ситуация",
        text: "Состояние «бежит» вне обычного распорядка",
      },
      {
        tone: "info" as const,
        title: "Выход из геозоны",
        text: "Ребёнок покинул зону «Школа»",
      },
    ],
  },
};

export const plans = {
  id: "plans",
  title: "Модель и планы",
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
      list: [
        "Центры для детей с РАС",
        "Школы",
        "Частные детские сады",
        "НКО и социальные программы",
      ],
    },
  ],
};

export const mission = {
  id: "mission",
  title: "Миссия",
  quote:
    "Мы верим, что современные технологии должны не только упрощать повседневную жизнь, но и помогать сохранять самое важное — безопасность наших детей. KEEPO — это больше, чем GPS-трекер.",
  author: "Команда KEEPO",
};

export const contact = {
  id: "contact",
  title: "Давайте поговорим",
  text: "Хотите узнать о проекте больше, предложить сотрудничество или поддержать команду? Напишите нам.",
  // Заполните value и href. Пример: { value: "hello@keepo.kg", href: "mailto:hello@keepo.kg" }
  channels: [
    { icon: "mail" as IconKey, label: "Почта", value: "[EMAIL]", href: "" },
    { icon: "instagram" as IconKey, label: "Instagram", value: "[INSTAGRAM]", href: "" },
    { icon: "telegram" as IconKey, label: "Telegram", value: "[TELEGRAM]", href: "" },
  ],
  placeholderHint: "Контакт скоро появится",
};

export const footer = {
  tagline: "Stay Safe. Stay Connected.",
  note: "KEEPO Kids — проект команды Enactus.",
  rights: "Все права защищены.",
  toTop: "Наверх",
};
