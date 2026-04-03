import type { Route } from "../+types";
import { impactStatsCommunityOutreach } from "~/src/data/impactStats";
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
  return metadata.communityOutreach();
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
          data={impactStatsCommunityOutreach}
          className="bg-light"
          animate={{ className: "lg:grid-cols-3!" }}
          noAnimate={{ className: "grid-cols-1! bg-white" }}
        />
      </Container>
      <InfoSection
        title={"Get Involved"}
        desc={
          <>
            <p className="font-semibold">
              Be a part of our journey to strengthen communities and spread
              awareness.
            </p>
            <ul className="list-disc pl-4 space-y-1">
              <li>Join as a community volunteer.</li>
              <li>Partner with us for outreach campaigns.</li>
              <li>
                Support the program through donations or CSR collaborations.
              </li>
            </ul>
          </>
        }
        card={{
          title:
            "Strengthening communities through awareness and collective action.",
          desc: "Our Community Outreach Program connects directly with villages, wards, and underserved regions to promote legal awareness, health, education, and social responsibility. Every effort aims to empower people with knowledge and create sustainable change at the grassroots.",
          extra: (
            <blockquote className="font-semibold font-title italic">
              "Change begins when we step into the community and listen."
            </blockquote>
          ),
        }}
      />
    </Main>
  );
}
