import type { Route } from "./+types";
import { Main } from "~/src/components/Container";
import { metadata } from "~/src/data/metadata";
import PartnershipsCollaborations from "./PartnershipsCollaborations";
import InfoSection from "~/src/components/InfoSection";
import OurVisionInAction from "./OurVisionInAction";
import StoriesOfChange from "./StoriesOfChange";
import Divider from "~/src/components/Divider";
import OurReachSoFar from "./OurReachSoFar";
import Testimonial from "./Testimonial";
import Hero from "./Hero";

export function meta({}: Route.MetaArgs) {
  return metadata.impact();
}

export default function index() {
  return (
    <Main className="bg-[#050B15]">
      <Hero />
      <OurVisionInAction />
      <Divider className="opacity-10" />
      <StoriesOfChange />
      <Divider className="opacity-10" />
      <OurReachSoFar />
      <div className="bg-white/5 backdrop-blur-xl">
        <PartnershipsCollaborations />
      </div>
      <Testimonial />
      <InfoSection
        title="Deep Space Impact"
        desc="Our mission scales each day as we deploy new orbital assets, strengthen planetary defenses, and inspire humanity to look toward the stars. Together, we are building a future where interstellar travel, sustainable energy, and cosmic security are realities for all."
        card={{
          title: "Metric-Driven Innovation, Visionary Execution",
          desc: "Behind every telemetry point is a mission success — of engineering excellence, orbital safety, and human expansion. Our impact is built through collective intelligence, precision, and the belief that technology can transcend boundaries.",
        }}
      />
    </Main>
  );
}
