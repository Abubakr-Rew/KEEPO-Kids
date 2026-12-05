import { offline } from "@/content";
import { WaveShape } from "../brand/Motifs";
import { OfflineScene } from "../scenes/OfflineScene";

export function Offline() {
  return (
    <section id={offline.id} aria-labelledby={`${offline.id}-title`} className="section relative overflow-hidden">
      {/* большая волна из значка за контентом */}
      <WaveShape className="absolute right-0 bottom-0 h-[75%] w-[min(60rem,90%)] opacity-60" />
      <div className="container-page relative">
        <OfflineScene />
      </div>
    </section>
  );
}
