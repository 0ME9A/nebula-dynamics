import type { Route } from "../+types";
import { companyInfo } from "~/src/data/siteData";
import { Main } from "~/src/components/Container";
import { metadata } from "~/src/data/metadata";
import OurCSRReportingAccountability from "./OurCSRReportingAccountability";
import PastOngoingCollaborations from "./PastOngoingCollaborations";
import ObjectiveCSRPartnerships from "./ObjectiveCSRPartnerships";
import ButtonLink from "~/src/components/Extended/ButtonLink";
import OverlayCard from "~/src/components/cards/OverlayCard";
import InfoSection from "~/src/components/InfoSection";
import WhyPartnerWithUs from "./WhyPartnerWithUs";
import KeyCSRFocusAreas from "./KeyCSRFocusAreas";
import HowWeCollaborate from "./HowWeCollaborate";
import Divider from "~/src/components/Divider";
import Hero from "./Hero";

export function meta({}: Route.MetaArgs) {
  return metadata.strategicPartnerships();
}

export default function index() {
  return (
    <Main>
      <Hero />
      <ObjectiveCSRPartnerships />
      <div className="bg-white/5 backdrop-blur-3xl border-y border-white/5">
        <KeyCSRFocusAreas />
      </div>
      <HowWeCollaborate />
      <div className="bg-white/5 backdrop-blur-3xl border-y border-white/5">
        <WhyPartnerWithUs />
        <OurCSRReportingAccountability />
      </div>
      <PastOngoingCollaborations />
      <Divider />
      <OverlayCard
        data={{
          title: "Strategic ESG Alliance",
          desc: "If your organization is interested in ESG collaboration, orbital sponsorship, or planetary defense missions, please reach out to our alliance team:",
          img: {
            src: "/images/nebula/gallery-3.png",
            alt: "Nebula Planetary Defense and ESG Strategic Command.",
          },
        }}
      >
        <div className="space-y-4 text-light/80 text-lg">
          <p className="flex items-center  ">
            <span className="text-accent uppercase tracking-widest text-xs font-black w-32 border-r border-accent/20 pr-4">
              ESG Uplink
            </span>
            <span className="font-mono">{companyInfo.email.primary}</span>
          </p>
          <p className="flex items-center  ">
            <span className="text-accent uppercase tracking-widest text-xs font-black w-32 border-r border-accent/20 pr-4">
              Comm-link
            </span>
            <span className="font-mono">
              (+91) {companyInfo.phone.primary.number}
            </span>
          </p>
        </div>
        <em className="text-light/60 mt-8 block border-l-2 border-accent/20 pl-6 text-sm font-medium italic leading-relaxed">
          Our ESG coordination desk will connect with your command to design a
          customized alliance proposal and technical roadmap.
        </em>
      </OverlayCard>
      <InfoSection
        title={"Let’s Build a Secure Future, Together"}
        desc={
          <div>
            <p className="opacity-75">
              Join us in securing the high frontier and defending orbital safety
              — because every alliance is a step toward planetary resilience and
              innovation.
            </p>
            <div className="mt-8">
              <ButtonLink to={"/contact"}>Start an ESG Alliance</ButtonLink>
            </div>
          </div>
        }
        className="pt-0!"
      />
    </Main>
  );
}
