import { Check, Minus } from "lucide-react";
import { solution } from "@/content";
import { SectionHead } from "../ui";

export function Solution() {
  const c = solution.compare;
  return (
    <section id={solution.id} aria-labelledby={`${solution.id}-title`} className="section bg-teal-wash">
      <div className="container-page">
        <SectionHead id={solution.id} title={solution.title} lead={solution.lead} />

        <figure className="mt-14 lg:mt-20" data-reveal>
          <blockquote className="font-display text-[clamp(1.75rem,1.1rem+2.8vw,3.25rem)] leading-[1.12] font-extrabold tracking-[-0.02em]">
            <p className="text-ink-soft">{solution.quote.before}</p>
            <p className="text-teal">{solution.quote.after}</p>
          </blockquote>
        </figure>

        <div className="mt-14 overflow-hidden rounded-[var(--radius-lg)] border border-line bg-surface lg:mt-20" data-reveal>
          <table className="w-full border-collapse text-left text-[0.9375rem] sm:text-base">
            <caption className="sr-only">{c.caption}</caption>
            <thead>
              <tr className="border-b border-line">
                <td className="hidden w-[30%] sm:table-cell" />
                {c.columns.slice(1).map((col, i) => (
                  <th
                    key={col}
                    scope="col"
                    className={`px-4 py-4 font-display text-base font-extrabold sm:px-6 sm:text-lg ${
                      i === 1 ? "text-teal" : "text-ink-soft"
                    }`}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            {c.rows.map((r) => (
              <tbody key={r.label} className="border-b border-line last:border-b-0">
                {/* на мобильных подпись строки выносится над ячейками */}
                <tr className="sm:hidden">
                  <th scope="colgroup" colSpan={2} className="px-4 pt-4 text-[0.8125rem] font-bold tracking-wide text-ink-soft uppercase">
                    {r.label}
                  </th>
                </tr>
                <tr>
                  <th scope="row" className="hidden px-6 py-5 align-top font-semibold sm:table-cell">
                    {r.label}
                  </th>
                  <td className="px-4 pt-2 pb-4 align-top text-ink-soft sm:px-6 sm:py-5">
                    <span className="flex gap-2">
                      <Minus className="mt-[0.2em] size-4 shrink-0" aria-hidden="true" />
                      {r.regular}
                    </span>
                  </td>
                  <td className="px-4 pt-2 pb-4 align-top font-semibold sm:px-6 sm:py-5">
                    <span className="flex gap-2">
                      <Check className="mt-[0.2em] size-4 shrink-0 text-teal" strokeWidth={2.75} aria-hidden="true" />
                      {r.keepo}
                    </span>
                  </td>
                </tr>
              </tbody>
            ))}
          </table>
        </div>
      </div>
    </section>
  );
}
