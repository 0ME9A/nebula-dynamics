import type { Route } from "../+types";
import { impactStatsLegalAwareness } from "~/src/data/impactStats";
import { metadata } from "~/src/data/metadata";
import Container, { Main } from "~/src/components/Container";
import ObjectiveOfTheProgram from "./ObjectiveOfTheProgram";
import ImpactStats from "~/src/components/ImpactStats";
import InfoSection from "~/src/components/InfoSection";
import Divider from "~/src/components/Divider";
import KeyFocusAreas from "./KeyFocusAreas";
import OurActivities from "./OurActivities";
import Hero from "./Hero";

export function meta({}: Route.MetaArgs) {
  return metadata.legalAwareness();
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
      <Container>
        <ImpactStats
          data={impactStatsLegalAwareness}
          animate={{
            className: "lg:grid-cols-3!",
          }}
          noAnimate={{ className: "grid-cols-1! bg-white" }}
          className="bg-light"
        />
      </Container>
      <InfoSection
        title={"Get Involved"}
        desc={
          <>
            <p className="font-semibold">
              You can support our Legal Awareness Program by:
            </p>
            <ul className="list-disc pl-4">
              <li>Volunteering in awareness campaigns.</li>
              <li>Partnering with us for community legal aid projects.</li>
              <li>Supporting our outreach drives through donations.</li>
            </ul>
          </>
        }
        card={{
          title: "Our work is guided by a simple but powerful idea —",
          desc: "When communities understand their rights, they gain the confidence to challenge injustice. Through awareness, legal education, and accessible support, we help people protect their dignity and exercise their constitutional freedoms.",
          extra: (
            <blockquote className="font-semibold font-title italic">
              "When knowledge spreads, injustice shrinks."
            </blockquote>
          ),
        }}
      />
    </Main>
  );
}
