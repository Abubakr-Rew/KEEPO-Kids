import type { CSSProperties } from "react";
import { ArrowRight, Check } from "lucide-react";
import { hero } from "@/content";
import { HeroOrbit } from "../scenes/HeroOrbit";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-x-clip">
      <div className="container-page grid items-center gap-4 pt-8 sm:pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-8 lg:pt-6">
        <div className="max-w-xl">
          <h1
            id="hero-title"
            className="hero-in text-[length:var(--text-display)] leading-[1.06] font-bold tracking-[-0.035em]"
            style={d(100)}
          >
            {hero.title}
          </h1>

          <p className="lead hero-in mt-5" style={d(260)}>
            {hero.text}
          </p>

          <div className="hero-in mt-8 flex flex-col gap-3 sm:flex-row" style={d(400)}>
            <a href={hero.primaryCta.href} className="btn btn-primary">
              {hero.primaryCta.label}
              <ArrowRight className="btn__arrow size-[1.125rem]" strokeWidth={2} aria-hidden="true" />
            </a>
            <a href={hero.secondaryCta.href} className="btn btn-secondary">
              {hero.secondaryCta.label}
            </a>
          </div>

          <ul className="hero-in mt-8 grid gap-2.5 text-[0.9375rem] font-medium sm:grid-cols-3 sm:gap-4" style={d(520)}>
            {hero.facts.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <Check className="mt-0.5 size-[1.125rem] shrink-0 text-green" strokeWidth={2.5} aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <HeroOrbit />
      </div>
    </section>
  );
}
