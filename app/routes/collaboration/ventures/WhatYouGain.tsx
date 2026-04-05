import { FaGlobeAmericas, FaCertificate, FaRocket } from "react-icons/fa";
import { MdGroups } from "react-icons/md";
import IconCard_v2 from "~/src/components/cards/IconCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export const data = [
  {
    id: "g1",
    title: "Mission Experience",
    desc: "Gain hands-on exposure in orbital logistics, quantum physics, and deep space telemetry.",
    icon: <FaRocket />,
  },
  {
    id: "g2",
    title: "Advanced Leadership",
    desc: "Develop coordination, decision-making, and technical leadership in extreme environments.",
    icon: <MdGroups />,
  },
  {
    id: "g3",
    title: "Celestial Certificate",
    desc: "Receive an official certificate from Nebula Dynamics recognizing your contribution to human expansion.",
    icon: <FaCertificate />,
  },
  {
    id: "g4",
    title: "Universal Impact",
    desc: "Experience the fulfillment of securing the future of our species directly through innovation.",
    icon: <FaGlobeAmericas />,
  },
];

export default function WhatYouGain() {
  return (
    <Container>
      <SectionHeader
        title={{
          content: "Mission Benefits",
        }}
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {data.map((item) => (
          <IconCard_v2 key={item.id} data={item} />
        ))}
      </div>
    </Container>
  );
}
