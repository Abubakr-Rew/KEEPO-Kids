import type { CSSProperties } from "react";
import { Check } from "lucide-react";
import { plans } from "@/content";
import { Accent } from "../Accent";
import { Icon } from "../Icon";

export function Plans() {
  return (
    <section id={plans.id} aria-labelledby={`${plans.id}-title`} className="section">
      <div className="container-page">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between" data-reveal>
          <h2 id={`${plans.id}-title`} className="h2">
            <Accent text={plans.title} word={plans.accent} />
          </h2>
          <p className="max-w-sm text-ink-soft">{plans.note}</p>
        </div>

        <ul className="mt-10 grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)_minmax(0,1fr)] md:items-start">
          {plans.items.map((p, i) => (
            <li
              key={p.title}
              data-reveal
              style={{ "--i": i } as CSSProperties}
              className={`card flex flex-col p-6 ${"price" in p ? "ring-2 ring-pale-strong md:p-8" : ""}`}
            >
              <span className="badge badge--plan self-start">{plans.badge}</span>
              <h3 className="mt-4 flex items-center gap-2.5 text-[length:var(--text-title)] font-semibold">
                <Icon name={p.icon} className="size-5 shrink-0 text-blue-600" />
                {p.title}
              </h3>
              {"price" in p && <p className="mt-1 text-2xl font-bold tracking-[-0.02em] text-blue-600">{p.price}</p>}
              <p className="mt-2 text-ink-soft">{p.text}</p>
              {p.list.length > 0 && (
                <ul className="mt-4 grid gap-2">
                  {p.list.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-1 size-4 shrink-0 text-green" strokeWidth={2.5} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
