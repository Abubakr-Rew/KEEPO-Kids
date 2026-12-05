import { BellRing, Radar, Siren } from "lucide-react";
import { app } from "@/content";
import { LogoMark } from "./Logo";
import { PhoneFrame } from "./PhoneFrame";

const tones = {
  alert: { wrap: "bg-alert-wash", icon: "bg-alert text-on-teal", title: "text-alert", Icon: Siren },
  warn: { wrap: "bg-sun-wash", icon: "bg-sun text-ink", title: "text-sun-ink", Icon: BellRing },
  info: { wrap: "bg-teal-wash", icon: "bg-teal text-on-teal", title: "text-teal", Icon: Radar },
} as const;

/** Макет экрана уведомлений родительского приложения. */
export function NotificationsScreen() {
  const m = app.mock;
  return (
    <PhoneFrame label={m.ariaLabel}>
      <div className="flex items-center gap-2 px-5 pt-11 pb-4">
        <LogoMark className="size-6" />
        <span className="font-display text-[0.9375rem] font-extrabold">{m.title}</span>
      </div>
      <ul className="flex flex-col gap-2.5 px-3 pb-8">
        {m.items.map((n) => {
          const t = tones[n.tone];
          return (
            <li key={n.title} className={`flex gap-3 rounded-2xl p-3.5 ${t.wrap}`}>
              <span className={`grid size-9 shrink-0 place-items-center rounded-full ${t.icon}`}>
                <t.Icon className="size-[1.125rem]" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className={`block font-display text-[0.9375rem] leading-tight font-extrabold ${t.title}`}>
                  {n.title}
                </span>
                <span className="mt-0.5 block text-[0.8125rem] leading-snug text-ink">{n.text}</span>
              </span>
            </li>
          );
        })}
        {/* «тихая» часть ленты: обычный день не шумит */}
        <li className="mt-2 flex flex-col gap-2 px-1.5" aria-hidden="true">
          <span className="h-2.5 w-3/4 rounded-full bg-line" />
          <span className="h-2.5 w-1/2 rounded-full bg-line" />
        </li>
      </ul>
    </PhoneFrame>
  );
}
