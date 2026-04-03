import {
  PiEnvelopeSimpleBold,
  PiStampBold,
  PiFileTextBold,
  PiShieldCheckBold,
} from "react-icons/pi";
import IconCard_v2 from "~/src/components/cards/IconCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "d1",
    title: "Mission Certificates",
    desc: "Every unit of capital is acknowledged with an official funding certificate sent via secure quantum link.",
    icon: <PiEnvelopeSimpleBold />,
  },
  {
    id: "d2",
    title: "Resource Allocation",
    desc: "All contributions are utilized strictly for orbital R&D, debris recovery, and planetary defense.",
    icon: <PiStampBold />,
  },
  {
    id: "d3",
    title: "Telemetry Reports",
    desc: "Transparent mission logs and resource utilization reports are shared quarterly with all investors.",
    icon: <PiFileTextBold />,
  },
  {
    id: "d4",
    title: "Galactic Trust",
    desc: "We maintain open-ledger processes because your investment is the fuel for our shared destiny.",
    icon: <PiShieldCheckBold />,
  },
];

export default function DonationReceiptsTransparency() {
  return (
    <Container className="py-24! lg:py-32! grid lg:grid-cols-2 gap-16 items-center">
      <SectionHeader
        title={{
          content: "Audit & Transparency Protocols",
          className: "text-4xl md:text-6xl font-black uppercase tracking-tighter italic text-white",
        }}
        desc={{
          content: (
            <div className="text-light/70 text-lg max-w-xl mt-6">
              <p>
                Your trust is our most valuable asset. We ensure full 
                transparency in how mission capital is acknowledged, 
                allocated, and audited across all sectors.
              </p>
            </div>
          ),
        }}
        align="l"
        className="mx-0!"
      />
      <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
        {data.map((item) => (
          <IconCard_v2
            key={item.id}
            data={item}
            className="bg-white/5 border border-white/5 rounded-[2rem] p-10! xl:p-12! hover:border-accent hover:shadow-[0_0_20px_rgba(6,182,212,0.1)] transition-all group"
          />
        ))}
      </div>
    </Container>
  );
}
