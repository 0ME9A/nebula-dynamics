import type { Route } from "./+types";
import { impactStatsQuantumInfrastructure } from "~/src/data/impactStats";
import { metadata } from "~/src/data/metadata";
import Container, { Main } from "~/src/components/Container";
import ImpactStats from "~/src/components/ImpactStats";
import InfoSection from "~/src/components/InfoSection";
import MissionObjectives from "./MissionObjectives";
import MissionActivities from "./MissionActivities";
import Divider from "~/src/components/Divider";
import AllianceFocus from "./AllianceFocus";
import Hero from "./Hero";
import ButtonLink from "~/src/components/Extended/ButtonLink";

export function meta({}: Route.MetaArgs) {
  return metadata.quantumInfrastructure();
}

export default function index() {
  return (
    <Main>
      <Hero />
      <MissionObjectives />
      <Divider />
      <AllianceFocus />
      <Divider />
      <MissionActivities />
      <Container>
        <ImpactStats
          data={impactStatsQuantumInfrastructure}
          className="bg-accent-dark bs"
        />
      </Container>
      <InfoSection
        title={"Partner with Us"}
        desc={
          <>
            <p className="font-semibold">
              Support the Backbone of Interstellar Society:
            </p>
            <ul className="list-disc pl-4">
              <li>Join the Quantum Research Alliance.</li>
              <li>Sponsor orbital processing node deployments.</li>
              <li>Collaborate on deep-space communication protocols.</li>
            </ul>
            <ButtonLink to={"/contact"} className="mt-8">
              Consult Infrastructure
            </ButtonLink>
          </>
        }
        card={{
          title: "Infrastructure is not just hardware — it's hope.",
          desc: "When missions are connected, civilization expands. Through resilient networks and secure data, we ensure the future of humanity remains linked across the stars.",
          extra: (
            <blockquote className="font-semibold font-title italic">
              "Connectivity is the first victory."
            </blockquote>
          ),
        }}
        className="pt-0!"
      />
    </Main>
  );
}
