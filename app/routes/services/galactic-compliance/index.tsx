import type { Route } from "./+types";
import { impactStatsGalacticCompliance } from "~/src/data/impactStats";
import { metadata } from "~/src/data/metadata";
import Container, { Main } from "~/src/components/Container";
import ComplianceObjectives from "./ComplianceObjectives";
import ImpactStats from "~/src/components/ImpactStats";
import InfoSection from "~/src/components/InfoSection";
import PolicyAdvocacy from "./PolicyAdvocacy";
import RegulatoryPriorities from "./RegulatoryPriorities";
import GovernanceModel from "./GovernanceModel";
import ComplianceServices from "./ComplianceServices";
import Hero from "./Hero";

export function meta({}: Route.MetaArgs) {
  return metadata.galacticCompliance();
}

export default function index() {
  return (
    <Main>
      <Hero />
      <ComplianceObjectives />
      <RegulatoryPriorities />
      <ComplianceServices />
      <Container className="space-y-0! py-0!">
        <ImpactStats data={impactStatsGalacticCompliance} />
      </Container>
      <div className="bg-linear-to-b from-accent-dark/10 to-transparent">
        <PolicyAdvocacy />
        <GovernanceModel />
      </div>
      <InfoSection
        title={"Partner for Integrity"}
        desc={
          <>
            <p className="font-semibold">
              Secure your mission's future by partnering with Nebula Compliance
              for baseline Sol-Accord certification.
            </p>
            <ul className="list-disc pl-4 space-y-1">
              <li>Apply for interstellar regulatory audits.</li>
              <li>Sponsor ethical AI governance research.</li>
              <li>Collaborate on celestial trade harmonization.</li>
            </ul>
          </>
        }
        card={{
          title: "Order in the stars begins with integrity at the core.",
          desc: "Our Galactic Compliance program is the leading authority on interstellar law and ethics, providing the frameworks that allow humanity to expand boldly while maintaining the highest standards of safety and responsibility.",
          extra: (
            <blockquote className="font-semibold font-title italic text-accent">
              "Regulation is the shield that protects progress."
            </blockquote>
          ),
        }}
      />
    </Main>
  );
}
