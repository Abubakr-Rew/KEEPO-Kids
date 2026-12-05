import { ArrowUp } from "lucide-react";
import { footer, nav } from "@/content";
import { Logo } from "../Logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-navy bg-navy-deeper text-ink">
      <div className="container-page grid gap-10 py-12 lg:grid-cols-[1fr_auto] lg:items-start lg:py-16">
        <div>
          <Logo tone="light" />
          <p lang="en" className="mt-4 font-display font-extrabold text-sky">
            {footer.tagline}
          </p>
          <p className="mt-1 text-ink-soft">{footer.note}</p>
        </div>

        <nav aria-label="Навигация в подвале">
          <ul className="grid grid-cols-2 gap-x-8 sm:flex sm:flex-wrap sm:gap-x-2">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="inline-flex min-h-11 items-center font-semibold text-ink-soft transition-colors hover:text-ink sm:px-3"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container-page">
      <div className="flex flex-col-reverse items-start justify-between gap-4 border-t border-line py-6 text-[0.9375rem] text-ink-soft sm:flex-row sm:items-center">
        <p>
          © {year} KEEPO. {footer.rights}
        </p>
        <a
          href="#top"
          className="-ml-2 inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 font-semibold text-ink transition-colors hover:text-sky"
        >
          <ArrowUp className="size-4" strokeWidth={1.75} aria-hidden="true" />
          {footer.toTop}
        </a>
      </div>
      </div>
    </footer>
  );
}
