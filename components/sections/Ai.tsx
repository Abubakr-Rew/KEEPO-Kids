import { Satellite } from "lucide-react";
import { ai } from "@/content";
import { Icon } from "../Icon";
import { delay } from "../ui";

export function Ai() {
  return (
    <section id={ai.id} aria-labelledby={`${ai.id}-title`} className="section">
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
                    ? "bg-teal text-sun"
                    : "border-[1.5px] border-line-strong bg-paper text-teal"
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

        {/* распознаваемые состояния: строки с линиями, иконка в строку */}
        <div className="mt-20 grid gap-8 border-t border-line pt-12 lg:mt-28 lg:grid-cols-12 lg:gap-8 lg:pt-16">
          <h3
            className="text-[length:var(--text-title)] leading-tight font-extrabold lg:col-span-4"
            data-reveal
          >
            {ai.statesTitle}
          </h3>
          <ul className="grid sm:grid-cols-2 sm:gap-x-10 lg:col-span-8">
            {ai.states.map((s, i) => (
              <li
                key={s.label}
                className="flex min-h-16 items-center gap-4 border-b border-line py-4"
                data-reveal
                style={delay(i)}
              >
                <Icon name={s.icon} className="size-6 shrink-0 text-teal" />
                <span className="font-display text-lg leading-snug font-extrabold">{s.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* батарея: одно вместилище, два состояния через линию */}
        <div
          className="mt-20 grid gap-8 rounded-[var(--radius-xl)] bg-mist p-7 sm:p-10 lg:mt-28 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-14 lg:p-14"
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
