import ImageCard_v2 from "~/src/components/cards/ImageCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "y1",
    title: "Rare Earth Elements",
    desc: "Extraction of Scandium, Yttrium, and Lanthanides vital for advanced electronic and propulsion systems.",
    img: {
      src: "/images/updates/mining-objectives.webp",
      alt: "Processed rare earth elements in high-tech containers.",
    },
  },
  {
    id: "y2",
    title: "Platinum Group Metals",
    desc: "Industrial-scale recovery of Platinum, Iridium, and Palladium from M-type asteroids for terrestrial and orbital use.",
    img: {
      src: "/images/updates/strategic-focus.webp",
      alt: "Close-up of mineral extraction machinery.",
    },
  },
  {
    id: "y3",
    title: "Helium-3 Fuel Cycles",
    desc: "Capturing and refining volatile gases required for the next generation of fusion-based interstellar drives.",
    img: {
      src: "/images/updates/titan-probe.webp",
      alt: "Fuel containment unit in transit.",
    },
  },
  {
    id: "y4",
    title: "Structural Silicates",
    desc: "Harvesting bulk rock and silicon for the manufacture of solar arrays and modular habitat hulls in situ.",
    img: {
      src: "/images/updates/lunar-base.webp",
      alt: "Surface extraction unit working on an asteroid.",
    },
  },
  {
    id: "y5",
    title: "Prospecting & Survey",
    desc: "Deployment of spectroscopic drones to identify high-concentration mineral veins across the inner belt.",
    img: {
      src: "/images/updates/resource-priorities.webp",
      alt: "Holographic mineral concentration map.",
    },
  },
];

export default function ResourcePriorities() {
  return (
    <div className="bg-accent/20">
      <Container>
        <SectionHeader
          title={{
            content: "Resource Priorities & Extraction Wealth",
            className: "text-white",
          }}
          desc={{
            content: (
              <p className="opacity-75">
                Nebula Dynamics strategically prioritizes resources that fuel
                both human existence and technological dominance, ensuring a
                limitless supply of the building blocks for the future.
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
