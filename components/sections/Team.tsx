import { team } from "@/content";
import { Ph, delay } from "../ui";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join("");
}

/** Компактный состав: список через линии, инициалы вместо фото. */
export function Team() {
  return (
    <section id={team.id} aria-labelledby={`${team.id}-title`} className="section">
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4" data-reveal>
          <h2 id={`${team.id}-title`} className="h2">
            {team.title}
          </h2>
          <p className="lead mt-4">{team.lead}</p>
        </div>

        {/* 6 человек: ровно 3 + 3 в две колонки, координатор первый и с закрашенным кружком */}
        <ul className="grid border-t border-line sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-3 sm:gap-x-10 lg:col-span-8">
          {team.members.map((m, i) => (
            <li
              key={m.name}
              className="flex min-h-20 items-center gap-4 border-b border-line py-4"
              data-reveal
              style={delay(i)}
            >
              {/* плейсхолдер вместо фото */}
              <span
                className={`grid size-12 shrink-0 place-items-center rounded-full font-display text-base font-extrabold ${
                  i === 0 ? "bg-teal text-on-teal" : "bg-teal-wash text-teal"
                }`}
                aria-hidden="true"
              >
                {initials(m.name)}
              </span>
              <span className="min-w-0">
                <span className="block font-display text-lg leading-snug font-extrabold">
                  {m.name}
                </span>
                {m.role && (
                  <span className="block text-[0.9375rem] text-ink-soft">
                    <Ph>{m.role}</Ph>
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
