import { companyInfo } from "~/src/data/siteData";
import { Main } from "~/src/components/Container";
import { metadata } from "~/src/data/metadata";
import ButtonLink from "~/src/components/Extended/ButtonLink";
import OverlayCard from "~/src/components/cards/OverlayCard";
import VolunteerRequirement from "./VolunteerRequirement";
import InfoSection from "~/src/components/InfoSection";
import WhyVolunteerWithUs from "./WhyVolunteerWithUs";
import Divider from "~/src/components/Divider";
import VolunteerRoles from "./VolunteerRoles";
import Testimonial from "./Testimonial";
import WhatYouGain from "./WhatYouGain";
import Hero from "./Hero";
import type { Route } from "../+types";

export function meta({}: Route.MetaArgs) {
  return metadata.volunteer();
}

export default function index() {
  return (
    <Main>
      <Hero />
      <WhyVolunteerWithUs />
      <Divider className="border-white/5" />
      <VolunteerRoles />
      <Divider className="border-white/5" />
      <WhatYouGain />
      <Divider className="border-white/5" />
      <VolunteerRequirement />
      <Divider className="opacity-0" />
      <OverlayCard
        data={{
          title: "Mission Alignment",
          desc: "Joining the crew is simple. Submit your technical profile or mission interest through our neural uplink or email our recruitment division.",
          img: {
            src: "/images/nebula/about.png",
            alt: "Nebula Mission Command and Crew orientation session.",
          },
        }}
        className="bg-white/5 border border-white/5 shadow-2xl shadow-cyan-500/10"
      >
        <p></p>
        <div className="space-y-2 text-light/80">
          <p>
            <span className="font-semibold text-accent">Uplink: </span>
            {companyInfo.email.volunteer}
          </p>
          <p>
            <span className="font-semibold text-accent">Comm-link: </span>
            {companyInfo.phone.primary.number}
          </p>
        </div>
        <em className="text-light/60 mt-4 block">
          Once aligned, our mission command will contact you for a technical 
          evaluation and assign you to a suitable orbital sector.
        </em>
      </OverlayCard>
      <Divider className="border-white/5" />
      <Testimonial />
      <InfoSection
        title={"Join the Command"}
        desc={
          <div className="text-light/70">
            <p>
              Become a part of something bigger — Stand for innovation, security, 
              and the future of our species.
            </p>
            <div className="mt-8">
              <ButtonLink to={"#join-crew"}>
                Join the Crew Today
              </ButtonLink>
            </div>
          </div>
        }
        card={{
          title: "Our mission is guided by a simple but powerful idea —",
          desc: "We combine advanced engineering with planetary defense, orbital safety, and global collaboration to ensure that every individual can contribute to the future of space exploration.",
          extra: (
            <blockquote className="italic font-title font-semibold text-lg text-accent">
              "Discovery begins with curiosity, and exploration begins with vision."
            </blockquote>
          ),
        }}
        className="bg-white/5 border border-white/5 rounded-3xl"
      />
    </Main>
  );
}
