import { FaHandsHelping, FaCertificate } from "react-icons/fa";
import { MdGroups, MdVolunteerActivism } from "react-icons/md";
import IconCard_v2 from "~/src/components/cards/IconCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export const data = [
  {
    id: "g1",
    title: "Real-world Experience",
    desc: "Gain hands-on exposure in community development, outreach, and rights-based advocacy.",
    icon: <MdVolunteerActivism />,
  },
  {
    id: "g2",
    title: "Leadership & Teamwork Skills",
    desc: "Develop communication, leadership, and coordination abilities through field activities.",
    icon: <MdGroups />,
  },
  {
    id: "g3",
    title: "Volunteering Certificate",
    desc: "Receive an official certificate from Hands Of Faith Foundation recognizing your contribution.",
    icon: <FaCertificate />,
  },
  {
    id: "g4",
    title: "Meaningful Impact",
    desc: "Experience the fulfillment of helping individuals and communities directly.",
    icon: <FaHandsHelping />,
  },
];

export default function WhatYouGain() {
  return (
    <Container>
      <SectionHeader
        title={{
          content: "What You’ll Gain",
        }}
      />
      <div className="grid grid-cols-3 gap-4 md:gap-8">
        {data.map((item) => (
          <IconCard_v2 key={item.id} data={item} className="bg-light" />
        ))}
      </div>
    </Container>
  );
}
