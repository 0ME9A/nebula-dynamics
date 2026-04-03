import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import ImageCard from "~/src/components/cards/ImageCard";
import Container from "~/src/components/Container";
import ButtonLink from "~/src/components/Extended/ButtonLink";

const data = [
  {
    id: "a1",
    title: "Galactic Vision",
    desc: "To create a future where humanity thrives as a space-faring civilization, exploring the cosmos with responsibility and curiosity.",
    img: {
      src: "/images/nebula/missions.png",
      alt: "Futuristic galactic vision rendering",
    },
  },
  {
    id: "a2",
    title: "Orbital Mission",
    desc: "To build the satellite, quantum, and habitation networks that link our world to the stars, ensuring a secure and prosperous expansion.",
    img: {
      src: "/images/nebula/hero.png",
      alt: "Orbital mission networks",
    },
  },
];

export default function About() {
  return (
    <Container>
      <div className="grid lg:grid-cols-2 lg:gap-16 items-center">
        <div className="size-full aspect-square border-8 border-white/5 bg-white/5 backdrop-blur-md rounded-2xl overflow-hidden max-w-[600px] lg:max-w-none shadow-2xl shadow-cyan-500/10">
          <LazyImage
            src={"/images/nebula/about.png"}
            alt={"Nebula Mission Control"}
            className="size-full object-cover scale-110"
          />
        </div>
        <div className="mt-8 sm:mt-16 lg:mt-0 space-y-8">
          <SectionHeader
            title={{
              content: "About Nebula Dynamics",
            }}
            desc={{
              content: (
                <div className="text-light/70">
                  <p>
                    Founded with the vision to establish a sustainable
                    multi-planetary presence, Nebula Dynamics works to
                    strengthen the infrastructure of the high frontier.
                    Our missions aim to protect our home planet, empower
                    global connectivity, and architect the future of human
                    life among the stars.
                  </p>
                </div>
              ),
            }}
            align="l"
            className="mx-0!"
          />
          <div className="space-y-4">
            {data.map((item) => (
              <ImageCard key={item.id} data={item} className="bg-white/5 border border-white/5 hover:border-cyan-500/20 transition-colors" />
            ))}
          </div>
          <ButtonLink to={"/about"}>Explore Our Origin</ButtonLink>
        </div>
      </div>
    </Container>
  );
}
