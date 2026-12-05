import type { ReactNode } from "react";

/** Подсвечивает плейсхолдеры вида [ФОТО УСТРОЙСТВА], чтобы их было видно на странице. */
export function Ph({ children }: { children: string }) {
  const parts = children.split(/(\[[^\]]+\])/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) =>
        /^\[[^\]]+\]$/.test(p) ? (
          <span key={i} className="placeholder">
            {p}
          </span>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

export function SectionHead({
  id,
  title,
  lead,
  children,
  className = "",
}: {
  id: string;
  title: string;
  lead?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`} data-reveal>
      <h2 id={`${id}-title`} className="h2">
        {title}
      </h2>
      {lead && <p className="lead mt-5">{lead}</p>}
      {children}
    </div>
  );
}

/** Задержка для поочерёдного появления элементов списка. */
export const delay = (i: number) => ({ "--reveal-delay": `${i * 100}ms` }) as React.CSSProperties;
