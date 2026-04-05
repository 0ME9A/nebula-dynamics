import ImageCard_v2 from "~/src/components/cards/ImageCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    title: "Supply Chain Resilience",
    desc: "Implementing redundant routing protocols to ensure the continuous flow of mission-critical materials through deep space sectors.",
    img: {
      src: "/images/updates/strategic-focus.webp",
      alt: "Close-up of a secure modular cargo latching system.",
    },
  },
  {
    id: "a2",
    title: "Automated Hauling Systems",
    desc: "Deployment of autonomous heavy-lifters and tugs for efficient transit between planetary orbits and lunar outposts.",
    img: {
      src: "/images/updates/logistics-operations.webp",
      alt: "Autonomous drones organized in a swarm for heavy-lifting.",
    },
  },
  {
    id: "a3",
    title: "Cryogenic Resource Storage",
    desc: "Maintaining sub-zero environments for the transport of high-value volatile resources and biological samples across the stars.",
    img: {
      src: "/images/updates/lunar-base.webp",
      alt: "Cryogenic storage facility on the lunar surface.",
    },
  },
  {
    id: "a4",
    title: "Tactical Fleet Coordination",
    desc: "Centralized mission control for the oversight and protection of commercial and scientific transport fleets.",
    img: {
      src: "/images/updates/logistics-objectives.webp",
      alt: "Logistics monitoring interface in mission control.",
    },
  },
  {
    id: "a5",
    title: "Hazardous Materials Logistics",
    desc: "Safe transport protocols for radioactive materials and volatile fuels required for deep-space outpost sustainment.",
    img: {
      src: "/images/updates/titan-probe.webp",
      alt: "Containment pod being transported through space.",
    },
  },
];

export default function StrategicFocus() {
  return (
    <div className="bg-accent-dark/20">
      <Container>
        <SectionHeader
          title={{
            content: "Strategic Logistics Focus",
          }}
          desc={{
            content: (
              <p className="opacity-75">
                Our program focuses on establishing the physical and digital
                infrastructure required to sustain human existence across the
                inner solar system, ensuring that every supply line is a symbol
                of reliability.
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
