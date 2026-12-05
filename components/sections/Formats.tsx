import { formats } from "@/content";
import { FormatArt } from "../FormatArt";
import { SectionHead, delay } from "../ui";

export function Formats() {
  return (
    <section id={formats.id} aria-labelledby={`${formats.id}-title`} className="section border-t border-line">
      <div className="container-page">
        <SectionHead id={formats.id} title={formats.title} lead={formats.lead} />
        <ul className="mt-12 grid gap-4 sm:grid-cols-3 sm:gap-6 lg:mt-16 lg:gap-10">
          {formats.items.map((f, i) => (
            <li key={f.kind} className="flex items-center gap-5 sm:block" data-reveal style={delay(i)}>
              <div className="w-36 shrink-0 rounded-[var(--radius-lg)] bg-surface px-3 py-4 ring-1 ring-line sm:w-auto sm:px-6 sm:py-8">
                <FormatArt kind={f.kind} />
              </div>
              <div>
                <h3 className="text-xl font-extrabold sm:mt-5">{f.title}</h3>
                <p className="mt-1 text-ink-soft">{f.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
