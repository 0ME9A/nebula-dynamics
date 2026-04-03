import type { Route } from "../+types";
import Container, { Main } from "~/src/components/Container";
import { impactStatsWomenEmpowerment } from "~/src/data/impactStats";
import { metadata } from "~/src/data/metadata";
import ObjectiveOfTheProgram from "./ObjectiveOfTheProgram";
import ImpactStats from "~/src/components/ImpactStats";
import InfoSection from "~/src/components/InfoSection";
import Divider from "~/src/components/Divider";
import KeyFocusAreas from "./KeyFocusAreas";
import OurActivities from "./OurActivities";
import Hero from "./Hero";

export function meta({}: Route.MetaArgs) {
  return metadata.womenEmpowerment();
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
          data={impactStatsWomenEmpowerment}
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
              Join us in building a world where every woman has equal rights,
              opportunities, and respect.
            </p>
            <ul className="list-disc pl-4">
              <li>Volunteer for our workshops and field programs.</li>
              <li>
                Support women empowerment drives through CSR collaboration.
              </li>
              <li>Sponsor training kits or awareness sessions.</li>
            </ul>
          </>
        }
        card={{
          title: "Our work is guided by a simple but powerful idea —",
          desc: "Empowering a woman means empowering a family, a community, and a generation. Through education, skills training, rights awareness, and supportive networks, we help women build confidence and shape their own future.",
          extra: (
            <blockquote className="font-semibold font-title italic">
              "When a woman rises, the whole community grows with her."
            </blockquote>
          ),
        }}
      />
    </Main>
  );
}
