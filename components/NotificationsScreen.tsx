import { BellRing, Radar, Siren } from "lucide-react";
import { app } from "@/content";
import { LogoMark } from "./Logo";

const tones = {
  alert: { icon: "text-alert", title: "text-alert", Icon: Siren },
  warn: { icon: "text-gold-ink", title: "text-gold-ink", Icon: BellRing },
  info: { icon: "text-navy", title: "text-navy", Icon: Radar },
} as const;

/** Лента уведомлений родительского приложения: одна поверхность, строки через линию. */
export function NotificationsScreen() {
  const m = app.mock;
  return (
    <figure>
      <div className="rounded-[var(--radius-lg)] bg-surface shadow-soft">
        <div className="flex items-center gap-2.5 border-b border-line px-5 py-4 sm:px-6">
          <LogoMark className="size-6" />
          <span className="font-display text-base font-extrabold">{m.title}</span>
        </div>
        <ul>
          {m.items.map((n, i) => {
            const t = tones[n.tone];
            return (
              <li
                key={n.title}
                className={`flex gap-4 px-5 py-5 sm:px-6 ${i < m.items.length - 1 ? "border-b border-line" : ""}`}
              >
                <t.Icon className={`mt-0.5 size-6 shrink-0 ${t.icon}`} strokeWidth={1.75} aria-hidden="true" />
                <span className="min-w-0">
                  <span className={`block font-display text-lg leading-tight font-extrabold ${t.title}`}>
                    {n.title}
                  </span>
                  <span className="mt-1 block text-ink">{n.text}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      <figcaption className="mt-3 text-[0.9375rem] text-ink-soft">{m.caption}</figcaption>
    </figure>
  );
}
