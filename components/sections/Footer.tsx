import { ArrowUp } from "lucide-react";
import { contact, footer, nav } from "@/content";
import { Logo } from "../brand/Logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-navy bg-navy text-on-navy">
      <div className="container-page grid gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start lg:py-14">
        <div>
          <Logo tone="light" className="h-9 w-auto" />
          <p lang="en" className="mt-4 font-semibold text-on-navy">
            {footer.tagline}
          </p>
          <p className="mt-1 text-on-navy-soft">{footer.note}</p>
        </div>

        <nav aria-label="Навигация в подвале">
          <ul className="grid grid-cols-2 gap-x-8 sm:flex sm:flex-wrap sm:gap-x-2">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-flex min-h-11 items-center text-on-navy-soft transition-colors hover:text-on-navy sm:px-3">
                  {l.label}
                </a>
              </li>
            ))}
            {contact.channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="inline-flex min-h-11 items-center text-on-navy-soft transition-colors hover:text-on-navy sm:px-3"
                >
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container-page">
        <div className="flex flex-col-reverse items-start justify-between gap-4 border-t border-navy-line py-6 text-[0.9375rem] text-on-navy-soft sm:flex-row sm:items-center">
          <p>
            © {year} KEEPO. {footer.rights}
          </p>
          <a href="#top" className="-ml-2 inline-flex min-h-11 items-center gap-1.5 px-2 font-semibold text-on-navy transition-colors hover:text-signal">
            <ArrowUp className="size-4" strokeWidth={1.75} aria-hidden="true" />
            {footer.toTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
