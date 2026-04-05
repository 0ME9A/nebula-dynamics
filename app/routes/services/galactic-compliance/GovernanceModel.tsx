import { FaSearch, FaCertificate, FaGavel, FaSync } from "react-icons/fa";
import IconCard_v2 from "~/src/components/cards/IconCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export const data = [
  {
    id: "ap1",
    title: "Audit",
    desc: "Comprehensive technical and ethical verification of all celestial operations and infrastructure.",
    icon: <FaSearch />,
  },
  {
    id: "ap2",
    title: "Certify",
    desc: "Issuance of mission-legal certification for vessels, stations, and colonies meeting Sol-Accord standards.",
    icon: <FaCertificate />,
  },
  {
    id: "ap3",
    title: "Enforce",
    desc: "Deployment of regulatory monitoring swarms to ensure continuous adherence to neutral space codes.",
    icon: <FaGavel />,
  },
  {
    id: "ap4",
    title: "Evolve",
    desc: "Continuous refinement of legal frameworks based on the emerging realities of deep-space expansion.",
    icon: <FaSync />,
  },
];

export default function GovernanceModel() {
  return (
    <Container>
      <SectionHeader
        title={{
          content: "Compliance Governance Model",
        }}
        desc={{
          content: (
            <p className="opacity-75">
              Our governance model is a dynamic cycle designed to maintain the
              equilibrium between rapid technological progress and the
              unchanging principles of interstellar law.
            </p>
          ),
        }}
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-4   gap-8">
        {data.map((item) => (
          <IconCard_v2 key={item.id} data={item} />
        ))}
      </div>
    </Container>
  );
}
