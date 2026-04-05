import type { Route } from "./+types";
import { impactStatsAsteroidMining } from "~/src/data/impactStats";
import { metadata } from "~/src/data/metadata";
import Container, { Main } from "~/src/components/Container";
import MiningObjectives from "./MiningObjectives";
import ImpactStats from "~/src/components/ImpactStats";
import InfoSection from "~/src/components/InfoSection";
import ResourcePriorities from "./ResourcePriorities";
import ExtractionProtocol from "./ExtractionProtocol";
import Hero from "./Hero";

export function meta({}: Route.MetaArgs) {
  return metadata.asteroidMining();
}

export default function index() {
  return (
    <Main>
      <Hero />
      <MiningObjectives />
      <ResourcePriorities />
      <ExtractionProtocol />
      <Container className="space-y-0! py-0!">
        <ImpactStats
          data={impactStatsAsteroidMining}
          animate={{
            className: "lg:grid-cols-4!",
          }}
          noAnimate={{ className: "grid-cols-1! bg-white" }}
          className="bs"
        />
      </Container>
      <InfoSection
        title={"Partner with Nebula Extraction"}
        desc={
          <>
            <p className="font-semibold">
              Join the elite circle of industrial partners securing the
              resources for the next century of expansion.
            </p>
            <ul className="list-disc pl-4 space-y-1">
              <li>Inaugurate commercial mining corridors in the belt.</li>
              <li>Sponsor autonomous refinery deployment cycles.</li>
              <li>Apply for strategic resource distribution contracts.</li>
            </ul>
          </>
        }
        card={{
          title: "Supplying the bedrock of interstellar civilization.",
          desc: "Our Asteroid Mining program is the engine of the new economy, providing the raw materials that allow humanity to build, fuel, and sustain itself beyond the confines of the Earth.",
          extra: (
            <blockquote className="font-semibold font-title italic text-accent">
              "To own the belt is to own the future of progress."
            </blockquote>
          ),
        }}
      />
    </Main>
  );
}
