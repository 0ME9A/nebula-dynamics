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
    <Main>
      <Hero />
      <Directors />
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
            <blockquote className="italic text-xl text-accent-dark font-title">
              "We are not just a team — we are a species united by the stars."
            </blockquote>
          </div>
        }
        card={{
          title: "Our mission is guided by a simple but powerful idea —",
          desc: "We combine precision engineering with visionary strategy and global collaboration to ensure that humanity doesn't just survive the future, but thrives within it.",
          extra: (
            <blockquote className="italic text-accent-dark font-title mt-8 text-xl">
              // Evolution begins with exploration.
            </blockquote>
          ),
        }}
      />
    </Main>
  );
}
