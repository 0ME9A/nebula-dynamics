import { FaLightbulb, FaRocket } from "react-icons/fa6";
import { FaShieldAlt } from "react-icons/fa";
import IconCard_v2 from "~/src/components/cards/IconCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export const data = [
  {
    id: "h1",
    title: "Innovation",
    desc: "Architecting the next generation of space technology and quantum satellite grids.",
    icon: <FaLightbulb />,
  },
  {
    id: "h2",
    title: "Expansion",
    desc: "Establishing sustainable bases and resource networks across the solar system.",
    icon: <FaRocket />,
  },
  {
    id: "h3",
    title: "Security",
    desc: "Protecting orbital pathways and planetary interests with advanced defense protocols.",
    icon: <FaShieldAlt />,
  },
];

export default function MissionProtocols() {
  return (
    <Container>
      <div>
        <SectionHeader
          title={{
            content: "The Nebula Protocol",
          }}
          desc={{
            content: (
              <div>
                <p className="opacity-75">
                  We believe that sustainable human expansion begins with
                  innovation, grows through strategic expansion, and succeeds
                  through total mission security.
                </p>
              </div>
            ),
          }}
        />
        <h3 className="text-center mt-8 text-accent italic text-lg">
          [Celestial Advancement Framework]
        </h3>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {data.map((item) => (
          <IconCard_v2 key={item.id} data={item} />
        ))}
      </div>
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <p className="font-medium italic text-lg leading-relaxed opacity-75">
          Our global crew of commanders and engineers work hand-in-hand with
          terrestrial governments to build the backbone of the next century. We
          are not just charting maps — we are building the destinations.
        </p>
        <div className="w-24 h-px bg-accent/30 mx-auto"></div>
      </div>
    </Container>
  );
}
