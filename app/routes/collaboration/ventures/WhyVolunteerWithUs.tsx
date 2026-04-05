import ListCard_v2 from "~/src/components/cards/ListCard_v2";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    text: "Work directly with orbital missions to secure the future of our species.",
  },
  {
    id: "a2",
    text: "Assist in coordinating quantum simulations, satellite launches, and deep space telemetry.",
  },
  {
    id: "a3",
    text: "Contribute your skills — whether it’s aerospace engineering, quantum physics, or cosmic ethics.",
  },
  {
    id: "a4",
    text: "Help spread our vision through interstellar broadcasts and stellar news updates.",
  },
];

export default function WhyVolunteerWithUs() {
  return (
    <Container>
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <figure className="relative overflow-hidden border-16 border-accent-dark bg-accent-dark backdrop-blur-3xl shadow-2xl shadow-accent/20 group">
          <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          <LazyImage
            src={"/images/nebula/about.png"}
            alt="Nebula Mission Crew interacting during a mission briefing."
            className="w-full h-auto opacity-50 contrast-125 group-  group-hover:opacity-100 transition-all duration-700 hover:scale-110"
          />
          <figcaption className="sr-only">
            Reach across key orbital sectors and planetary bases
          </figcaption>
        </figure>

        <div className="space-y-8">
          <SectionHeader
            label={{
              content: "Why Enlist?",
            }}
            title={{
              content: "Unified for the High Frontier",
            }}
            desc={{
              content: (
                <div>
                  <p className="opacity-75">
                    By enlisting with Nebula Dynamics, you become part of a
                    movement that defends the high frontier, promotes
                    innovation, and secures the future of humanity through
                    collective expansion.
                  </p>
                  <p className="mt-4 italic text-accent-dark">
                    Real discovery begins when people reach out — not for
                    themselves, but for the stars.
                  </p>
                </div>
              ),
            }}
            align="l"
            className="mx-0!"
          />
          <div className="space-y-4">
            <h3>Mission Objectives:</h3>
            <ul className="space-y-2">
              {data.map((item) => (
                <ListCard_v2
                  key={item.id}
                  data={item}
                  className="bg-white/5 border border-white/5 py-4! text-white/80"
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Container>
  );
}
