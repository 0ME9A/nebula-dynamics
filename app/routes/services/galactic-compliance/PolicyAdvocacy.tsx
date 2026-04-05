import ImageCard_v2 from "~/src/components/cards/ImageCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export const data = [
  {
    id: "adv1",
    title: "Interstellar Diplomatic Liaisons",
    desc: "We facilitate communication between corporate, state, and independent actors to ensure consistent application of the Sol-Accords.",
    img: {
      src: "/images/updates/compliance-hero.webp",
      alt: "Diplomatic liaison terminal.",
    },
  },
  {
    id: "adv2",
    title: "Trade Harmonization Accords",
    desc: "Advocating for unified trade standards that prevent exploitation and ensure fair resource distribution across the belt.",
    img: {
      src: "/images/updates/strategic-focus.webp",
      alt: "Trade accord document.",
    },
  },
  {
    id: "adv3",
    title: "Orbital Environmental Protection",
    desc: "Lobbying for the creation of debris-free corridors and the designation of protected celestial wilderness zones.",
    img: {
      src: "/images/updates/planetary-defense-a1.webp",
      alt: "Planetary monitoring station.",
    },
  },
  {
    id: "adv4",
    title: "Humanitarian Space Rights",
    desc: "Promoting the fundamental rights of all individuals working in extreme environments, ensuring safety and equity for every colonist.",
    img: {
      src: "/images/updates/cadet-fellowship.webp",
      alt: "Safety briefing in an orbital habitat.",
    },
  },
];

export default function PolicyAdvocacy() {
  return (
    <Container className="py-20">
      <SectionHeader
        title={{
          content: "Policy Advocacy & Celestial Law",
        }}
        desc={{
          content: (
            <p className="opacity-75">
              Beyond auditing, we focus on the evolution of celestial law.
              Nebula Dynamics advocates for a future where the high frontier is
              not a lawless void, but a beacon of shared human integrity.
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
