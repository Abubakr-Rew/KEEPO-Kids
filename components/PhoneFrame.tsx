import type { ReactNode } from "react";

/** Корпус телефона для макетов экранов. Весь макет — одно изображение для скринридера. */
export function PhoneFrame({
  label,
  children,
  className = "",
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative mx-auto w-full max-w-[19rem] rounded-[2.75rem] bg-ink p-2.5 shadow-device ${className}`}
    >
      <div className="relative overflow-hidden rounded-[2.25rem] bg-paper" aria-hidden="true">
        <div className="absolute top-2.5 left-1/2 z-20 h-5 w-20 -translate-x-1/2 rounded-full bg-ink" />
        {children}
      </div>
    </div>
  );
}
