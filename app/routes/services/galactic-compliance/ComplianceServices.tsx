import ImageCard_v2 from "~/src/components/cards/ImageCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    title: "Mission Charter Drafting",
    desc: "We assist in the creation of comprehensive legal frameworks for new orbital and deep-space missions, ensuring baseline Sol-Accord compliance.",
    img: {
      src: "/images/updates/compliance-priorities.webp",
      alt: "Drafting mission charters.",
    },
  },
  {
    id: "a2",
    title: "Regulatory Compliance Audits",
    desc: "Rigorous technical and ethical audits for existing space stations and mining colonies to ensure ongoing regulatory adherence.",
    img: {
      src: "/images/updates/compliance-operations.webp",
      alt: "Compliance audit in progress.",
    },
  },
  {
    id: "a3",
    title: "Interstellar Legal Consultancy",
    desc: "Expert advisory on multi-system trade law, resource sovereignty, and diplomatic incident resolution for corporate and state actors.",
    img: {
      src: "/images/updates/strategic-focus.webp",
      alt: "Technical legal consultancy session.",
    },
  },
  {
    id: "a4",
    title: "Ethical AI Governance",
    desc: "Frameworks for the deployment of autonomous systems in high-stakes environments, balancing efficiency with human-centric ethics.",
    img: {
      src: "/images/updates/quantum-network.webp",
      alt: "AI governance schema.",
    },
  },
  {
    id: "a5",
    title: "Celestial Sustainability Audits",
    desc: "Environmental impact assessments for off-world operations, focusing on long-term planetary and orbital preservation.",
    img: {
      src: "/images/updates/lunar-base.webp",
      alt: "Sustainability audit on a lunar site.",
    },
  },
];

export default function ComplianceServices() {
  return (
    <div className="bg-accent/20">
      <Container>
        <SectionHeader
          title={{ content: "Compliance Services & Interstellar Law" }}
          desc={{
            content: (
              <p className="opacity-75">
                Through our Compliance Services, we bridge the gap between
                uncontrolled expansion and responsible governance—making complex
                celestial law actionable and ethical for the new frontier.
              </p>
            ),
          }}
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3   gap-8">
          {data.map((item) => (
            <ImageCard_v2 key={item.id} data={item} />
          ))}
        </div>
      </Container>
    </div>
  );
}
