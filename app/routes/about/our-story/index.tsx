import type { Route } from "../+types";
import { metadata } from "~/src/data/metadata";
import Container, { Main } from "~/src/components/Container";
import TheJourneySoFar from "./TheJourneySoFar";
import WhatWeStandFor from "./WhatWeStandFor";
import HowItBegan from "./HowItBegan";
import Hero from "./Hero";
import InfoSection from "~/src/components/InfoSection";
import Divider from "~/src/components/Divider";

export function meta({}: Route.MetaArgs) {
  return metadata.ourStory();
}

export default function index() {
  return (
    <Main>
      <div>
        <Hero />
        <div className="bg-[#050B15]">
          <HowItBegan />
        </div>
      </div>
      <div>
        <WhatWeStandFor />
        <TheJourneySoFar />
        <Container className="pb-0!">
          <p className="p-8 bg-white/5 border border-white/5 text-accent italic">
            Each mission we undertake strengthens our vision — to architect the
            future of human expansion and build a multi-planetary society.
          </p>
        </Container>
      </div>
      <Divider />
      <InfoSection
        title={"Join the High Frontier"}
        desc={
          <div className="">
            <p className="text-light/70 text-lg">
              We are committed to expanding our efforts across the solar system
              — to innovate, protect, and inspire humanity to reach for the
              stars. Nebula Dynamics continues to work with strategic partners,
              mission commanders, and visionary leaders who share our vision of
              a secure and multi-planetary future.
            </p>
            <p className="italic font-title text-accent-dark text-2xl max-w-xl mt-8">
              Together, we are not just launching satellites — we are
              architecting the destinations of tomorrow.
            </p>
          </div>
        }
        className="pt-0!"
      />
    </Main>
  );
}
