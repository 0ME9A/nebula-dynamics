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
        title={"Our Promise"}
        desc={
          <>
            <p>
              Hands Of Faith Foundation continues to work tirelessly towards
              spreading awareness, protecting human rights, and empowering every
              person to live with dignity and hope.
            </p>
            <blockquote className="italic font-semibold font-title text-lg max-w-xl">
              "Together, we are shaping a society where faith becomes strength,
              and humanity becomes our shared purpose."
            </blockquote>
          </>
        }
        card={{
          title: "Our work is guided by a simple but powerful idea —",
          desc: "We combine grassroots action with education, advocacy, and collaboration to ensure that every individual knows their rights and can stand up for themselves and others.",
          extra: (
            <blockquote className="italic font-title font-semibold text-lg">
              "Change begins with awareness, and awareness begins with faith."
            </blockquote>
          ),
        }}
      />
    </Main>
  );
}
