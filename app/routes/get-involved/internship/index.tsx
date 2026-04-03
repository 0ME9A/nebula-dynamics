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

export function meta({}: Route.MetaArgs) {
  return metadata.internship();
}

export default function index() {
  return (
    <Main className="bg-[#050B15]">
      <Hero />
      <ObjectiveOfTheInternshipProgram />
      <div className="bg-white/5 backdrop-blur-3xl border-y border-white/5 py-12">
        <AreasOfInternship />
        <OverlayCard
          data={{
            title: "Mission Duration & Mode",
          }}
          className="bg-white/5 border border-white/10 shadow-2xl shadow-cyan-500/10 max-w-4xl mx-auto rounded-[3rem] p-12!"
        >
          <ul className="pl-4 space-y-4 text-light/80 text-lg">
            <li>
              <strong className="text-accent uppercase tracking-widest text-xs block mb-1">Duration:</strong> 
              8 – 12 Weeks (Mission-based)
            </li>
            <li>
              <strong className="text-accent uppercase tracking-widest text-xs block mb-1">Operation Mode:</strong> 
              Hybrid / Orbital (Lunar Base / Earth Command)
            </li>
            <li>
              <strong className="text-accent uppercase tracking-widest text-xs block mb-1">Operational Hours:</strong> 
              4 – 6 hours per day (Synched with Mission Control)
            </li>
          </ul>
          <p className="italic font-black text-accent mt-8 uppercase tracking-tighter text-xl border-l-4 border-accent pl-6">
            Remote research opportunities are also available for quantum 
            simulations, hardware design, and celestial data analysis.
          </p>
        </OverlayCard>
        <WhatInternsGain />
      </div>
      <EligibilityCriteria />
      <div className="bg-white/5 border-y border-white/10 backdrop-blur-3xl">
        <HowToApply />
      </div>
      <Testimonial />
      <InfoSection
        title={"Join the Cadet Program. Learn. Lead. Advance."}
        desc={
          <div className="text-light/70">
            <p className="text-lg">
              Start your journey with Nebula Dynamics today — because 
              knowledge is most powerful when it advances our species.
            </p>
            <div className="mt-8">
              <ButtonLink to={"#cadet-form"} className="px-8! py-4! text-xs font-black uppercase tracking-[0.2em] bg-accent text-white rounded-lg shadow-2xl shadow-cyan-500/20">
                Apply Now
              </ButtonLink>
            </div>
          </div>
        }
        card={{
          title: "Knowledge becomes power when it secures the future.",
          desc: "Every cadet carries the potential to advance a node, a mission, or even a civilization. All it takes is precision and vision.",
        }}
        className="bg-white/5 border border-white/10 rounded-[3rem] shadow-2xl shadow-cyan-500/5 mx-4 md:mx-8 lg:mx-16 mb-24!"
      />
    </Main>
  );
}
