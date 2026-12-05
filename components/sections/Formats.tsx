import type { CSSProperties } from "react";
import { formats } from "@/content";
import { FormatArt } from "../FormatArt";
import { PairScene } from "../scenes/PairScene";

export function Formats() {
  return (
    <section id={formats.id} aria-labelledby={`${formats.id}-title`} className="section bg-white">
      <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-20">
        <div>
          <div className="max-w-xl" data-reveal>
            <h2 id={`${formats.id}-title`} className="h2">
              {formats.title}
            </h2>
            <p className="lead mt-5">{formats.lead}</p>
          </div>

          <ul className="mt-10 grid gap-3 sm:grid-cols-3">
            {formats.items.map((f, i) => (
              <li
                key={f.kind}
                data-reveal
                style={{ "--i": i } as CSSProperties}
                className="flex items-center gap-4 rounded-[var(--radius-card)] bg-bg p-4 sm:flex-col sm:items-start sm:p-5"
              >
                <span className="grid size-16 shrink-0 place-items-center rounded-[var(--radius-control)] bg-white sm:size-20">
                  <FormatArt kind={f.kind} className="size-12 sm:size-14" />
                </span>
                <span>
                  <span className="block text-[length:var(--text-title)] font-semibold">{f.title}</span>
                  <span className="block text-muted">{f.text}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-10 max-w-xl border-t border-line pt-8" data-reveal>
            <h3 className="text-[length:var(--text-title)] font-semibold">{formats.pairTitle}</h3>
            <p className="mt-2 text-muted">{formats.pairText}</p>
          </div>
        </div>

        <PairScene />
      </div>
    </section>
  );
}
