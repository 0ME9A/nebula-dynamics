import { companyInfo, socialMedia } from "~/src/data/siteData";
import { getSMI } from "~/src/utils";
import ContactCard from "~/src/components/cards/ContactCard";
import Container from "~/src/components/Container";
import ContactUsForm from "./ContactUsForm";

export default function Contact() {
  return (
    <Container className="relative -mt-32 z-20">
      <div className="relative overflow-hidden grid xl:grid-cols-12 gap-0 bg-accent-dark border border-accent/20">
        <div className="xl:col-span-4 flex flex-col p-8 lg:p-16 order-2 lg:order-1 bg-black">
          <div className="space-y-12">
            <ContactCard
              data={{
                title: "Neural Uplink",
                desc: "Establish a direct data connection for mission inquiries.",
                contactVia: companyInfo.email.primary,
              }}
              type={"mail"}
              // className="bg-transparent! border-none! p-0!"
            />
            <ContactCard
              data={{
                title: "Comm-Link",
                desc: "Voice channel for immediate tactical support.",
                contactVia: companyInfo.phone.primary.number,
              }}
              type={"tel"}
              // className="bg-transparent! border-none! p-0!"
            />
            <ContactCard
              data={{
                title: "Sector Coordinates",
                desc: "Physical base for administrative briefings and hardware transit.",
                contactVia: companyInfo.address.headOffice.fullAddress,
              }}
              type={"address"}
              // className="bg-transparent! border-none! p-0!"
            />
          </div>
          <div className="h-full min-h-[100px]" />
          <div className="mt-12 space-y-6">
            <h4 className="text-accent uppercase text-xs">Broadcast Nodes</h4>
            <ul className="flex items-center flex-wrap gap-4">
              {socialMedia.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="text-white bg-white/5 size-12 flex items-center justify-center duration-300 border border-white/10 hover:border-accent hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:text-accent group"
                  >
                    <span className="group-hover:scale-110 transition-transform text-xl">
                      {getSMI(item.label)}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="xl:col-span-8 p-8 lg:p-20 space-y-16">
          <div className="space-y-6">
            <h2 className="text-5xl md:text-8xl font-black text-white leading-[0.85] tracking-tighter uppercase italic">
              Got Mission <br />{" "}
              <span className="text-accent underline decoration-accent/20 underline-offset-16">
                Variables
              </span>
              ?
            </h2>
            <p className="text-light/75 uppercase text-xs">
              SECURE TRANSMISSION INTERFACE // UPLINK READY
            </p>
          </div>
          <ContactUsForm />
        </div>
      </div>
    </Container>
  );
}
