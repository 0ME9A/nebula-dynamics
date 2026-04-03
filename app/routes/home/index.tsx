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
      <div className="bg-accent/10">
        <About />
      </div>
      <Updates />
      <div>
        <GetInvolved
          highlight={{
            text: "Be a part of our mission — together, we can build a fair and equal society.",
            link: {
              href: "/donate",
              label: "Donate Now",
            },
          }}
          title={"Get Involved"}
          desc={
            "Join Hands of Faith Foundation in making a real difference. Whether you volunteer, collaborate, or support our causes, your contribution helps us bring lasting social change."
          }
        >
          <ul className="text-light text-sm space-y-1 list-disc pl-4">
            <li>Volunteer with our campaigns</li>
            <li>Partner with us through CSR initiatives</li>
            <li>Support our mission through donations</li>
            <li>Apply for internship opportunities</li>
          </ul>

          <hr className="border-white opacity-50" />

          <div className="flex flex-wrap gap-4">
            <ButtonLink to={"/get-involved/volunteer"}>Volunteer</ButtonLink>
            <ButtonLink to={"/get-involved/partner-with-us"}>
              Partner with Us
            </ButtonLink>
          </div>
        </GetInvolved>
        <Gallery />
      </div>
    </Main>
  );
}
