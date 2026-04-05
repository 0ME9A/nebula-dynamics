import type { Route } from "./+types";
import { Main } from "~/src/components/Container";
import { metadata } from "~/src/data/metadata";
import InfoSection from "~/src/components/InfoSection";
import StellarEnergy from "./_StellarEnergy";
import DeepSpaceLogistics from "./_DeepSpaceLogistics";
import AsteroidMining from "./_AsteroidMining";
import Divider from "~/src/components/Divider";
import QuantumInfrastructure from "./_QuantumInfrastructure";
import MissionProtocols from "./MissionProtocols";
import GalacticCompliance from "./_GalacticCompliance";
import Hero from "./Hero";

export function meta({}: Route.MetaArgs) {
  return metadata.services();
}

export default function index() {
  return (
    <Main>
      <div>
        <Hero />
        <div id="missions" className="scroll-mt-20 bg-accent-dark/20">
          <QuantumInfrastructure />
          <DeepSpaceLogistics />
          <AsteroidMining />
          <StellarEnergy />
        </div>
      </div>
      <GalacticCompliance />
      <div className="bg-accent-dark/20">
        <MissionProtocols />
      </div>
      <InfoSection
        title={"Mission Access"}
        desc={
          <div className="text-light/70">
            <p className="font-black text-accent uppercase tracking-widest text-xs mb-4">
              Secure the frontier of humanity:
            </p>
            <ul className="list-disc pl-4 space-y-2 mt-4 italic font-medium">
              <li>Join our Ventures for active orbital missions.</li>
              <li>Partner through our Strategic Subsidiaries.</li>
              <li>
                Participate in our Lunar Mining and stellar energy initiatives.
              </li>
            </ul>
          </div>
        }
        card={{
          title: "Expanding horizons, securing the future —",
          desc: "When humanity moves beyond Earth, we gain the perspective and technology to solve terrestrial challenges. Through quantum innovation, orbital safety, and sustainable habitats, Nebula Dynamics ensures our species thrives in the void.",
          extra: (
            <blockquote className="font-black font-title italic text-accent text-2xl border-l-4 border-accent pl-6 mt-8">
              "The stars are our destiny; the void is our canvas."
            </blockquote>
          ),
        }}
      />
    </Main>
  );
}
