import { nav } from "@/content";
import { Header } from "@/components/Header";
import { RevealObserver } from "@/components/RevealObserver";
import { Hero } from "@/components/sections/Hero";
import { Autism, Day } from "@/components/sections/Day";
import { Ai } from "@/components/sections/Ai";
import { Zones } from "@/components/sections/Zones";
import { Offline } from "@/components/sections/Offline";
import { Formats } from "@/components/sections/Formats";
import { Plans } from "@/components/sections/Plans";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-[var(--radius-sm)] bg-navy px-5 py-3 font-semibold text-on-navy focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {nav.skipLink}
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Day />
        <Autism />
        <Ai />
        <Zones />
        <Offline />
        <Formats />
        <Plans />
        <Contact />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
