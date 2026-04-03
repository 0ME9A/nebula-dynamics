import type { Route } from "./+types";
import { Main } from "~/src/components/Container";
import { metadata } from "~/src/data/metadata";
import InfoSection from "~/src/components/InfoSection";
import CoreTeamMembers from "./CoreTeamMembers";
import Directors from "./BoardOfDirectors";
import Hero from "./Hero";

export function meta({}: Route.MetaArgs) {
  return metadata.team();
}

export default function index() {
  return (
    <Main className="bg-[#050B15]">
      <Hero />
      <div className="bg-white/5 backdrop-blur-3xl border-y border-white/5">
        <Directors />
      </div>
      <CoreTeamMembers />
      <InfoSection
        title={"The Global Crew"}
        desc={
          <div className="text-light/70">
            <p className="mb-6">
              Our strength extends far beyond our core command — it lies in the 
              thousands of funding cadets, research fellows, and engineers who 
              bring relentless energy to every initiative. From deep-space 
              simulations to orbital monitoring, they are the backbone of human 
              expansion.
            </p>
            <blockquote className="italic font-black text-2xl text-accent font-title uppercase tracking-tighter border-l-4 border-accent pl-6 py-2">
              "We are not just a team — we are a species united by the stars."
            </blockquote>
          </div>
        }
        card={{
          title: "Our mission is guided by a simple but powerful idea —",
          desc: "We combine precision engineering with visionary strategy and global collaboration to ensure that humanity doesn't just survive the future, but thrives within it.",
          extra: (
            <blockquote className="italic font-black text-white font-title uppercase tracking-widest text-xs mt-8 opacity-50">
              // Evolution begins with exploration.
            </blockquote>
          ),
        }}
        className="bg-white/5 border border-white/10 rounded-[3rem] shadow-2xl shadow-cyan-500/5 mx-4 md:mx-8 lg:mx-16 mb-24!"
      />
    </Main>
  );
}
