import type { Route } from "./+types";
import { impactStatsStellarEnergy } from "~/src/data/impactStats";
import { metadata } from "~/src/data/metadata";
import Container, { Main } from "~/src/components/Container";
import EnergyObjectives from "./EnergyObjectives";
import ImpactStats from "~/src/components/ImpactStats";
import InfoSection from "~/src/components/InfoSection";
import Divider from "~/src/components/Divider";
import GridPriorities from "./GridPriorities";
import StellarOperations from "./StellarOperations";
import Hero from "./Hero";

export function meta({}: Route.MetaArgs) {
  return metadata.stellarEnergy();
}

export default function index() {
  return (
    <Main>
      <Hero />
      <EnergyObjectives />
      <GridPriorities />
      <StellarOperations />
      <Container className="space-y-0! py-0!">
        <ImpactStats
          data={impactStatsStellarEnergy}
          animate={{ className: "lg:grid-cols-4!" }}
          noAnimate={{ className: "grid-cols-1! bg-white" }}
          className="bs"
        />
      </Container>
      <InfoSection
        title={"Empower the Future"}
        desc={
          <>
            <p className="font-semibold">
              Partner with Nebula Dynamics to integrate your terrestrial or orbital infrastructure into the stellar grid.
            </p>
            <ul className="list-disc pl-4 space-y-1">
              <li>Apply for direct microwave energy downlinks.</li>
              <li>Collaborate on Dyson-lite array expansion.</li>
              <li>
                Sponsor grid-stabilization research for deep-space colonies.
              </li>
            </ul>
          </>
        }
        card={{
          title:
            "Lighting the path to a Type II civilization.",
          desc: "Our Stellar Energy initiative is the ultimate solution to the energy crisis, capturing the raw power of the sun to fuel the next thousand years of human progress across the stars.",
          extra: (
            <blockquote className="font-semibold font-title italic text-accent">
              "Power is the currency of the future; we are its mint."
            </blockquote>
          ),
        }}
      />
    </Main>
  );
}
