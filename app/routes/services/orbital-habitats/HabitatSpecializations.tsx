import ImageCard_v2 from "~/src/components/cards/ImageCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    title: "Modular Expansion Protocols",
    desc: "Designing and deploying interconnecting habitat modules that allow for rapid growth and mission-specific reconfigurability in Low Earth Orbit.",
    img: {
      src: "/images/updates/planetary-shield.webp",
      alt: "Modular habitat expansion in progress.",
    },
  },
  {
    id: "a2",
    title: "Atmospheric & Thermal Control",
    desc: "Engineering high-precision life support systems that maintain stable oxygen, pressure, and temperature across all interconnected habitation segments.",
    img: {
      src: "/images/updates/quantum-network.webp",
      alt: "Atmospheric control nodes monitoring station air quality.",
    },
  },
  {
    id: "a3",
    title: "Zero-G Structural Architecture",
    desc: "Developing structural frameworks designed specifically for microgravity, maximizing internal volume and crew safety during long-term orbital stays.",
    img: {
      src: "/images/updates/architecture-summit.webp",
      alt: "Internal view of a zero-G modular habitat segment.",
    },
  },
  {
    id: "a4",
    title: "Energy Harvesting & Management",
    desc: "Utilizing high-efficiency solar arrays and localized energy storage to provide consistent power for all life support and scientific operations.",
    img: {
      src: "/images/updates/mars-relay.webp",
      alt: "Solar energy arrays powering an orbital habitat.",
    },
  },
  {
    id: "a5",
    title: "Closed-Loop Nutrient Recycling",
    desc: "Implementing bio-regenerative systems to recycle water and organic waste into oxygen and nutrition for mission-critical sustainability.",
    img: {
      src: "/images/updates/lunar-base.webp",
      alt: "Hydroponic sustainment module within a habitat.",
    },
  },
];

export default function HabitatSpecializations() {
  return (
    <div className="bg-accent/20">
      <Container>
        <SectionHeader
          title={{
            content: "Station Infrastructure",
          }}
          desc={{
            content: (
              <p className="text-light/50">
                Our program focuses on the core physical and biological systems
                that make long-term orbital living possible, from structural
                integrity to planetary-scale sustainment.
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
