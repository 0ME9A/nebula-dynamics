import type { Route } from "../+types";
import { companyInfo } from "~/src/data/siteData";
import { Main } from "~/src/components/Container";
import { metadata } from "~/src/data/metadata";
import ButtonLink from "~/src/components/Extended/ButtonLink";
import OverlayCard from "~/src/components/cards/OverlayCard";
import BenefitsOfPartnership from "./BenefitsOfPartnership";
import TypesOfPartnerships from "./TypesOfPartnerships";
import InfoSection from "~/src/components/InfoSection";
import WhyVolunteerWithUs from "./WhyPartnerWithUs";
import CurrentPartners from "./CurrentPartners";
import Divider from "~/src/components/Divider";
import Hero from "./Hero";

export function meta({}: Route.MetaArgs) {
  return metadata.partnerWithUs();
}

export default function index() {
  return (
    <Main>
      <Hero />
      <WhyVolunteerWithUs />
      <Divider className="border-white/5" />
      <TypesOfPartnerships />
      <Divider className="border-white/5" />
      <BenefitsOfPartnership />
      <Divider className="opacity-0" />
      <OverlayCard
        data={{
          title: "Mission Alliance",
          desc: "Joining forces is simple — Reach out to our alliance desk with your organization’s proposal or strategic interest area.",
          img: {
            src: "/images/nebula/about.png",
            alt: "Nebula Strategic Alliance briefing and mission command.",
          },
        }}
        className="bg-white/5 border border-white/5 shadow-2xl shadow-cyan-500/10"
      >
        <div className="space-y-2 text-light/80">
          <p>
            <span className="font-semibold text-accent">Uplink: </span>
            {companyInfo.email.primary}
          </p>
          <p>
            <span className="font-semibold text-accent">Comm-link: </span>
            (+91) {companyInfo.phone.primary.number}
          </p>
        </div>
        <em className="text-light/60 mt-4 block">
          Our alliance team will connect with your command to explore suitable
          collaboration models and orbital sectors.
        </em>
      </OverlayCard>
      <CurrentPartners />
      <InfoSection
        title={"Together, We Can Reach the Stars"}
        desc={
          <div className="text-light/70">
            <p>
              Join us in securing the high frontier, advancing quantum research, 
              and building a multi-planetary future. Your alliance can turn 
              innovation into real, lasting expansion.
            </p>
            <div className="mt-8">
              <ButtonLink to={"/contact"}>
                Become a Partner Today
              </ButtonLink>
            </div>
          </div>
        }
        card={{
          title: "Our Alliance Approach",
          desc: "We believe in long-term, mutually beneficial relationships that focus on innovation, security, and global expansion. Our alliances are structured around measurable mission goals, transparent telemetry, and planetary participation.",
          extra: (
            <blockquote className="italic font-title font-semibold text-lg text-accent">
              "Every collaboration is a step closer to the stars for all."
            </blockquote>
          ),
        }}
        className="bg-white/5 border border-white/5 rounded-3xl"
      />
    </Main>
  );
}
