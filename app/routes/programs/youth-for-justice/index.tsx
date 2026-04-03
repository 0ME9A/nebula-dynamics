import type { Route } from "../+types";
import { impactStatsYouthForJustice } from "~/src/data/impactStats";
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
  return metadata.youthForJustice();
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
        <ImpactStats data={impactStatsYouthForJustice} className="bg-light" />
      </Container>
      <InfoSection
        title={"Get Involved"}
        desc={
          <>
            <p className="font-semibold">
              Join the Youth for Justice movement and become part of a new
              generation that leads with compassion and courage.
            </p>
            <ul className="list-disc pl-4 space-y-1">
              <li>Volunteer for our youth campaigns and workshops.</li>
              <li>
                Collaborate through your school, college, or organization.
              </li>
              <li>Apply for internships and youth leadership programs.</li>
            </ul>
          </>
        }
        card={{
          title: "Empowering youth to lead the change we all wish to see.",
          desc: "Our Youth for Justice program nurtures leadership, builds awareness, and equips young people with the skills to champion equality, human rights, and accountability across their communities.",
          extra: (
            <blockquote className="font-semibold font-title italic">
              "When youth raise their voice for justice, the future begins to
              change today."
            </blockquote>
          ),
        }}
      />
    </Main>
  );
}
