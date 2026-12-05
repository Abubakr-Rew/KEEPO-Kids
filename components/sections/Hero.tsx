import type { CSSProperties } from "react";
import { ArrowRight, Check } from "lucide-react";
import { hero } from "@/content";
import { LogoMark } from "../Logo";
import { MapScreen } from "../MapScreen";
import { HeroStage } from "../motion/HeroStage";
import { HeroWaves } from "../Wave";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** Слово, которое подчёркивает прорисованная линия. */
const KEY = "понимает";

export function Hero() {
  const words = hero.title.split(" ");
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-x-clip">
      <HeroWaves />
      <div className="container-page grid items-center gap-10 pt-8 pb-12 sm:pt-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-6 lg:pt-12 lg:pb-16">
        <div>
          <p lang="en" className="kk-in inline-flex items-center gap-2 rounded-full bg-surface py-1.5 pr-4 pl-1.5 font-display text-[0.9375rem] font-extrabold text-navy shadow-control" style={d(0)}>
            <LogoMark className="size-6" />
            {hero.slogan}
          </p>

          <h1
            id="hero-title"
            className="mt-5 text-[length:var(--text-display)] leading-[1.04] font-extrabold tracking-[-0.025em]"
          >
            {/* каждое слово выезжает из-под маски */}
            <span className="kk-words">
              {words.map((w, i) => (
                <span key={`${w}-${i}`}>
                  <span className={`kk-mask ${w.startsWith(KEY) ? "kk-key" : ""}`}>
                    <span className="kk-word" style={{ "--i": i } as CSSProperties}>
                      {w}
                    </span>
                    {w.startsWith(KEY) && (
                      <svg className="kk-underline" viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                        <path d="M4 13 C 46 5, 92 4, 132 9 S 186 15, 196 7" pathLength={1} />
                      </svg>
                    )}
                  </span>
                  {i < words.length - 1 ? " " : ""}
                </span>
              ))}
            </span>
          </h1>

          <p className="lead kk-in mt-6" style={d(700)}>
            {hero.text}
          </p>

          <div className="kk-in mt-8 flex flex-col gap-3 sm:flex-row" style={d(820)}>
            <a href={hero.primaryCta.href} className="btn btn-primary kk-shine group">
              <span>{hero.primaryCta.label}</span>
              <ArrowRight
                className="size-[1.125rem] transition-transform duration-200 motion-safe:group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <a href={hero.secondaryCta.href} className="btn btn-ghost">
              {hero.secondaryCta.label}
            </a>
          </div>

          <ul className="kk-in mt-9 grid gap-3 text-[0.9375rem] leading-snug font-semibold sm:grid-cols-3 sm:gap-6" style={d(940)}>
            {hero.facts.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <Check className="mt-px size-[1.125rem] shrink-0 text-navy" strokeWidth={2.5} aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <HeroStage>
          <MapScreen />
        </HeroStage>
      </div>
    </section>
  );
}
