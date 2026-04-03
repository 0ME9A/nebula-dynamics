import type { Route } from "../+types";
import { metadata } from "~/src/data/metadata";
import Container, { Main } from "~/src/components/Container";
import TheJourneySoFar from "./TheJourneySoFar";
import WhatWeStandFor from "./WhatWeStandFor";
import OurCommitment from "./OurCommitment";
import HowItBegan from "./HowItBegan";
import Hero from "./Hero";

export function meta({}: Route.MetaArgs) {
  return metadata.ourStory();
}

export default function index() {
  return (
    <Main>
      <div>
        <Hero />
        <div className="bg-light">
          <HowItBegan />
        </div>
      </div>
      <div>
        <WhatWeStandFor />
        <TheJourneySoFar />
        <Container className="pb-0!">
          <p className="p-8 bg-primary text-white">
            Each project we undertake strengthens our mission — to defend civil
            liberties and build a society rooted in equality and compassion.
          </p>
        </Container>
      </div>
      <div className="bg-light">
        <OurCommitment />
      </div>
    </Main>
  );
}
