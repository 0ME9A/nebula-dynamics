import type { Route } from "../+types";
import { Main } from "~/src/components/Container";
import { metadata } from "~/src/data/metadata";
import InfoSection from "~/src/components/InfoSection";
import VisionAndMission from "./VisionAndMission";
import OurCoreValues from "./OurCoreValues";
import Hero from "./Hero";

export function meta({}: Route.MetaArgs) {
  return metadata.visionAndMission();
}

export default function index() {
  return (
    <Main>
      <div>
        <Hero />
        <VisionAndMission />
      </div>
      <OurCoreValues />
      <InfoSection
        title={"Mission Commitment"}
        desc={
          <>
            <p className="text-light/70 text-lg">
              Nebula Dynamics continues to work tirelessly towards
              advancing orbital technology, securing planetary interests, and 
              empowering humanity to live with curiosity and hope across the stars.
            </p>
            <blockquote className="italic font-title text-accent-dark text-xl max-w-xl mt-8">
              "Together, we are architecting a future where exploration 
              becomes our shared purpose."
            </blockquote>
          </>
        }
        card={{
          title: "Our mission is guided by a singular, powerful vision —",
          desc: "We combine orbital engineering with quantum security and lunar logistics to ensure that humanity can expand safely and prosperously across the solar system.",
          extra: (
            <blockquote className="italic font-title text-accent-dark text-xl mt-6">
              "Expansion begins with innovation, and innovation begins with vision."
            </blockquote>
          ),
        }}
      />
    </Main>
  );
}
