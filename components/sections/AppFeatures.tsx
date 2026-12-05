import { app } from "@/content";
import { Icon } from "../Icon";
import { NotificationsScreen } from "../NotificationsScreen";
import { SectionHead, delay } from "../ui";

export function AppFeatures() {
  return (
    <section id={app.id} aria-labelledby={`${app.id}-title`} className="section bg-sand">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="lg:col-span-6">
          <SectionHead id={app.id} title={app.title} lead={app.lead} />
          <ul className="mt-10 border-t border-line-strong">
            {app.features.map((f, i) => (
              <li
                key={f.title}
                className="flex items-start gap-4 border-b border-line-strong py-5"
                data-reveal
                style={delay(i)}
              >
                <Icon name={f.icon} className="mt-0.5 size-6 shrink-0 text-teal" />
                <span>
                  <span className="block font-display text-lg leading-snug font-extrabold">{f.title}</span>
                  <span className="mt-0.5 block text-ink-soft">{f.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-5 lg:col-start-8" data-reveal>
          <NotificationsScreen />
        </div>
      </div>
    </section>
  );
}
