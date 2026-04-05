import ImageCard_v2 from "~/src/components/cards/ImageCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    title: "Quantum Secure Communications",
    desc: "Designing unhackable, entangled photon-based networks for interstellar data exchange.",
    img: {
      src: "/images/updates/quantum-comm.webp",
      alt: "Quantum communication beams between orbital hubs.",
    },
  },
  {
    id: "a2",
    title: "Infrastructure Resilience",
    desc: "Ensuring high-availability processing hubs across the lunar and planetary network.",
    img: {
      src: "/images/updates/infra-resilience.webp",
      alt: "High-tech processing hub on a moon-based station.",
    },
  },
  {
    id: "a3",
    title: "Sub-Space Data Relay",
    desc: "Optimizing telemetry and command relay protocols for deep space exploration missions.",
    img: {
      src: "/images/updates/data-relay.webp",
      alt: "Deep space data relay satellite with glowing communication beams.",
    },
  },
  {
    id: "a4",
    title: "Hardware Integrity & Safety",
    desc: "Maintaining the stability and security of orbital processing clusters and arrays.",
    img: {
      src: "/images/updates/titan-probe.webp",
      alt: "Autonomous drones inspecting a satellite array.",
    },
  },
  {
    id: "a5",
    title: "Global Interstellar Standards",
    desc: "Ensuring all infrastructure meets standardized protocols for cosmic data federation.",
    img: {
      src: "/images/updates/quantum-network.webp",
      alt: "Interstellar compliance holographic interface.",
    },
  },
];

export default function AllianceFocus() {
  return (
    <Container>
      <SectionHeader
        title={{
          content: "Alliance Focus Areas",
        }}
        desc={{
          content: (
            <p>
              Our program focuses on strengthening orbital connectivity by
              educating the next generation of engineers, promoting technical
              excellence, and ensuring every hub has access to secure data.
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
  );
}
