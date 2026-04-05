import {
  PiCertificateBold,
  PiGlobeHemisphereEastBold,
  PiUsersThreeBold,
  PiBookOpenBold,
  PiHandshakeBold,
  PiQuotesBold,
} from "react-icons/pi";
import IconCard_v2 from "~/src/components/cards/IconCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "g1",
    title: "Mission Certification",
    desc: "Receive an officially recognized cadet certification from Nebula Dynamics recognizing your mission contributions.",
    icon: <PiCertificateBold />,
  },
  {
    id: "g2",
    title: "Frontier Experience",
    desc: "Get hands-on experience working in the aerospace and SpaceTech sector at the absolute frontier.",
    icon: <PiGlobeHemisphereEastBold />,
  },
  {
    id: "g3",
    title: "Mission Mentorship",
    desc: "Learn directly from mission commanders, field experts, and lead quantum scientists.",
    icon: <PiUsersThreeBold />,
  },
  {
    id: "g4",
    title: "Technical Skillset",
    desc: "Build high-precision skills in orbital mechanics, quantum computing, and hardware design.",
    icon: <PiBookOpenBold />,
  },
  {
    id: "g5",
    title: "Live Mission Modules",
    desc: "Contribute to active orbital clean-up, defense sensors, and lunar excavation missions.",
    icon: <PiHandshakeBold />,
  },
  {
    id: "g6",
    title: "Vision & Purpose",
    desc: "“You don’t have to be a legend to advance the future — just precise.”",
    icon: <PiQuotesBold />,
  },
];

export default function WhatInternsGain() {
  return (
    <Container>
      <SectionHeader
        title={{
          content: "Cadet Gains",
        }}
        desc={{
          content: (
            <p className="opacity-75">
              The Nebula Dynamics Cadet Program is engineered to transform
              high-potential talent into the aerospace leaders of tomorrow.
              Beyond technical training, our cadets gain exclusive access to the
              frontiers of space innovation.
            </p>
          ),
        }}
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {data.map((item) => (
          <IconCard_v2 key={item.id} data={item} />
        ))}
      </div>
      <blockquote className="text-center max-w-2xl mx-auto font-black italic text-accent text-3xl mt-16 uppercase tracking-tighter border-y-2 border-accent/20 py-8">
        “You don’t have to be a legend to advance the future — just precise.”
      </blockquote>
    </Container>
  );
}
