import type { Route } from "../+types";
import { impactStatsHumanRightsAwareness } from "~/src/data/impactStats";
import { metadata } from "~/src/data/metadata";
import Container, { Main } from "~/src/components/Container";
import ObjectiveOfTheProgram from "./ObjectiveOfTheProgram";
import ImpactStats from "~/src/components/ImpactStats";
import InfoSection from "~/src/components/InfoSection";
import Divider from "~/src/components/Divider";
import KeyFocusAreas from "./KeyFocusAreas";
import HowItWorks from "./HowItWorks";
import WhatWeDo from "./WhatWeDo";
import Hero from "./Hero";

export function meta({}: Route.MetaArgs) {
  return metadata.humanRightsAwareness();
}

export default function index() {
  return (
    <Main>
      <Hero />
      <ObjectiveOfTheProgram />
      <Divider />
      <WhatWeDo />
      <Divider />
      <KeyFocusAreas />
      <Container>
        <ImpactStats
          data={impactStatsHumanRightsAwareness}
          noAnimate={{ className: "grid-cols-1! bg-white" }}
          className="bg-light"
        />
      </Container>
      <HowItWorks />
      <InfoSection
        title={"Join the Movement"}
        desc={
          <>
            <p className="font-semibold">
              You can contribute to our Human Rights Awareness program by:
            </p>
            <ul className="list-disc pl-4">
              <li>Volunteering in community workshops and school sessions.</li>
              <li>Sponsoring awareness materials or rural education drives.</li>
              <li>Partnering with us for long-term campaigns or events.</li>
            </ul>
          </>
        }
        card={{
          title: "Our work is guided by a simple but powerful idea —",
          desc: "When people understand their rights, they gain the strength to question injustice and the confidence to stand for equality. Through awareness, education, and community-driven initiatives, we help individuals become informed, empowered, and resilient.",
          extra: (
            <blockquote className="font-semibold font-title italic">
              "Knowledge of rights is the foundation of freedom."
            </blockquote>
          ),
        }}
      />
    </Main>
  );
}
