import type { Route } from "./+types";
import { Main } from "~/src/components/Container";
import { metadata } from "~/src/data/metadata";
import InfoSection from "~/src/components/InfoSection";
import MoreWaysToContact from "./MoreWaysToContact";
import Contact from "./Contact";
import Hero from "./Hero";
import Map from "./Map";

export function meta({}: Route.MetaArgs) {
  return metadata.contact();
}

export default function index() {
  return (
    <Main className="bg-[#050B15]">
      <div>
        <Hero />
        <Contact />
        <MoreWaysToContact />
        <Map className="grayscale invert opacity-50 contrast-125" />
      </div>
      <InfoSection
        title="The Nebula Connection"
        desc="Every uplink we receive helps us understand mission parameters, guide cadets, and strengthen the work we do on orbital defense, quantum security, and planetary expansion. Your data, queries, and strategic feedback shape the future we deliver across the stars."
        card={{
          title: "Precision in Partnership, Excellence in Exploration",
          desc: "Each transmission, each request, and each connection brings us one step closer to building a secure, informed, and technologically advanced cosmic society. Reaching out isn’t just communication — it’s the beginning of a mission.",
          extra: (
            <blockquote className="italic font-title font-bold text-2xl text-accent mt-8">
              "Future begins with vision — and grows with your strategic involvement."
            </blockquote>
          ),
        }}
      />
    </Main>
  );
}
