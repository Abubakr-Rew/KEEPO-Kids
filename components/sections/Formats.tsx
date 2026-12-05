import { formats } from "@/content";
import { FormatArt } from "../FormatArt";
import { Ph, SectionHead, delay } from "../ui";

export function Formats() {
  return (
    <section id={formats.id} aria-labelledby={`${formats.id}-title`} className="section border-t border-line">
      <div className="container-page">
        <SectionHead id={formats.id} title={formats.title} lead={formats.lead} />

        <figure className="mt-12 lg:mt-16" data-reveal>
          {/* одна общая схема на всю ширину; слот "device-photo" примет фото устройства */}
          <div
            className="grid grid-cols-3 gap-3 rounded-[var(--radius-xl)] bg-mist px-3 py-8 sm:gap-8 sm:px-10 sm:py-12 lg:px-16 lg:py-14"
            data-slot="device-photo"
            data-alt={formats.diagramLabel}
            role="img"
            aria-label={formats.diagramLabel}
          >
            {formats.items.map((f) => (
              <div key={f.kind} className="mx-auto w-full max-w-[15rem]">
                <FormatArt kind={f.kind} />
              </div>
            ))}
          </div>
          <figcaption className="mt-3 text-[0.9375rem] text-ink-soft">
            <Ph>{formats.photoCaption}</Ph>
          </figcaption>
        </figure>

        {/* подписи стоят под своими схемами */}
        <ul className="mt-8 grid grid-cols-3 gap-3 sm:gap-8 sm:px-10 lg:px-16">
          {formats.items.map((f, i) => (
            <li key={f.kind} className="text-center" data-reveal style={delay(i)}>
              <h3 className="text-[length:var(--text-title)] leading-tight font-extrabold">{f.title}</h3>
              <p className="mt-1 text-[0.9375rem] text-ink-soft sm:text-base">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
