import { ArrowUpRight } from "lucide-react";
import { contact, mission } from "@/content";
import { Icon } from "../Icon";

/** Финал: миссия команды и контакты. */
export function Contact() {
  return (
    <section id={contact.id} aria-labelledby={`${contact.id}-title`} className="section pt-0">
      <div className="container-page grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
        <figure data-reveal>
          <blockquote className="text-[clamp(1.25rem,1.05rem+0.9vw,1.75rem)] leading-snug tracking-[-0.015em]">
            «{mission.quote}»
          </blockquote>
          <figcaption className="mt-4 text-muted">{mission.author}</figcaption>
        </figure>

        <div className="on-navy rounded-[var(--radius-block)] bg-navy p-7 text-on-navy sm:p-10" data-reveal>
          <h2 id={`${contact.id}-title`} className="h2">
            {contact.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-on-navy-soft">{contact.text}</p>
          <ul className="mt-7 grid grid-cols-[minmax(0,1fr)] gap-2">
            {contact.channels.map((c) => {
              const external = c.href.startsWith("http");
              return (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="group flex min-h-16 items-center gap-4 rounded-[var(--radius-control)] bg-navy-raised px-4 py-3 transition-colors duration-150 hover:bg-navy-line"
                  >
                    <span
                      className="grid size-11 shrink-0 place-items-center rounded-[var(--radius-sm)] bg-white text-navy"
                      {...(c.iconLabel ? { role: "img", "aria-label": c.iconLabel } : {})}
                    >
                      <Icon name={c.icon} className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm text-on-navy-soft">{c.label}</span>
                      <span className="block truncate text-lg font-semibold">{c.value}</span>
                    </span>
                    <ArrowUpRight
                      className="size-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
