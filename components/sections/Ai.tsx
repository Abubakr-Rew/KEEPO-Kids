import { ChevronRight, Satellite } from "lucide-react";
import { ai } from "@/content";
import { Icon } from "../Icon";
import { SectionHead, delay } from "../ui";

export function Ai() {
  return (
    <section id={ai.id} aria-labelledby={`${ai.id}-title`} className="section">
      <div className="container-page">
        <SectionHead id={ai.id} title={ai.title} lead={ai.lead} />

        {/* схема: датчик → модель → родитель */}
        <ol className="mt-12 grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch lg:mt-16">
          {ai.pipeline.map((step, i) => (
            <li key={step.title} className="contents">
              {i > 0 && (
                <span className="hidden items-center justify-center text-line-strong md:flex" aria-hidden="true">
                  <ChevronRight className="size-7" />
                </span>
              )}
              <div
                className={`flex gap-4 rounded-[var(--radius-lg)] border p-5 md:flex-col md:p-6 ${
                  i === 1 ? "border-teal bg-teal text-on-teal" : "border-line bg-surface"
                }`}
                data-reveal
                style={delay(i)}
              >
                <span
                  className={`grid size-12 shrink-0 place-items-center rounded-full ${
                    i === 1 ? "bg-on-teal/15 text-sun" : "bg-teal-wash text-teal"
                  }`}
                >
                  <Icon name={step.icon} className="size-6" />
                </span>
                <span>
                  <span className="block font-display text-lg font-extrabold">
                    <span className="sr-only">Шаг {i + 1}. </span>
                    {step.title}
                  </span>
                  <span className={`mt-1 block ${i === 1 ? "text-on-teal" : "text-ink-soft"}`}>{step.text}</span>
                </span>
              </div>
            </li>
          ))}
        </ol>

        {/* распознаваемые состояния */}
        <h3 className="mt-16 text-[1.5rem] font-extrabold lg:mt-24" data-reveal>
          {ai.statesTitle}
        </h3>
        <ul className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {ai.states.map((s, i) => (
            <li
              key={s.label}
              className="flex flex-col items-start gap-4 rounded-[var(--radius-md)] border border-line bg-surface p-4 sm:p-5"
              data-reveal
              style={delay(i)}
            >
              <Icon name={s.icon} className="size-7 text-teal" />
              <span className="font-display leading-tight font-extrabold">{s.label}</span>
            </li>
          ))}
        </ul>

        {/* батарея */}
        <div
          className="mt-16 grid gap-8 rounded-[var(--radius-xl)] bg-sand p-7 sm:p-10 lg:mt-24 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-14 lg:p-14"
          data-reveal
        >
          <div>
            <h3 className="text-[clamp(1.5rem,1.1rem+1.4vw,2.125rem)] leading-tight font-extrabold">
              {ai.battery.title}
            </h3>
            <p className="mt-4 text-ink-soft">{ai.battery.text}</p>
          </div>
          {/* одно вместилище: два состояния разделены линией, без карточек внутри */}
          <dl className="grid divide-y divide-line-strong sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <div className="pb-5 sm:pr-8 sm:pb-0">
              <dt className="flex items-center gap-2 font-semibold text-ink-soft">
                <Icon name="standing" className="size-5" />
                {ai.battery.idle.label}
              </dt>
              <dd className="mt-3 flex items-center gap-2 font-display text-lg font-extrabold">
                <Satellite className="size-5 text-ink-soft" strokeWidth={1.75} aria-hidden="true" />
                {ai.battery.idle.gps}
              </dd>
            </div>
            <div className="pt-5 sm:pt-0 sm:pl-8">
              <dt className="flex items-center gap-2 font-semibold text-ink-soft">
                <Icon name="walking" className="size-5" />
                {ai.battery.moving.label}
              </dt>
              <dd className="mt-3 flex items-center gap-2 font-display text-lg font-extrabold text-teal">
                <Satellite className="size-5" strokeWidth={1.75} aria-hidden="true" />
                {ai.battery.moving.gps}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
