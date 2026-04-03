import { FaSatellite, FaMicrochip, FaShieldAlt } from "react-icons/fa";
import { GiOrbit } from "react-icons/gi";
import IconCard_v2 from "~/src/components/cards/IconCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export const data = [
  {
    id: "w1",
    title: "Orbital Cleanup",
    desc: "Clearing the path for secure and sustainable space logistics.",
    icon: <FaSatellite />,
  },
  {
    id: "w2",
    title: "Quantum Research",
    desc: "Advancing unhackable interstellar data networks and encryption.",
    icon: <FaMicrochip />,
  },
  {
    id: "w3",
    title: "Lunar Habitation",
    desc: "Architecting sustainable modular living environments for zero-G.",
    icon: <GiOrbit />,
  },
  {
    id: "w4",
    title: "Planetary Defense",
    desc: "Securing our home planet from celestial and atmospheric threats.",
    icon: <FaShieldAlt />,
  },
];

export default function OurWorkAction() {
  return (
    <Container className="grid md:grid-cols-1 gap-4 md:gap-8 pt-0! max-w-4xl mx-auto">
      <div className="space-y-8">
        <SectionHeader
          title={{
            content: "Mission in Action",
          }}
          desc={{
            content: (
              <div className="text-light/70">
                <p>
                  Through our core missions, we work at the edge of the
                  atmosphere to clear orbital debris, advance quantum science,
                  and establish the first frontier of lunar life. Each
                  initiative is rooted in the belief that innovation, precision,
                  and vision can transform the future of human civilization.
                </p>
              </div>
            ),
          }}
        />
        <div className="grid grid-cols-2 gap-4 md:gap-8">
          {data.map((item) => (
            <IconCard_v2
              key={item.id}
              data={item}
              className="bg-white/5 border border-white/5 hover:border-cyan-500/20 transition-all justify-center h-full p-4! md:p-8! group"
            />
          ))}
        </div>
        <p className="p-4 bg-accent/20 border border-accent/30 text-accent font-medium text-center rounded-xl backdrop-blur-xl">
          Each mission is engineered to create long-term technological security and
          collective expansion.
        </p>
      </div>
    </Container>
  );
}
