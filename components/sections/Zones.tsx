import { zones } from "@/content";
import { ZonesScene } from "../scenes/ZonesScene";

export function Zones() {
  return (
    <section id={zones.id} aria-labelledby={`${zones.id}-title`} className="section overflow-x-clip bg-white">
      <div className="container-page">
        <ZonesScene />
      </div>
    </section>
  );
}
