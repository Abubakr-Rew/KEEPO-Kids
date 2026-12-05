import { offline } from "@/content";
import { OfflineScene } from "../scenes/OfflineScene";

export function Offline() {
  return (
    <section id={offline.id} aria-labelledby={`${offline.id}-title`} className="section">
      <div className="container-page">
        <OfflineScene />
      </div>
    </section>
  );
}
