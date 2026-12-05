import { ArrowUpRight } from "lucide-react";
import { contact, mission } from "@/content";
import { Accent } from "../Accent";
import { Icon } from "../Icon";
import { ChildBackpackArt, HomeArt, SchoolArt } from "../Illustrations";
import { PinChild, WaveEdge } from "../brand/Motifs";

/* Плитка значка KEEPO Kids (520×520): небо, кремовое поле и волна. */
const TILE = "M0 112A112 112 0 0 1 112 0H408A112 112 0 0 1 520 112V408A112 112 0 0 1 408 520H112A112 112 0 0 1 0 408Z";
const CREAM = "M0 112A112 112 0 0 1 112 0H392C352 120 262 232 150 302C96 336 46 368 0 398Z";
const WAVE = "M520 256C452 366 324 452 150 520H408A112 112 0 0 0 520 408Z";

/** Финальная картинка: плитка логотипа, на ней дом, школа и Айдана с рюкзаком. */
function LogoTileScene() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[30rem]" aria-hidden="true">
      <svg viewBox="0 0 520 520" className="absolute inset-0 h-full w-full [filter:var(--drop-tile)]">
        <path d={TILE} fill="var(--color-sky)" />
        <path d={CREAM} fill="var(--color-white)" opacity="0.7" />
        <path d={WAVE} fill="var(--color-wave)" />
        <path
          d="M140 418C200 420 230 380 246 330S300 252 372 236"
          fill="none"
          stroke="var(--color-blue)"
          strokeWidth="6"
          strokeDasharray="12 11"
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute top-[56%] left-[6%] w-[36%]">
        <HomeArt className="h-auto w-full" />
      </div>
      <div className="absolute top-[14%] left-[52%] w-[40%]">
        <SchoolArt className="h-auto w-full" />
      </div>
      <div className="absolute top-[42%] left-[46%] w-[15%]">
        <ChildBackpackArt className="h-auto w-full" />
      </div>
      <div className="absolute top-[4%] left-[12%] w-[13%] -rotate-6">
        <PinChild className="h-auto w-full drop-shadow-sm" />
      </div>
    </div>
  );
}

/** Финал: яркое завершение в тёплых цветах логотипа, контакты крупно. */
export function Contact() {
  const [mail, insta] = [contact.channels.find((c) => c.icon === "mail")!, contact.channels.find((c) => c.icon === "instagram")!];
  return (
    <section id={contact.id} aria-labelledby={`${contact.id}-title`} className="cv-auto relative">
      <WaveEdge fill="var(--color-cream)" back="var(--color-sky)" />
      <div className="bg-cream pb-24 lg:pb-32">
        <div className="container-page grid grid-cols-[minmax(0,1fr)] items-center gap-10 pt-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16 lg:pt-10">
          <div className="order-2 lg:order-1" data-reveal>
            <h2 id={`${contact.id}-title`} className="text-[length:var(--text-display)] leading-[1.02] font-bold tracking-[-0.035em]">
              <Accent text={contact.title} word={contact.accent} />
            </h2>
            <p className="mt-5 max-w-lg text-[clamp(1.0625rem,1rem+0.3vw,1.25rem)] leading-relaxed text-ink-soft">{contact.text}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={insta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary min-h-16 px-6 text-lg"
              >
                <Icon name="instagram" className="size-6" />
                <span className="sr-only">{insta.label} </span>
                {insta.value}
                <ArrowUpRight className="btn__arrow size-5" strokeWidth={2} aria-hidden="true" />
              </a>
              <a href={mail.href} className="btn min-h-16 bg-white px-6 text-lg text-navy shadow-[var(--shadow-card)] hover:-translate-y-0.5 hover:text-blue-700">
                <Icon name="mail" className="size-6 text-blue-600" />
                <span className="sr-only">{mail.label} </span>
                <span className="truncate">{mail.value}</span>
              </a>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <LogoTileScene />
          </div>
        </div>

        <figure className="container-page mt-14 lg:mt-20" data-reveal>
          <div className="border-t border-cream-deep pt-8">
            <blockquote className="font-display max-w-4xl text-[clamp(1.25rem,1.05rem+0.9vw,1.875rem)] leading-snug font-semibold tracking-[-0.02em]">
              «{mission.quote}»
            </blockquote>
            <figcaption className="mt-3 text-ink-soft">{mission.author}</figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
