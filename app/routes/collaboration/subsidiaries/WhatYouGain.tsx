import { FaRocket, FaCertificate, FaSatelliteDish } from "react-icons/fa";
import { MdGroups, MdPrecisionManufacturing } from "react-icons/md";
import IconCard_v2 from "~/src/components/cards/IconCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export const data = [
  {
    id: "g1",
    title: "Strategic Exposure",
    desc: "Gain hands-on exposure in orbital logistics, hardware deployment, and deep space telemetry.",
    icon: <MdPrecisionManufacturing />,
  },
  {
    id: "g2",
    title: "Leadership & Precision",
    desc: "Develop advanced coordination, technical leadership, and decision-making in extreme environments.",
    icon: <MdGroups />,
  },
  {
    id: "g3",
    title: "Alliance Accreditation",
    desc: "Receive an official accreditation from Nebula Dynamics recognizing your organization's mission contribution.",
    icon: <FaCertificate />,
  },
  {
    id: "g4",
    title: "Universal Impact",
    desc: "Experience the fulfillment of securing the high frontier directly through collaborative innovation.",
    icon: <FaRocket />,
  },
];

export default function WhatYouGain() {
  return (
    <Container className="py-24! lg:py-32!">
      <SectionHeader
        title={{
          content: "Alliance Gains",
          className:
            "text-4xl md:text-6xl font-black uppercase tracking-tighter italic text-white",
        }}
        align="l"
        className="mx-0! mb-16"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 gap-8">
        {data.map((item) => (
          <IconCard_v2
            key={item.id}
            data={item}
            className="bg-white/5 border border-white/5 p-10! hover:border-accent hover:shadow-[0_0_30px_rgba(6,182,212,0.1)] transition-all group"
          />
        ))}
      </div>
    </Container>
  );
}
