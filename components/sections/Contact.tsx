import { ArrowUpRight } from "lucide-react";
import { contact } from "@/content";
import { Icon } from "../Icon";
import { Ph } from "../ui";

export function Contact() {
  return (
    <section id={contact.id} aria-labelledby={`${contact.id}-title`} className="section pt-0">
      <div className="container-page">
        <div
          className="on-navy kk-spot grid gap-10 rounded-[var(--radius-xl)] bg-navy px-6 py-12 text-on-navy sm:px-10 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16 lg:p-16"
          data-reveal
        >
          <div>
            <h2 id={`${contact.id}-title`} className="h2">
              {contact.title}
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-on-navy">{contact.text}</p>
          </div>

          <ul className="border-t border-on-navy/30">
            {contact.channels.map((c) => {
              const inner = (
                <>
                  <span
                    className="grid size-11 shrink-0 place-items-center rounded-full bg-on-navy text-navy"
                    {...(c.iconLabel ? { role: "img", "aria-label": c.iconLabel } : {})}
                  >
                    <Icon name={c.icon} className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.875rem] font-semibold text-on-navy">{c.label}</span>
                    <span className="block truncate font-display text-lg font-extrabold text-on-navy">
                      <Ph>{c.value}</Ph>
                    </span>
                  </span>
                </>
              );
              return (
                <li key={c.label} className="border-b border-on-navy/30">
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="group -mx-3 flex min-h-16 items-center gap-4 rounded-[var(--radius-md)] px-3 py-3 transition-colors duration-150 hover:bg-navy-deep"
                    >
                      {inner}
                      <ArrowUpRight
                        className="size-5 shrink-0 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <div
                      className="flex min-h-16 items-center gap-4 py-3"
                      title={contact.placeholderHint}
                    >
                      {inner}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
