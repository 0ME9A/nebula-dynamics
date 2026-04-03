import type { Route } from "./+types";
import { Main } from "~/src/components/Container";
import { metadata } from "~/src/data/metadata";
import ImpactStats from "~/src/components/ImpactStats";
import InfoSection from "~/src/components/InfoSection";
import Divider from "~/src/components/Divider";
import OurCoreValues from "./OurCoreValues";
import OurWorkAction from "./OurWorkAction";
import OurPurpose from "./OurPurpose";
import WhoWeAre from "./WhoWeAre";
import Hero from "./Hero";
import Team from "./Team";

export function meta({}: Route.MetaArgs) {
  return metadata.about();
}

export default function index() {
  return (
    <Main className="bg-[#050B15]">
      <Hero />
      <WhoWeAre />
      <Divider className="border-white/5 opacity-50" />
      <OurPurpose />
      <div className="bg-white/5 backdrop-blur-3xl border-y border-white/5 py-24">
        <OurCoreValues />
        <OurWorkAction />
        <ImpactStats className="bg-transparent!" />
        <div className="bg-accent/10 border-t border-accent/20 mt-24 py-24 shadow-[0_0_50px_rgba(6,182,212,0.1)]">
          <Team />
        </div>
      </div>
      <InfoSection
        title={"Join the High Frontier"}
        desc={
          <div className="text-light/70">
            <p className="font-bold text-white mb-4 uppercase tracking-widest text-xs">
              Protocols for Engagement:
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <span className="size-1.5 bg-accent rounded-full shadow-[0_0_5px_rgba(6,182,212,1)]"></span>
                Enlisting in the Cadet Program.
              </li>
              <li className="flex items-center gap-2">
                <span className="size-1.5 bg-accent rounded-full shadow-[0_0_5px_rgba(6,182,212,1)]"></span>
                Forming a Strategic Aegis Alliance.
              </li>
              <li className="flex items-center gap-2">
                <span className="size-1.5 bg-accent rounded-full shadow-[0_0_5px_rgba(6,182,212,1)]"></span>
                Investing in Mission Innovation.
              </li>
            </ul>
          </div>
        }
        card={{
          title: "Our mission is guided by a singular, powerful vision —",
          desc: "We combine orbital engineering with quantum security and lunar logistics to ensure that humanity can expand safely and prosperously across the solar system.",
          extra: (
            <blockquote className="font-title italic font-bold text-accent text-xl mt-6">
              "Together, we can secure orbits, empower exploration, and 
              architect the future of space civilization."
            </blockquote>
          ),
        }}
      />
    </Main>
  );
}
