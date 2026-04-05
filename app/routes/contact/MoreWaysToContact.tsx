import { companyInfo } from "~/src/data/siteData";
import ContactCard from "~/src/components/cards/ContactCard";
import Container from "~/src/components/Container";

export default function MoreWaysToContact() {
  return (
    <Container className="space-y-8!">
      <div className="space-y-4">
        <h3 className="text-4xl md:text-3xl italic text-white">
          Alternative{" "}
          <span className="text-accent underline decoration-accent/20 underline-offset-8">
            Uplink
          </span>{" "}
          Methods
        </h3>
        <p className="uppercase text-xs text-light/75">
          SECURE SECTOR-SPECIFIC COMMUNICATION CHANNELS
        </p>
      </div>
      <div className="grid lg:grid-cols-2 gap-8">
        <ContactCard
          data={{
            title: "Command Operations",
            desc: "General inquiries regarding agency protocols and mission status.",
            contactVia: companyInfo.email.primary,
          }}
          type={"mail"}
          className="border border-accent/40 p-8"
        />
        <ContactCard
          data={{
            title: "Cadet Recruitment",
            desc: "For applicants seeking to enlist in the Nebula Cadet Program.",
            contactVia: companyInfo.email.volunteer,
          }}
          type={"mail"}
          className="border border-accent/40 p-8"
        />
        <ContactCard
          data={{
            title: "Strategic Alliances",
            desc: "Corporate and governmental partnerships for orbital ESG and CSR.",
            contactVia: companyInfo.email.partner,
          }}
          type={"mail"}
          className="border border-accent/40 p-8"
        />
        <ContactCard
          data={{
            title: "Investment Treasury",
            desc: "Inquiries regarding capital allocation and mission funding.",
            contactVia: companyInfo.email.donate,
          }}
          type={"mail"}
          className="border border-accent/40 p-8"
        />
      </div>
    </Container>
  );
}
