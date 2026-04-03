import type { Route } from "../+types";
import { impactStatsLegalAidAdvocacy } from "~/src/data/impactStats";
import { metadata } from "~/src/data/metadata";
import Container, { Main } from "~/src/components/Container";
import ObjectiveOfTheProgram from "./ObjectiveOfTheProgram";
import ImpactStats from "~/src/components/ImpactStats";
import InfoSection from "~/src/components/InfoSection";
import OurAdvocacyEfforts from "./OurAdvocacyEfforts";
import Divider from "~/src/components/Divider";
import OurActivities from "./KeyFocusAreas";
import OurApproach from "./OurApproach";
import KeyFocusAreas from "./WhatWeDo";
import Hero from "./Hero";

export function meta({}: Route.MetaArgs) {
  return metadata.legalAidAndAdvocacy();
}

export default function index() {
  return (
    <Main>
      <Hero />
      <ObjectiveOfTheProgram />
      <Divider />
      <KeyFocusAreas />
      <Divider />
      <OurActivities />
      <Container className="pb-0!">
        <ImpactStats data={impactStatsLegalAidAdvocacy} className="bg-light" />
      </Container>
      <div className="bg-linear-to-b from-light to-white">
        <OurAdvocacyEfforts />
        <OurApproach />
      </div>
      <InfoSection
        title={"Get Involved"}
        desc={
          <>
            <p className="font-semibold">
              You can support our Legal Aid & Advocacy initiative by:
            </p>
            <ul className="list-disc pl-4">
              <li>Volunteering with our legal support team.</li>
              <li>Sponsoring awareness drives or legal literacy workshops.</li>
              <li>Partnering through CSR or institutional collaborations.</li>
            </ul>
          </>
        }
        card={{
          title: "Our work is guided by a simple but powerful idea —",
          desc: "When people understand their rights, they gain the strength to challenge injustice. Through legal awareness, community education, and accessible support, we help individuals protect their dignity, seek fair treatment, and stand confidently for justice.",
          extra: (
            <blockquote className="font-semibold font-title italic">
              "When people know the law, they gain the courage to demand
              justice."
            </blockquote>
          ),
        }}
      />
    </Main>
  );
}
