import { FaSatellite, FaMicrochip, FaUserGraduate, FaLeaf } from "react-icons/fa6";
import { FaShieldAlt } from "react-icons/fa";
import IconCard_v2 from "~/src/components/cards/IconCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export const data = [
  {
    id: "f1",
    title: "Orbital Safety & Debris Control",
    desc: "Supporting the mitigation of space junk and ensuring safe passage for all orbital missions.",
    icon: <FaSatellite />,
  },
  {
    id: "f2",
    title: "Quantum Security & Encryption",
    desc: "Investing in sub-atomic data protection for global and interstellar communications.",
    icon: <FaMicrochip />,
  },
  {
    id: "f3",
    title: "Planetary Defense Systems",
    desc: "Enhancing the Aegis intercept grid to protect Earth from near-Earth hazards.",
    icon: <FaShieldAlt />,
  },
  {
    id: "f4",
    title: "SpaceTech Education",
    desc: "Bridging the technical gap through symposia, research grants, and cadet scholarships.",
    icon: <FaUserGraduate />,
  },
  {
    id: "f5",
    title: "Sustainable Orbital Expansion",
    desc: "Partner with us in creating eco-friendly propulsion systems and clean orbital initiatives.",
    icon: <FaLeaf />,
  },
];

export default function KeyCSRFocusAreas() {
  return (
    <Container className="py-24! lg:py-32!">
      <SectionHeader
        title={{
          content: "Alliance Focus Areas",
          className: "text-4xl md:text-6xl font-black uppercase tracking-tighter italic text-white",
        }}
        align="l"
        className="mx-0! mb-16"
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {data.map((item) => (
          <IconCard_v2
            key={item.id}
            data={item}
            className="bg-white/5 border border-white/10 rounded-[2.5rem] p-12! hover:border-accent hover:shadow-[0_0_30px_rgba(6,182,212,0.1)] transition-all group"
          />
        ))}
      </div>
    </Container>
  );
}
