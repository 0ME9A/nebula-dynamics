import type { Route } from "../+types";
import { Main } from "~/src/components/Container";
import { metadata } from "~/src/data/metadata";
import ObjectiveOfTheInternshipProgram from "./ObjectiveOfTheInternshipProgram";
import ButtonLink from "~/src/components/Extended/ButtonLink";
import OverlayCard from "~/src/components/cards/OverlayCard";
import EligibilityCriteria from "./EligibilityCriteria";
import InfoSection from "~/src/components/InfoSection";
import AreasOfInternship from "./AreasOfInternship";
import WhatInternsGain from "./WhatInternsGain";
import Testimonial from "./Testimonial";
import HowToApply from "./HowToApply";
import Hero from "./Hero";
import Divider from "~/src/components/Divider";

export function meta({}: Route.MetaArgs) {
  return metadata.internship();
}

export default function index() {
  return (
    <Main>
      <Hero />
      <ObjectiveOfTheInternshipProgram />
      <Divider />
      <AreasOfInternship />
      <OverlayCard
        data={{
          title: "Mission Duration & Mode",
        }}
      >
        <ul className="space-y-4">
          <li>
            <strong className="text-accent uppercase tracking-widest text-xs block mb-1">
              Duration:
            </strong>
            8 – 12 Weeks (Mission-based)
          </li>
          <li>
            <strong className="text-accent uppercase tracking-widest text-xs block mb-1">
              Operation Mode:
            </strong>
            Hybrid / Orbital (Lunar Base / Earth Command)
          </li>
          <li>
            <strong className="text-accent uppercase tracking-widest text-xs block mb-1">
              Operational Hours:
            </strong>
            4 – 6 hours per day (Synched with Mission Control)
          </li>
        </ul>
        <p className="mt-8 opacity-75">
          Remote research opportunities are also available for quantum
          simulations, hardware design, and celestial data analysis.
        </p>
      </OverlayCard>
      <Divider />
      <WhatInternsGain />
      <EligibilityCriteria />
      <HowToApply />
      <Testimonial />
      <Divider />
      <InfoSection
        title={"Join the Cadet Program. Learn. Lead. Advance."}
        desc={
          <div>
            <p className="opacity-75">
              Start your journey with Nebula Dynamics today — because knowledge
              is most powerful when it advances our species.
            </p>
            <div className="mt-8">
              <ButtonLink to={"#cadet-form"}>Apply Now</ButtonLink>
            </div>
          </div>
        }
        card={{
          title: "Knowledge becomes power when it secures the future.",
          desc: "Every cadet carries the potential to advance a node, a mission, or even a civilization. All it takes is precision and vision.",
        }}
      />
    </Main>
  );
}
