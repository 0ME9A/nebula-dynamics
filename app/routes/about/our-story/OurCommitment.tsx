import { companyInfo } from "~/src/data/siteData";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";
import Divider from "~/src/components/Divider";

export default function OurCommitment() {
  return (
    <Container>
      <SectionHeader
        title={{
          content: "Our Commitment",
        }}
        desc={{
          content: <></>,
        }}
        align="l"
        className="relative z-1 mx-0!"
      />
      <Divider className="p-0! border-white/5" />
      <ul className="grid md:grid-cols-2 lg:grid-cols-4   flex-wrap text-sm font-mono text-white/50">
        <li>
          <strong className="text-accent uppercase mr-2 text-[10px]">
            Registry:
          </strong>{" "}
          {companyInfo.registryId}
        </li>
        <li>
          <strong className="text-accent uppercase mr-2 text-[10px]">
            Venture Code:
          </strong>{" "}
          {companyInfo.ventureCode}
        </li>
        <li>
          <strong className="text-accent uppercase mr-2 text-[10px]">
            Signal:
          </strong>{" "}
          {companyInfo.email.primary}
        </li>
        <li>
          <strong className="text-accent uppercase mr-2 text-[10px]">
            Uplink:
          </strong>{" "}
          {companyInfo.phone.primary.number}
        </li>
      </ul>
    </Container>
  );
}
