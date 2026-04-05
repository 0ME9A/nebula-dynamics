import type { Route } from "./+types";
import { impactStatsOrbitalHabitats } from "~/src/data/impactStats";
import { metadata } from "~/src/data/metadata";
import Container, { Main } from "~/src/components/Container";
import HabitatObjectives from "./HabitatObjectives";
import ImpactStats from "~/src/components/ImpactStats";
import InfoSection from "~/src/components/InfoSection";
import LivingStandards from "./LivingStandards";
import DeploymentProtocol from "./DeploymentProtocol";
import HabitatSpecializations from "./HabitatSpecializations";
import Hero from "./Hero";

export function meta({}: Route.MetaArgs) {
  return metadata.orbitalHabitats();
}

export default function index() {
  return (
    <Main>
      <Hero />
      <HabitatObjectives />
      <HabitatSpecializations />
      <LivingStandards />
      <Container className="space-y-0! py-0!">
        <ImpactStats
          data={impactStatsOrbitalHabitats}
          noAnimate={{ className: "grid-cols-1! bg-white" }}
          className="bs"
        />
      </Container>
      <DeploymentProtocol />
      <InfoSection
        title={"Join the Mission"}
        desc={
          <>
            <p className="font-semibold">
              Support the Expansion of Human Life:
            </p>
            <ul className="list-disc pl-4">
              <li>Join the Orbital Architecture Guild.</li>
              <li>Sponsor life support module deployments.</li>
              <li>Collaborate on sustainable space ecosystems.</li>
            </ul>
          </>
        }
        card={{
          title: "Life is the most complex architecture.",
          desc: "When we build for life in the void, we build for the ultimate resilience. Through modular habitats and closed-loop systems, we ensure that humanity's reach is as sustainable as it is vast.",
          extra: (
            <blockquote className="font-semibold font-title italic">
              "To stay is to thrive."
            </blockquote>
          ),
        }}
        className="pt-0!"
      />
    </Main>
  );
}
