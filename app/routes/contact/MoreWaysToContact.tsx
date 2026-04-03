import { companyInfo } from "~/src/data/siteData";
import ContactCard from "~/src/components/cards/ContactCard";
import Container from "~/src/components/Container";

export default function MoreWaysToContact() {
  return (
    <Container className="space-y-16! pt-32! pb-24!">
      <div className="space-y-4">
        <h3 className="font-black text-4xl md:text-6xl uppercase tracking-tighter italic text-white leading-none">
          Alternative <span className="text-accent underline decoration-accent/20 underline-offset-8">Uplink</span> Methods
        </h3>
        <p className="text-light/50 font-black uppercase tracking-[0.4em] text-xs">
          SECURE SECTOR-SPECIFIC COMMUNICATION CHANNELS
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-8 mt-12">
        <ContactCard
          data={{
            title: "Command Operations",
            desc: "General inquiries regarding agency protocols and mission status.",
            contactVia: companyInfo.email.primary,
          }}
          type={"mail"}
          className="p-12 bg-white/5 border border-white/10 rounded-[2.5rem] hover:border-accent hover:shadow-[0_0_30px_rgba(6,182,212,0.1)] transition-all backdrop-blur-3xl group"
        />
        <ContactCard
          data={{
            title: "Cadet Recruitment",
            desc: "For applicants seeking to enlist in the Nebula Cadet Program.",
            contactVia: companyInfo.email.volunteer,
          }}
          type={"mail"}
          className="p-12 bg-white/5 border border-white/10 rounded-[2.5rem] hover:border-accent hover:shadow-[0_0_30px_rgba(6,182,212,0.1)] transition-all backdrop-blur-3xl group"
        />
        <ContactCard
          data={{
            title: "Strategic Alliances",
            desc: "Corporate and governmental partnerships for orbital ESG and CSR.",
            contactVia: companyInfo.email.partner,
          }}
          type={"mail"}
          className="p-12 bg-white/5 border border-white/10 rounded-[2.5rem] hover:border-accent hover:shadow-[0_0_30px_rgba(6,182,212,0.1)] transition-all backdrop-blur-3xl group"
        />
        <ContactCard
          data={{
            title: "Investment Treasury",
            desc: "Inquiries regarding capital allocation and mission funding.",
            contactVia: companyInfo.email.donate,
          }}
          type={"mail"}
          className="p-12 bg-white/5 border border-white/10 rounded-[2.5rem] hover:border-accent hover:shadow-[0_0_30px_rgba(6,182,212,0.1)] transition-all backdrop-blur-3xl group"
        />
      </div>
    </Container>
  );
}
