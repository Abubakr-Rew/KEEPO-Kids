import type { ReactNode } from "react";

/**
 * Корпус телефона для макета экрана. Весь макет — одно изображение для скринридера.
 * slot: имя слота hallmark; window.hallmarkSlots({ [slot]: "/screens/map.png" })
 * заменит нарисованный экран настоящим скриншотом приложения.
 */
export function PhoneFrame({
  label,
  slot,
  children,
  className = "",
}: {
  label: string;
  slot?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative mx-auto w-full max-w-[18.75rem] rounded-[2.75rem] bg-navy-deeper p-2.5 shadow-device ${className}`}
    >
      <div
        className="on-light relative overflow-hidden rounded-[2.25rem] bg-paper"
        data-slot={slot}
        data-alt={label}
        aria-hidden="true"
      >
        <div className="absolute top-2.5 left-1/2 z-20 h-5 w-20 -translate-x-1/2 rounded-full bg-navy-deeper" data-keep />
        {children}
      </div>
    </div>
  );
}
