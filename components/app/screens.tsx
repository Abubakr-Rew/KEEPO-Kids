import type { CSSProperties } from "react";
import {
  BatteryMedium,
  Bell,
  BellRing,
  Bluetooth,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  House,
  LocateFixed,
  Map as MapIcon,
  MapPin,
  Pencil,
  Plus,
  RefreshCw,
  School,
  ShieldCheck,
  Trash2,
  TriangleAlert,
  Wifi,
} from "lucide-react";
import { sample } from "@/content";
import {
  Avatar,
  ChildPin,
  DeviceArt,
  Head,
  MapArt,
  MapPill,
  PLACES,
  PlacePin,
  ROUTE,
  Seg,
  StatusBar,
  TabBar,
  Toggle,
} from "./kit";

/*
 * Девять экранов приложения KEEPO Kids по UI kit, на русском и с примером данных.
 * Каждый экран — отдельный компонент; сцены на странице меняют только их пропсы.
 */

type ScreenProps = { className?: string; style?: CSSProperties };

const { school, home } = PLACES;
const LIVE = `${sample.child} · Live`;

/** Карта с домом, школой и их геозонами. */
function Places() {
  return (
    <>
      <circle cx={school.zone.x} cy={school.zone.y} r="58" fill="var(--color-zone)" />
      <circle cx={home.zone.x} cy={home.zone.y} r="44" fill="var(--color-zone)" />
      <PlacePin x={school.x} y={school.y} kind="school" label={sample.school} />
      <PlacePin x={home.x} y={home.y} kind="home" label={sample.home} />
    </>
  );
}

function ChildChip({ badge }: { badge: React.ReactNode }) {
  return (
    <div className="scr-row scr-row--between" style={{ padding: "0 calc(20 * var(--u))" }}>
      <span className="scr-row scr-card" style={{ padding: "calc(6 * var(--u)) calc(12 * var(--u)) calc(6 * var(--u)) calc(6 * var(--u))", borderRadius: "999px", gap: "calc(8 * var(--u))" }}>
        <Avatar size={28} />
        <span className="scr-tb">{sample.child}</span>
        <ChevronRight style={{ width: "calc(16 * var(--u))", height: "calc(16 * var(--u))" }} />
      </span>
      {badge}
    </div>
  );
}

/* 1. Главная */
export function HomeScreen({ className = "", style }: ScreenProps) {
  return (
    <div className={`scr ${className}`} style={style}>
      <StatusBar />
      <div className="scr-head" style={{ alignItems: "flex-start" }}>
        <span className="scr-col">
          <span className="scr-caps">Пятница, 20 ноября</span>
          <span className="scr-title">Доброе утро</span>
        </span>
        <span className="scr-head__end scr-iconbtn">
          <Bell strokeWidth={1.8} />
        </span>
      </div>
      <div className="scr-body">
        <div className="scr-card scr-col" style={{ gap: "calc(12 * var(--u))" }}>
          <div className="scr-row">
            <Avatar size={52} />
            <span className="scr-col scr-grow">
              <span className="scr-h2">{sample.child}</span>
              <span className="scr-s">{sample.age}</span>
            </span>
            <span className="scr-badge scr-badge--live">В школе</span>
          </div>
          <span className="scr-divider" />
          <div className="scr-row scr-row--top">
            <MapPin className="scr-green" style={{ width: "calc(18 * var(--u))", height: "calc(18 * var(--u))" }} />
            <span className="scr-col">
              <span className="scr-tb">{sample.school}</span>
              <span className="scr-s">Live GPS · обновлено 12 с назад</span>
            </span>
          </div>
          <div className="scr-row scr-row--between">
            <span className="scr-badge scr-badge--live">
              <Wifi strokeWidth={2} />
              Подключено
            </span>
            <span className="scr-row scr-s" style={{ gap: "calc(5 * var(--u))" }}>
              <BatteryMedium style={{ width: "calc(16 * var(--u))", height: "calc(16 * var(--u))" }} />
              Заряд {sample.battery}%
            </span>
          </div>
        </div>
        <div className="scr-row scr-row--between">
          <span className="scr-h3">Карта</span>
          <span className="scr-link">Открыть карту</span>
        </div>
        <div className="scr-map scr-map--card">
          <MapArt view={[60, 86, 300, 170]} note={false}>
            <circle cx={school.zone.x} cy={school.zone.y} r="58" fill="var(--color-zone)" />
            <PlacePin x={school.x} y={school.y} kind="school" label={sample.school} />
            <ChildPin x={school.zone.x} y={school.zone.y + 2} />
            <MapPill x={school.zone.x} y={school.zone.y + 44} text={LIVE} />
          </MapArt>
        </div>
        <div className="scr-quick">
          <span className="scr-quick__item">
            <MapIcon strokeWidth={1.8} />
            Карта
          </span>
          <span className="scr-quick__item">
            <ShieldCheck strokeWidth={1.8} />
            Геозоны
          </span>
          <span className="scr-quick__item">
            <Bell strokeWidth={1.8} />
            Уведомления
          </span>
        </div>
      </div>
      <TabBar active="home" />
    </div>
  );
}

/* 2. Живая карта. status: в пути или в школе; toast — уведомление сверху. */
export function LiveMapScreen({
  status = "school",
  toast = false,
  className = "",
  style,
}: ScreenProps & { status?: "way" | "school"; toast?: boolean }) {
  const atSchool = status === "school";
  const child = atSchool ? { x: school.zone.x, y: school.zone.y + 2 } : { x: 136, y: 262 };
  return (
    <div className={`scr ${className}`} style={style}>
      <StatusBar />
      <div className={`scr-toast ${toast ? "is-on" : ""}`}>
        <span className="scr-tile scr-tile--mint">
          <School strokeWidth={2} />
        </span>
        <span className="scr-col scr-grow">
          <span className="scr-tb">{sample.child} пришла в школу</span>
          <span className="scr-s">Геозона «{sample.school}»</span>
        </span>
        <span className="scr-note__time">8:05</span>
      </div>
      <Head title="Живая карта" back={false} end={<span className="scr-iconbtn scr-iconbtn--blue"><ShieldCheck strokeWidth={1.8} /></span>} />
      <ChildChip badge={<span className="scr-badge scr-badge--live">Live GPS · 12 с</span>} />
      <div className="scr-map scr-map--fill" style={{ marginTop: "calc(10 * var(--u))" }}>
        <MapArt fill noteTop view={[0, 70, 390, 400]}>
          <Places />
          <g className="scr-child" style={{ transform: `translate(${child.x}px, ${child.y}px)` }}>
            <ChildPin x={0} y={0} />
          </g>
          <g className={`scr-swap ${atSchool ? "" : "is-hidden"}`}>
            <MapPill x={school.zone.x} y={school.zone.y + 46} text={LIVE} />
          </g>
        </MapArt>
        <Seg items={["Карта", "Спутник"]} index={0} className="scr-map__seg" />
        <div className="scr-map__btns">
          <span className="scr-iconbtn scr-iconbtn--blue">
            <LocateFixed strokeWidth={1.8} />
          </span>
          <span className="scr-iconbtn">
            <Clock strokeWidth={1.8} />
          </span>
        </div>
      </div>
      <div className="scr-sheet">
        <span className="scr-sheet__grip" />
        <div className="scr-row scr-row--between">
          <span className="scr-h1">{atSchool ? "В школе" : "В пути"}</span>
          <span className="scr-badge scr-badge--live scr-badge--caps">Live GPS</span>
        </div>
        <span className="scr-tb">{atSchool ? sample.school : `${sample.home} → ${sample.school}`}</span>
        <span className="scr-s">Обновлено 12 с назад · 9:41</span>
        <span className="scr-btn" style={{ marginTop: "calc(6 * var(--u))" }}>
          Обновить местоположение
        </span>
      </div>
      <TabBar active="map" />
    </div>
  );
}

/* 3. Геозоны: список */
export function ZonesScreen({ className = "", style }: ScreenProps) {
  const rows = [
    { Icon: House, name: sample.home, addr: sample.homeAddress, r: "200 м" },
    { Icon: School, name: sample.school, addr: sample.schoolAddress, r: "150 м" },
  ];
  return (
    <div className={`scr ${className}`} style={style}>
      <StatusBar />
      <Head title="Геозоны" />
      <p className="scr-sub">Знакомые места: спокойствие автоматически.</p>
      <div className="scr-body">
        <div className="scr-map scr-map--card">
          <MapArt view={[0, 120, 390, 260]} note={false}>
            <Places />
            <MapPill x={300} y={152} text="2 активные зоны" tone="blue" />
          </MapArt>
        </div>
        {rows.map(({ Icon, name, addr, r }) => (
          <div key={name} className="scr-card scr-col" style={{ gap: "calc(12 * var(--u))" }}>
            <div className="scr-row">
              <span className="scr-tile">
                <Icon strokeWidth={1.8} />
              </span>
              <span className="scr-col scr-grow">
                <span className="scr-h3">{name}</span>
                <span className="scr-s">{addr}</span>
              </span>
              <Pencil style={{ width: "calc(17 * var(--u))", height: "calc(17 * var(--u))" }} />
            </div>
            <span className="scr-divider" />
            <div className="scr-row scr-row--between">
              <span className="scr-s">Радиус {r}</span>
              <span className="scr-row scr-s scr-green" style={{ gap: "calc(5 * var(--u))" }}>
                <Bell style={{ width: "calc(14 * var(--u))", height: "calc(14 * var(--u))" }} />
                Пришла и ушла
              </span>
            </div>
          </div>
        ))}
        <span className="scr-btn">
          <Plus strokeWidth={2.2} />
          Добавить геозону
        </span>
      </div>
      <TabBar active="profile" />
    </div>
  );
}

/* 4. Редактирование геозоны: радиус меняет размер круга */
const RADII = [100, 150, 200, 500];
export function EditZoneScreen({ radius = 150, className = "", style }: ScreenProps & { radius?: number }) {
  const index = Math.max(0, RADII.indexOf(radius));
  // круг нарисован для 500 м и уменьшается масштабом: 100 м → 0.36, 500 м → 1
  const scale = { 100: 0.36, 150: 0.48, 200: 0.6, 500: 1 }[radius] ?? 0.48;
  return (
    <div className={`scr ${className}`} style={style}>
      <StatusBar />
      <Head title="Геозона" />
      <div className="scr-body scr-body--tight">
        <div className="scr-row scr-row--between">
          <span className="scr-caps scr-caps--blue">Геозона «{sample.school}»</span>
          <span className="scr-row scr-s scr-red" style={{ gap: "calc(4 * var(--u))" }}>
            <Trash2 style={{ width: "calc(14 * var(--u))", height: "calc(14 * var(--u))" }} />
            Удалить
          </span>
        </div>
        <div className="scr-map scr-map--card">
          <svg viewBox="0 0 350 170" aria-hidden="true">
            <rect width="350" height="170" fill="var(--color-map-land)" />
            <g fill="var(--color-map-block)">
              <rect x="14" y="14" width="70" height="52" rx="8" />
              <rect x="14" y="98" width="70" height="58" rx="8" />
              <rect x="266" y="14" width="70" height="52" rx="8" />
              <rect x="266" y="98" width="70" height="58" rx="8" />
            </g>
            <g fill="var(--color-map-road)">
              <rect x="0" y="74" width="350" height="16" />
              <rect x="98" y="0" width="14" height="170" />
              <rect x="240" y="0" width="14" height="170" />
            </g>
            <g className="scr-zone-circle" style={{ transform: `scale(${scale})`, transformOrigin: "175px 82px" }}>
              <circle cx="175" cy="82" r="78" fill="var(--color-zone)" stroke="var(--color-blue)" strokeWidth="2.4" strokeDasharray="7 6" />
            </g>
            <circle cx="175" cy="82" r="16" fill="var(--color-blue)" />
            <School x={166} y={73} size={18} color="var(--color-white)" strokeWidth={2} />
            <text x="12" y="160" fontSize="10" fill="var(--color-map-label)">
              {sample.schoolAddress}
            </text>
          </svg>
        </div>
        <span className="scr-label">Название</span>
        <span className="scr-field">
          <School strokeWidth={1.8} />
          {sample.school}
        </span>
        <div className="scr-card scr-col" style={{ gap: "calc(10 * var(--u))", padding: "calc(14 * var(--u))" }}>
          <span className="scr-tb">Радиус зоны</span>
          <Seg items={RADII.map((r) => `${r} м`)} index={index} />
        </div>
        <span className="scr-label">Сообщать, когда {sample.child}</span>
        <div className="scr-card scr-row scr-row--between" style={{ padding: "calc(12 * var(--u)) calc(14 * var(--u))" }}>
          <span className="scr-t">Пришла</span>
          <Toggle on />
          <span className="scr-t">Ушла</span>
          <Toggle on />
        </div>
        <span className="scr-btn">Сохранить геозону</span>
      </div>
      <TabBar active="profile" />
    </div>
  );
}

/* 5. Уведомления. top — свежее уведомление, которое меняет сцена AI. */
export type NoteTone = "ok" | "routine" | "alert";
export function NotificationsScreen({
  top,
  className = "",
  style,
}: ScreenProps & { top?: { key: string; tone: NoteTone; title: string; text: string } }) {
  const toneClass = { ok: "scr-note--ok", routine: "scr-note--new", alert: "scr-note--alert" };
  const tileClass = { ok: "scr-tile--mint", routine: "", alert: "scr-tile--red" };
  return (
    <div className={`scr ${className}`} style={style}>
      <StatusBar />
      <Head
        title="Уведомления"
        back={false}
        end={<span className="scr-badge">2 новых</span>}
      />
      <div className="scr-body">
        <Seg items={["Все", "Безопасность", "Трекер"]} index={0} />
        <span className="scr-caps">Сегодня</span>
        <div className="scr-list">
          {top && (
            <div key={top.key} className={`scr-note note-pop ${toneClass[top.tone]}`}>
              <span className={`scr-tile ${tileClass[top.tone]}`}>
                {top.tone === "alert" ? <BellRing strokeWidth={1.9} /> : <Bell strokeWidth={1.9} />}
              </span>
              <span className="scr-col scr-grow">
                <span className={`scr-tb ${top.tone === "alert" ? "scr-red" : ""}`}>{top.title}</span>
                <span className="scr-s" style={top.tone === "alert" ? { color: "var(--color-red)" } : undefined}>
                  {top.text}
                </span>
              </span>
              <span className="scr-note__time">сейчас</span>
            </div>
          )}
          <div className="scr-note">
            <span className="scr-tile scr-tile--mint">
              <School strokeWidth={1.8} />
            </span>
            <span className="scr-col scr-grow">
              <span className="scr-tb">Пришла в школу</span>
              <span className="scr-s">{sample.child} в зоне «{sample.school}»</span>
            </span>
            <span className="scr-note__time">8:05</span>
          </div>
          <div className="scr-note">
            <span className="scr-tile">
              <House strokeWidth={1.8} />
            </span>
            <span className="scr-col scr-grow">
              <span className="scr-tb">Ушла из дома</span>
              <span className="scr-s">{sample.child} вышла из зоны «{sample.home}»</span>
            </span>
            <span className="scr-note__time">7:42</span>
          </div>
          <div className="scr-note">
            <span className="scr-tile scr-tile--mint">
              <Wifi strokeWidth={1.8} />
            </span>
            <span className="scr-col scr-grow">
              <span className="scr-tb">Трекер снова в сети</span>
              <span className="scr-s">Клипса Айданы на связи</span>
            </span>
            <span className="scr-note__time">7:35</span>
          </div>
        </div>
      </div>
      <TabBar active="alerts" />
    </div>
  );
}

/* 6. История маршрута. Пунктир рисуется по --draw (0…1), отметки — по stamps. */
export function HistoryScreen({ stamps = 3, className = "", style }: ScreenProps & { stamps?: number }) {
  const events = [
    { time: "8:05", title: "Пришла в школу", sub: sample.schoolAddress, Icon: School, mint: true },
    { time: "7:56", title: "В пути", sub: "ул. Садовая · отметка GPS", Icon: MapPin, mint: false },
    { time: "7:42", title: "Ушла из дома", sub: sample.homeAddress, Icon: House, mint: false },
  ];
  const on = (n: number) => (stamps >= n ? "" : "is-hidden");
  return (
    <div className={`scr ${className}`} style={style}>
      <StatusBar />
      <Head title="История маршрута" small />
      <div className="scr-body">
        <div className="scr-card scr-row scr-row--between" style={{ padding: "calc(11 * var(--u)) calc(14 * var(--u))" }}>
          <ChevronLeft style={{ width: "calc(18 * var(--u))", height: "calc(18 * var(--u))" }} />
          <span className="scr-tb">Пт, 20 ноября</span>
          <ChevronRight style={{ width: "calc(18 * var(--u))", height: "calc(18 * var(--u))" }} />
        </div>
        <div className="scr-map scr-map--card">
          <MapArt view={[0, 96, 390, 320]}>
            <PlacePin x={school.x} y={school.y} kind="school" label={sample.school} />
            <PlacePin x={home.x} y={home.y} kind="home" label={sample.home} />
            <defs>
              <mask id="route-mask" maskUnits="userSpaceOnUse">
                <path
                  d={ROUTE}
                  pathLength={1}
                  fill="none"
                  stroke="var(--color-white)"
                  strokeWidth="10"
                  className="route-draw"
                />
              </mask>
            </defs>
            <path d={ROUTE} fill="none" stroke="var(--color-blue)" strokeWidth="4" strokeDasharray="8 7" strokeLinecap="round" mask="url(#route-mask)" />
            <circle cx="196" cy="196" r="7" fill="var(--color-blue)" className={`scr-swap ${on(3)}`} />
            <g className={`scr-swap ${on(1)}`}>
              <MapPill x={58} y={300} text="7:42" tone="blue" />
            </g>
            <g className={`scr-swap ${on(2)}`}>
              <MapPill x={182} y={236} text="7:56" tone="blue" />
            </g>
            <g className={`scr-swap ${on(3)}`}>
              <MapPill x={292} y={196} text="8:05 · Школа" tone="blue" />
            </g>
          </MapArt>
        </div>
        <div className="scr-row scr-row--between">
          <span className="scr-h2">Утро Айданы</span>
          <span className="scr-badge scr-badge--caps">История · не live</span>
        </div>
        <div className="scr-tl">
          {events.map((e, i) => (
            <div key={e.time} className={`scr-tl__item ${on(3 - i)}`}>
              <span className="scr-tl__time">{e.time}</span>
              <span className={`scr-tile scr-tile--round ${e.mint ? "scr-tile--mint" : ""}`}>
                <e.Icon strokeWidth={2} />
              </span>
              <span className="scr-col">
                <span className="scr-tb">{e.title}</span>
                <span className="scr-s">{e.sub}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
      <TabBar active="map" />
    </div>
  );
}

/* 7. Последнее известное местоположение: трекер не в сети */
export function LastKnownScreen({ className = "", style }: ScreenProps) {
  return (
    <div className={`scr ${className}`} style={style}>
      <StatusBar />
      <Head title="Последнее место" back={false} end={<span className="scr-iconbtn scr-iconbtn--blue"><ShieldCheck strokeWidth={1.8} /></span>} />
      <ChildChip badge={<span className="scr-badge scr-badge--amber">Не в сети</span>} />
      <div className="scr-map scr-map--fill" style={{ marginTop: "calc(10 * var(--u))" }}>
        <MapArt fill view={[0, 70, 390, 400]} note={false}>
          <Places />
          <ChildPin x={school.zone.x} y={school.zone.y + 2} offline />
          <MapPill x={school.zone.x} y={school.zone.y + 46} text="Последнее известное" tone="amber" />
        </MapArt>
        <Seg items={["Карта", "Спутник"]} index={0} className="scr-map__seg" />
        <div className="scr-map__banner">
          <TriangleAlert strokeWidth={2} />
          Место могло измениться. Это не live.
        </div>
      </div>
      <div className="scr-sheet">
        <span className="scr-sheet__grip" />
        <div className="scr-row scr-row--between">
          <span className="scr-h1">Последний раз в школе</span>
        </div>
        <span className="scr-row" style={{ gap: "calc(8 * var(--u))" }}>
          <span className="scr-badge scr-badge--amber scr-badge--caps">Не в сети</span>
          <span className="scr-s scr-amber">Обновлено 15 мин назад · 9:26</span>
        </span>
        <span className="scr-btn" style={{ marginTop: "calc(6 * var(--u))" }}>
          <RefreshCw strokeWidth={2} />
          Переподключить
        </span>
      </div>
      <TabBar active="map" />
    </div>
  );
}

/* 8. Привязка трекера: digits — сколько цифр кода уже введено */
export function PairScreen({
  digits = 6,
  connected = true,
  code = "482169",
  className = "",
  style,
}: ScreenProps & { digits?: number; connected?: boolean; code?: string }) {
  return (
    <div className={`scr ${className}`} style={style}>
      <StatusBar />
      <Head title="Привязка трекера" small />
      <p className="scr-sub">Безопасное подключение начинается здесь.</p>
      <div className="scr-body">
        <span className="scr-device-bg">
          <DeviceArt size={92} />
        </span>
        <span className="scr-badge scr-badge--live" style={{ alignSelf: "center" }}>
          <Bluetooth strokeWidth={2} />
          Bluetooth включён · трекер рядом
        </span>
        <div className="scr-steps">
          <div className="scr-step">
            <span className="scr-step__n">1</span>
            <span className="scr-col">
              <span className="scr-tb">Включите трекер</span>
              <span className="scr-s">Удерживайте кнопку 3 секунды.</span>
            </span>
          </div>
          <div className="scr-step">
            <span className="scr-step__n">2</span>
            <span className="scr-col">
              <span className="scr-tb">Введите код</span>
              <span className="scr-s">6 цифр на трекере.</span>
            </span>
          </div>
        </div>
        <div className="scr-code">
          {code.split("").map((d, i) => (
            <span key={i} className="scr-code__slot">
              <span className={`scr-code__digit ${i < digits ? "" : "is-hidden"}`}>{d}</span>
            </span>
          ))}
        </div>
        <span className="scr-s scr-center scr-row">Для: {sample.child}</span>
        <span className={`scr-btn ${connected ? "scr-btn--ok" : ""}`}>
          {connected ? (
            <>
              <Check strokeWidth={2.4} />
              Трекер подключён
            </>
          ) : (
            "Подключить"
          )}
        </span>
      </div>
      <TabBar active="profile" />
    </div>
  );
}

/* 9. GPS-трекеры */
export function TrackersScreen({ className = "", style }: ScreenProps) {
  return (
    <div className={`scr ${className}`} style={style}>
      <StatusBar />
      <Head title="GPS-трекеры" />
      <p className="scr-sub">Маленькое устройство. Надёжная связь.</p>
      <div className="scr-body">
        <div className="scr-card scr-col" style={{ gap: "calc(14 * var(--u))" }}>
          <div className="scr-row">
            <span className="scr-device-bg scr-device-bg--sm">
              <DeviceArt size={54} />
            </span>
            <span className="scr-col">
              <span className="scr-h2">Клипса Айданы</span>
              <span className="scr-s">KEEPO Kids · GPS</span>
              <span className="scr-badge scr-badge--live" style={{ alignSelf: "flex-start", marginTop: "calc(4 * var(--u))" }}>
                Подключено
              </span>
            </span>
          </div>
          <span className="scr-divider" />
          <div className="scr-row scr-row--between">
            <span className="scr-s">Заряд</span>
            <span className="scr-h2">{sample.battery}%</span>
          </div>
          <span className="scr-bar">
            <span className="scr-bar__fill" style={{ width: `${sample.battery}%` }} />
          </span>
          <div className="scr-row scr-row--between">
            <span className="scr-s">ID устройства</span>
            <span className="scr-tb">KPK-4821</span>
          </div>
          <div className="scr-row scr-row--between">
            <span className="scr-s">Последняя синхронизация</span>
            <span className="scr-tb">9:41</span>
          </div>
        </div>
        <span className="scr-btn">Синхронизировать</span>
        <span className="scr-btn scr-btn--soft">Добавить трекер</span>
        <div className="scr-card scr-card--pale scr-row scr-row--top">
          <ShieldCheck className="scr-caps--blue" style={{ width: "calc(20 * var(--u))", height: "calc(20 * var(--u))", color: "var(--color-blue-600)" }} />
          <span className="scr-col">
            <span className="scr-tb">Трекер привязан к вашей семье</span>
            <span className="scr-s" style={{ color: "var(--color-muted-strong)" }}>
              Подключить или удалить его может только родитель.
            </span>
          </span>
        </div>
      </div>
      <TabBar active="profile" />
    </div>
  );
}
