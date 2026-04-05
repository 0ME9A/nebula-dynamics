import type { Route } from "./+types";
import { Main } from "~/src/components/Container";
import { metadata } from "~/src/data/metadata";
import ButtonLink from "~/src/components/Extended/ButtonLink";
import GetInvolved from "../../src/components/GetInvolved";
import FocusArea from "./FocusArea";
import Updates from "./Updates";
import Gallery from "./Gallery";
import About from "./About";
import Hero from "./Hero";

export function meta({}: Route.MetaArgs) {
  return metadata.home();
}

export default function index() {
  return (
    <Main>
      <div className="bg-light">
        <Hero />
      </div>
      <FocusArea />
      <div className="bg-accent/20">
        <About />
      </div>
      <Updates />
      <div>
        <GetInvolved
          highlight={{
            text: "Join the next frontier of human expansion — together, we can secure the high frontier.",
            link: {
              href: "/collaboration",
              label: "Collaborate",
            },
          }}
          title={"Vector Collaboration"}
          desc={
            "Join Nebula Dynamics in pioneering the future of space. Whether you lead a venture, join our crew, or partner with our subsidiaries, your contribution drives interstellar progress."
          }
        >
          <ul className="text-light text-sm space-y-2 list-disc pl-4 opacity-70">
            <li>Launch new ventures in orbital infrastructure</li>
            <li>Partner through strategic aerospace initiatives</li>
            <li>Contribute to galactic compliance and ethics</li>
            <li>Enroll in our elite cadet internship program</li>
          </ul>

          <hr className="border-white/10" />

          <div className="flex flex-wrap gap-4">
            <ButtonLink to={"/collaboration/ventures"} color="accent">
              Join Crew
            </ButtonLink>
            <ButtonLink
              to={"/collaboration/subsidiaries"}
              variant="outline"
              color="accent"
            >
              Partner with Us
            </ButtonLink>
          </div>
        </GetInvolved>
        <Gallery />
      </div>
    </Main>
  );
}
