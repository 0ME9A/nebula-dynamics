import type { Route } from "./+types";
import { Main } from "~/src/components/Container";
import { metadata } from "~/src/data/metadata";
import InfoSection from "~/src/components/InfoSection";
import CommunityOutreach from "./CommunityOutreach";
import WomenEmpowerment from "./WomenEmpowerment";
import YouthForJustice from "./YouthForJustice";
import Divider from "~/src/components/Divider";
import LegalAwareness from "./LegalAwareness";
import OurApproach from "./OurApproach";
import Impact from "./Impact";
import Hero from "./Hero";

export function meta({}: Route.MetaArgs) {
  return metadata.programs();
}

export default function index() {
  return (
    <Main className="bg-[#050B15]">
      <div>
        <Hero />
        <div id="missions" className="scroll-mt-20">
          <div className="bg-white/5 backdrop-blur-3xl border-y border-white/5">
            <LegalAwareness />
          </div>
          <div className="bg-accent/5 backdrop-blur-3xl border-y border-white/5">
            <WomenEmpowerment />
          </div>
          <div className="bg-white/5 backdrop-blur-3xl border-y border-white/5">
            <YouthForJustice />
          </div>
          <div className="bg-accent/5 backdrop-blur-3xl border-y border-white/5">
            <CommunityOutreach />
          </div>
        </div>
      </div>
      <Impact />
      <Divider className="opacity-10" />
      <OurApproach />
      <InfoSection
        title={"Mission Access"}
        desc={
          <div className="text-light/70">
            <p className="font-black text-accent uppercase tracking-widest text-xs mb-4">
              Join us in securing the future of humanity:
            </p>
            <ul className="list-disc pl-4 space-y-2 mt-4 italic font-medium">
              <li>Join the Crew for one of our active orbital missions.</li>
              <li>Partner with us through Launchpad collaborations.</li>
              <li>Support us through innovation investments and resource allocation.</li>
            </ul>
          </div>
        }
        card={{
          title: "Our mission is guided by a simple but powerful idea —",
          desc: "When humanity expands its horizons, we gain the perspective to solve terrestrial challenges. Through advanced engineering, orbital safety, and sustainable habitats, we help our species protect its home while exploring the unknown.",
          extra: (
            <blockquote className="font-black font-title italic text-accent text-2xl border-l-4 border-accent pl-6 mt-8">
              "When the horizon expands, the impossible shrinks."
            </blockquote>
          ),
        }}
        className="bg-white/5 border border-white/5 rounded-[3rem] shadow-2xl shadow-cyan-500/5 mx-4 md:mx-8 lg:mx-16 mb-24!"
      />
    </Main>
  );
}
