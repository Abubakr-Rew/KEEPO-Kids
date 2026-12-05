import { Satellite } from "lucide-react";
import { ai } from "@/content";
import { Icon } from "../Icon";
import { delay } from "../ui";
import { AiStory } from "../motion/AiStory";
import { WaveDivider } from "../Wave";

export function Ai() {
  return (
    <section id={ai.id} aria-labelledby={`${ai.id}-title`} className="on-navy section relative bg-navy text-ink">
      <WaveDivider side="top" className="text-navy" />
      <WaveDivider side="bottom" className="text-navy" />
      <div className="container-page">
        {/* шапка секции: заголовок слева, вводная справа */}
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8" data-reveal>
          <h2 id={`${ai.id}-title`} className="h2 lg:col-span-5">
            {ai.title}
          </h2>
          <p className="lead lg:col-span-6 lg:col-start-7">{ai.lead}</p>
        </div>

        {/* схема: датчик → модель на устройстве → родитель */}
        <ol className="relative mt-14 grid gap-8 md:grid-cols-3 md:gap-8 lg:mt-20">
          <span
            className="absolute top-7 right-[16.66%] left-[16.66%] hidden h-px bg-line-strong md:block"
            aria-hidden="true"
          />
          {ai.pipeline.map((step, i) => (
            <li
              key={step.title}
              className="relative flex gap-5 md:flex-col md:items-center md:gap-5 md:text-center"
              data-reveal
              style={delay(i)}
            >
              <span
                className={`relative grid size-14 shrink-0 place-items-center rounded-full ${
                  i === 1
                    ? "bg-gold-bright text-navy"
                    : "border-[1.5px] border-line-strong bg-paper text-sky"
                }`}
              >
                <Icon name={step.icon} className="size-6" />
              </span>
              <span className="md:max-w-[16rem]">
                <span className="block font-display text-[length:var(--text-title)] leading-tight font-extrabold">
                  {step.title}
                </span>
                <span className="mt-1.5 block text-ink-soft">{step.text}</span>
              </span>
            </li>
          ))}
        </ol>

        {/* скролл-история: состояние → что видит родитель */}
        <AiStory />

        {/* батарея: одно вместилище, два состояния через линию */}
        <div
          className="kk-spot mt-20 grid gap-8 rounded-[var(--radius-xl)] bg-mist p-7 sm:p-10 lg:mt-28 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-14 lg:p-14"
          data-reveal
        >
          <div>
            <h3 className="text-[clamp(1.5rem,1.1rem+1.4vw,2.125rem)] leading-tight font-extrabold">
              {ai.battery.title}
            </h3>
            <p className="mt-4 text-ink-soft">{ai.battery.text}</p>
          </div>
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
              <dd className="mt-3 flex items-center gap-2 font-display text-lg font-extrabold text-sky">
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
