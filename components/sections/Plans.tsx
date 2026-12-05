import { Info } from "lucide-react";
import { plans } from "@/content";
import { Icon } from "../Icon";
import { SectionHead, delay } from "../ui";

export function Plans() {
  return (
    <section id={plans.id} aria-labelledby={`${plans.id}-title`} className="section">
      <div className="container-page">
        <SectionHead id={plans.id} title={plans.title}>
          <p className="mt-5 flex items-start gap-3 rounded-[var(--radius-md)] bg-sun-wash px-4 py-3 font-semibold text-sun-ink">
            <Info className="mt-0.5 size-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            {plans.note}
          </p>
        </SectionHead>

        <ul className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-16 lg:gap-6">
          {plans.items.map((p, i) => {
            const featured = "price" in p;
            return (
              <li
                key={p.title}
                className={`flex flex-col rounded-[var(--radius-lg)] bg-surface p-6 sm:p-7 ${
                  featured ? "ring-2 ring-teal" : "ring-1 ring-line"
                }`}
                data-reveal
                style={delay(i)}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="grid size-11 place-items-center rounded-full bg-teal-wash text-teal">
                    <Icon name={p.icon} className="size-5" />
                  </span>
                  <span className="rounded-full border border-line-strong px-3 py-1 text-[0.8125rem] font-bold text-ink-soft">
                    {plans.badge}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-extrabold">{p.title}</h3>
                {featured && (
                  <p className="mt-2 font-display text-[1.75rem] leading-tight font-black text-teal">{p.price}</p>
                )}
                <p className="mt-3 text-ink-soft">{p.text}</p>
                {p.list.length > 0 && (
                  <ul className="mt-4 flex flex-col gap-2">
                    {p.list.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 font-semibold">
                        <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
