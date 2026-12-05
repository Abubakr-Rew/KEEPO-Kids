import { ArrowRight, Check } from "lucide-react";
import { hero } from "@/content";
import { MapScreen } from "../MapScreen";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="container-page grid items-center gap-14 pt-10 pb-16 sm:pt-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:pt-20 lg:pb-28">
        <div>
          <p lang="en" className="inline-flex items-center gap-2.5 font-display text-[0.9375rem] font-extrabold text-teal">
            <span className="size-2.5 rounded-full bg-sun ring-4 ring-sun-wash" aria-hidden="true" />
            {hero.slogan}
          </p>
          <h1
            id="hero-title"
            className="mt-5 text-[clamp(2.375rem,1.5rem+4.2vw,4.25rem)] leading-[1.04] font-black tracking-[-0.025em]"
          >
            {hero.title}
          </h1>
          <p className="lead mt-6">{hero.text}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={hero.primaryCta.href} className="btn btn-primary group">
              {hero.primaryCta.label}
              <ArrowRight
                className="size-[1.125rem] transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a href={hero.secondaryCta.href} className="btn btn-ghost">
              {hero.secondaryCta.label}
            </a>
          </div>

          <ul className="mt-10 flex flex-col gap-3 text-[0.9375rem] font-semibold sm:flex-row sm:flex-wrap sm:gap-x-6">
            {hero.facts.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <Check className="size-[1.125rem] text-teal" strokeWidth={2.5} aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          {/* кольца геозоны — фирменный мотив */}
          <svg
            viewBox="0 0 600 600"
            className="pointer-events-none absolute top-1/2 left-1/2 -z-10 w-[150%] max-w-none -translate-x-1/2 -translate-y-1/2"
            aria-hidden="true"
            focusable="false"
          >
            <circle cx="300" cy="300" r="290" fill="none" stroke="var(--color-line)" strokeWidth="1.5" />
            <circle cx="300" cy="300" r="215" fill="none" stroke="var(--color-line)" strokeWidth="1.5" strokeDasharray="6 8" />
            <circle cx="300" cy="300" r="140" fill="var(--color-teal-wash)" />
          </svg>
          <MapScreen />
        </div>
      </div>
    </section>
  );
}
