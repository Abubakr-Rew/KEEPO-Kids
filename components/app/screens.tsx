import type { CSSProperties } from "react";
import { Bell, House, Pencil, Plus, School, Trash2 } from "lucide-react";
import { sample } from "@/content";
import { Avatar, ChildPin, DeviceArt, Head, MapArt, MapPill, PLACES, PlacePin, Seg, StatusBar, TabBar, Toggle } from "./kit";

/*
 * Экраны приложения KEEPO Kids по UI kit, на русском и с примером данных.
 * На лендинге телефон показывает «героическое состояние»: один крупный главный
 * элемент (карта с геозоной и Live, код из 6 цифр), а мелкий второстепенный UI
 * убран. Главная карточка (уведомление, статус) выносится за пределы экрана.
 */

type ScreenProps = { className?: string; style?: CSSProperties };

const { school, home } = PLACES;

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

/* Живая карта, крупно: ребёнок, геозона «Школа» и бейдж Live. */
export function HeroMapScreen({ status = "school", className = "", style }: ScreenProps & { status?: "way" | "school" }) {
  const atSchool = status === "school";
  const child = atSchool ? { x: school.zone.x, y: school.zone.y + 2 } : { x: 136, y: 262 };
  return (
    <div className={`scr ${className}`} style={style}>
      <StatusBar />
      <div className="scr-hero-top">
        <span className="scr-row" style={{ gap: "calc(10 * var(--u))" }}>
          <Avatar size={46} />
          <span className="scr-hero-name">{sample.child}</span>
        </span>
        <span className="scr-live">
          <span className="scr-live__dot" />
          Live
        </span>
      </div>
      <div className="scr-map scr-map--fill">
        <MapArt fill note={false} view={[0, 90, 390, 380]}>
          <Places />
          <g className="scr-child" style={{ transform: `translate(${child.x}px, ${child.y}px)` }}>
            <g transform="scale(1.3)">
              <ChildPin x={0} y={0} />
            </g>
          </g>
          <g className={`scr-swap ${atSchool ? "" : "is-hidden"}`}>
            <MapPill x={school.zone.x} y={school.zone.y + 52} text={`${sample.child} · Live`} />
          </g>
        </MapArt>
      </div>
      <div className="scr-sheet scr-sheet--hero">
        <span className="scr-sheet__grip" />
        <span className="scr-hero-status">{atSchool ? "В школе" : "В пути"}</span>
        <span className="scr-hero-sub">{atSchool ? "Школа, обновлено 12 с назад" : "Дом → Школа, 12 с назад"}</span>
        <span className="scr-hero-note">{sample.mapNote}</span>
      </div>
      <span className="scr-homebar" />
    </div>
  );
}

/* Привязка трекера, крупно: код из 6 цифр. digits — сколько цифр уже введено. */
export function PairCodeScreen({
  digits = 6,
  code = "482169",
  className = "",
  style,
}: ScreenProps & { digits?: number; code?: string }) {
  return (
    <div className={`scr ${className}`} style={style}>
      <StatusBar />
      <Head title="Привязка трекера" small />
      <div className="scr-pair">
        <span className="scr-device-bg">
          <DeviceArt size={96} />
        </span>
        <span className="scr-hero-status scr-center">Введите код</span>
        <span className="scr-hero-sub scr-center">6 цифр на трекере</span>
        <div className="scr-code scr-code--hero">
          {code.split("").map((d, i) => (
            <span key={i} className="scr-code__slot">
              <span className={`scr-code__digit ${i < digits ? "" : "is-hidden"}`}>{d}</span>
            </span>
          ))}
        </div>
        <span className="scr-hero-sub scr-center">Для: {sample.child}</span>
      </div>
      <span className="scr-homebar" />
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

