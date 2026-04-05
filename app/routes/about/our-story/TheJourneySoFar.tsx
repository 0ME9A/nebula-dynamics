import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    text: "Orbital missions focused on debris retrieval and navigation safety.",
  },
  {
    id: "a2",
    text: "Quantum breakthroughs in entanglement-based data encryption.",
  },
  {
    id: "a3",
    text: "Lunar habitation modules tested for long-term human presence.",
  },
  {
    id: "4",
    text: "Planetary defense protocols establishing the Aegis sensor grid.",
  },
];

export default function TheJourneySoFar() {
  return (
    <Container className="grid lg:grid-cols-2 gap-8 items-center">
      <div className="h-full grid grid-cols-2   gap-8 order-2 lg:order-0">
        {data.map((item) => (
          <div
            key={item.id}
            className="p-8 aspect-square flex items-center justify-center bg-white/5 border border-white/5 hover:border-accent/30 transition-all font-bold italic text-white/80 size-full"
          >
            <p className="text-center">{item.text}</p>
          </div>
        ))}
      </div>
      <div className="">
        <SectionHeader
          title={{
            content: "The Journey So Far",
          }}
          desc={{
            content: (
              <p className="text-light/70 text-lg">
                From launching small research satellites to leading interstellar
                infrastructure projects, our journey has been one of precision,
                perseverance, and vision.
              </p>
            ),
          }}
          align="l"
          className="mx-0!"
        />
        <p className="mt-8 font-black uppercase tracking-widest text-accent-dark text-xs italic">
          Today, Nebula Dynamics continues to push frontiers through:
        </p>
      </div>
    </Container>
  );
}
