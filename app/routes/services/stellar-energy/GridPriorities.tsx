import ImageCard_v2 from "~/src/components/cards/ImageCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export const data = [
  {
    id: "c1",
    title: "Orbital Solar Arrays",
    desc: "Deployment of multi-kilometer PV-collectors in prime orbital slots for maximum solar incidence.",
    img: {
      src: "/images/updates/stellar-operations.webp",
      alt: "Vast solar array in orbit.",
    },
  },
  {
    id: "c2",
    title: "Microwave Energy Relays",
    desc: "High-power wireless transmission units focusing energy beams to ground stations and lunar outposts.",
    img: {
      src: "/images/updates/strategic-focus.webp",
      alt: "Energy relay satellite emitting a beam.",
    },
  },
  {
    id: "c3",
    title: "Fusion Capacitor Banks",
    desc: "Large-scale storage facilities utilizing helium-3 fusion to buffer energy for peak demand cycles.",
    img: {
      src: "/images/updates/stellar-objectives.webp",
      alt: "Glowing energy capacitor bank.",
    },
  },
  {
    id: "c4",
    title: "Smart-Grid Synchronization",
    desc: "AI-driven grid management protocols to balance load across interstellar power corridors.",
    img: {
      src: "/images/updates/grid-priorities.webp",
      alt: "Digital energy grid schematic.",
    },
  },
  {
    id: "c5",
    title: "Planetary Shielding Synergy",
    desc: "Utilizing excess solar energy to power planetary defense and environmental stabilization arrays.",
    img: {
      src: "/images/updates/titan-probe.webp",
      alt: "Shielding array component.",
    },
  },
];

export default function GridPriorities() {
  return (
    <div className="bg-accent/20 py-16">
      <Container className="">
        <SectionHeader
          title={{
            content: "Energy Grid Priorities",
          }}
          desc={{
            content: (
              <p className="opacity-75">
                Our approach to energy focuses on the seamless transition from
                capture to consumption, ensuring that every watt is accounted
                for in the global and orbital data stream.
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
