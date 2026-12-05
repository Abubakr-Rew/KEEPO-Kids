import { nav } from "@/content";
import { Header } from "@/components/Header";
import { RevealObserver } from "@/components/RevealObserver";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/motion/Marquee";
import { Problem } from "@/components/sections/Problem";
import { Solution } from "@/components/sections/Solution";
import { Ai } from "@/components/sections/Ai";
import { Formats } from "@/components/sections/Formats";
import { AppFeatures } from "@/components/sections/AppFeatures";
import { Plans } from "@/components/sections/Plans";
import { Mission } from "@/components/sections/Mission";
import { Team } from "@/components/sections/Team";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-ink px-5 py-3 font-semibold text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {nav.skipLink}
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Marquee />
        <Problem />
        <Solution />
        <Ai />
        <Formats />
        <AppFeatures />
        <Plans />
        <Mission />
        <Team />
        <Contact />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
