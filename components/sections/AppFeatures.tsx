import { app } from "@/content";
import { Icon } from "../Icon";
import { NotificationsScreen } from "../NotificationsScreen";
import { SectionHead, delay } from "../ui";

export function AppFeatures() {
  return (
    <section id={app.id} aria-labelledby={`${app.id}-title`} className="section bg-sand">
      <div className="container-page grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
        <div>
          <SectionHead id={app.id} title={app.title} lead={app.lead} />
          <ul className="mt-10 divide-y divide-line-strong/70 border-y border-line-strong/70">
            {app.features.map((f, i) => (
              <li key={f.title} className="flex gap-4 py-5" data-reveal style={delay(i)}>
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-surface text-teal ring-1 ring-line">
                  <Icon name={f.icon} className="size-5" />
                </span>
                <span>
                  <span className="block font-display text-lg leading-snug font-extrabold">{f.title}</span>
                  <span className="mt-0.5 block text-ink-soft">{f.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal>
          <NotificationsScreen />
        </div>
      </div>
    </section>
  );
}
