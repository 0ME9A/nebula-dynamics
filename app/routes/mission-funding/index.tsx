import type { Route } from "./+types";
import { Main } from "~/src/components/Container";
import { metadata } from "~/src/data/metadata";
import DonationReceiptsTransparency from "./DonationReceiptsTransparency";
import WhyYourSupportMatters from "./WhyYourSupportMatters";
import WhereYourDonationGoes from "./WhereYourDonationGoes";
import InfoSection from "~/src/components/InfoSection";
import OtherWaysToSupport from "./OtherWaysToSupport";
import Divider from "~/src/components/Divider";
import HowToDonate from "./HowToDonate";
import Hero from "./Hero";

export function meta({}: Route.MetaArgs) {
  return metadata.donate();
}

export default function index() {
  return (
    <Main>
      <Hero />
      <WhyYourSupportMatters />
      <div className="bg-white/5 backdrop-blur-3xl border-y border-white/5">
        <HowToDonate />
      </div>
      <DonationReceiptsTransparency />
      <div className="bg-white/5 backdrop-blur-3xl border-y border-white/5">
        <WhereYourDonationGoes />
      </div>
      <OtherWaysToSupport />
      <Divider />
      <InfoSection
        title={"Mission Support Inquiry"}
        desc={
          <p className="opacity-75">
            If you have any questions regarding institutional investment,
            resource allocation, or need support during the funding process,
            Mission Control is here to assist you. Unified response time: 24–48
            standard hours.
          </p>
        }
        card={{
          title:
            "Your investment strengthens our mission to secure the high frontier, expand human knowledge, and build the infrastructure of the future.",
          desc: "— Command Center, Nebula Dynamics",
        }}
      />
    </Main>
  );
}
