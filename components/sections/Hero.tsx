import { ArrowRight, Check } from "lucide-react";
import { hero } from "@/content";
import { MapScreen } from "../MapScreen";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="container-page grid items-center gap-14 pt-10 pb-16 sm:pt-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:pt-14 lg:pb-20">
        <div>
          <h1
            id="hero-title"
            className="text-[length:var(--text-display)] leading-[1.04] font-extrabold tracking-[-0.025em]"
          >
            {hero.title}
          </h1>
          <p lang="en" className="mt-4 font-display text-[1.375rem] leading-snug font-extrabold text-teal">
            {hero.slogan}
          </p>
          <p className="lead mt-5">{hero.text}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={hero.primaryCta.href} className="btn btn-primary group">
              {hero.primaryCta.label}
              <ArrowRight
                className="size-[1.125rem] transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a href={hero.secondaryCta.href} className="btn btn-ghost">
              {hero.secondaryCta.label}
            </a>
          </div>

          {/* три факта: ровная строка из трёх колонок, без одинокого пункта */}
          <ul className="mt-10 grid gap-3 text-[0.9375rem] leading-snug font-semibold sm:grid-cols-3 sm:gap-6">
            {hero.facts.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <Check className="mt-px size-[1.125rem] shrink-0 text-teal" strokeWidth={2.5} aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-center rounded-[var(--radius-xl)] bg-teal-wash px-5 py-8 sm:py-10">
          <MapScreen />
        </div>
      </div>
    </section>
  );
}
