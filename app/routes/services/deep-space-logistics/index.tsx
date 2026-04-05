import type { Route } from "./+types";
import { impactStatsDeepSpaceLogistics } from "~/src/data/impactStats";
import { metadata } from "~/src/data/metadata";
import Container, { Main } from "~/src/components/Container";
import LogisticsOperations from "./LogisticsOperations";
import LogisticsObjectives from "./LogisticsObjectives";
import ImpactStats from "~/src/components/ImpactStats";
import InfoSection from "~/src/components/InfoSection";
import StrategicFocus from "./StrategicFocus";
import Hero from "./Hero";

export function meta({}: Route.MetaArgs) {
  return metadata.deepSpaceLogistics();
}

export default function index() {
  return (
    <Main>
      <Hero />
      <LogisticsObjectives />
      <StrategicFocus />
      <LogisticsOperations />
      <Container className="py-0! space-y-0!">
        <ImpactStats
          data={impactStatsDeepSpaceLogistics}
          className="bg-accent-dark"
        />
      </Container>
      <InfoSection
        title={"Partner with Nebula Logistics"}
        desc={
          <>
            <p className="font-semibold">
              Join us in securing the most resilient supply chains in the solar
              system.
            </p>
            <ul className="list-disc pl-4">
              <li>Collaborate on autonomous fleet deployments.</li>
              <li>Sponsor deep-space refueling depots.</li>
              <li>Integrate your cargo into our verified haulage streams.</li>
            </ul>
          </>
        }
        card={{
          title: "Supplying the future, one orbit at a time.",
          desc: "Logistics is not just about moving cargo; it is about ensuring that the heartbeat of human expansion never skips a beat. Through autonomous mastery and strategic reach, Nebula Dynamics maintains the flow of the future.",
          extra: (
            <blockquote className="font-semibold font-title italic text-accent">
              "The stars are our destination; logistics is our path."
            </blockquote>
          ),
        }}
      />
    </Main>
  );
}
