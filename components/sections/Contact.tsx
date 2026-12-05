import { ArrowUpRight } from "lucide-react";
import { contact } from "@/content";
import { Icon } from "../Icon";
import { Ph } from "../ui";

export function Contact() {
  return (
    <section id={contact.id} aria-labelledby={`${contact.id}-title`} className="section pt-0">
      <div className="container-page">
        <div
          className="grid gap-10 rounded-[var(--radius-xl)] bg-teal px-6 py-12 text-white sm:px-10 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16 lg:p-16"
          data-reveal
        >
          <div>
            <h2 id={`${contact.id}-title`} className="h2">
              {contact.title}
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-white">{contact.text}</p>
          </div>

          <ul className="flex flex-col gap-3">
            {contact.channels.map((c) => {
              const inner = (
                <>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-teal">
                    <Icon name={c.icon} className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.875rem] font-semibold text-white">{c.label}</span>
                    <span className="block truncate font-display text-lg font-extrabold text-white">
                      <Ph>{c.value}</Ph>
                    </span>
                  </span>
                </>
              );
              return (
                <li key={c.label}>
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="group flex min-h-16 items-center gap-4 rounded-[var(--radius-md)] bg-teal-deep px-4 py-3 transition-colors duration-150 hover:bg-[#063f3e]"
                    >
                      {inner}
                      <ArrowUpRight
                        className="size-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <div
                      className="flex min-h-16 items-center gap-4 rounded-[var(--radius-md)] border border-dashed border-white/50 px-4 py-3"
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
