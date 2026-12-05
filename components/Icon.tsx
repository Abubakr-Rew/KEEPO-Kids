import {
  ArrowDownToLine,
  BatteryMedium,
  BellRing,
  Building2,
  Bus,
  Link2Off,
  Mail,
  Map,
  Microchip,
  PersonRunning,
  PersonStanding,
  PersonWalking,
  Radar,
  Route,
  Send,
  Siren,
  Smartphone,
  Tag,
  Users,
  Vibrate,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";
import type { IconKey } from "@/content";

// В lucide нет логотипов брендов, поэтому значок Instagram нарисован отдельно
function InstagramGlyph(props: LucideProps) {
  const { size = 24, strokeWidth = 2, ...rest } = props;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

const map: Record<IconKey, LucideIcon | typeof InstagramGlyph> = {
  map: Map,
  geofence: Radar,
  bell: BellRing,
  sos: Siren,
  battery: BatteryMedium,
  standing: PersonStanding,
  walking: PersonWalking,
  running: PersonRunning,
  fall: ArrowDownToLine,
  transport: Bus,
  detached: Link2Off,
  sensor: Vibrate,
  chip: Microchip,
  parent: Smartphone,
  route: Route,
  contacts: Users,
  device: Tag,
  building: Building2,
  mail: Mail,
  instagram: InstagramGlyph,
  telegram: Send,
};

export function Icon({ name, ...props }: { name: IconKey } & LucideProps) {
  const Cmp = map[name];
  return <Cmp aria-hidden="true" focusable="false" strokeWidth={1.75} {...props} />;
}
