import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    text: "Building the high-speed quantum backbone for the solar system.",
  },
  {
    id: "a2",
    text: "Identifying and deflecting near-Earth threats with the Aegis protocol.",
  },
  {
    id: "a3",
    text: "Designing sustainable modular living environments for zero-G.",
  },
  {
    id: "a4",
    text: "Pushing the boundaries of light-speed travel and communication.",
  },
];

export default function WhatWeStandFor() {
  return (
    <Container className="grid lg:grid-cols-2 gap-8 items-center space-y-0!">
      <div className="">
        <SectionHeader
          title={{
            content: "What We Stand For",
          }}
          desc={{
            content: (
              <p className="text-light/70 text-lg">
                Nebula Dynamics believes that curiosity is the strongest force
                for change. We aim to create a future where space is accessible,
                orbits are secured, and every individual feels empowered to
                explore the stars.
              </p>
            ),
          }}
          align="l"
          className="mx-0!"
        />
        <p className="mt-8 font-black uppercase tracking-widest text-accent-dark text-xs italic">
          Our efforts are focused on:
        </p>
      </div>
      <div className="h-full grid grid-cols-2   gap-8">
        {data.map((item) => (
          <div
            key={item.id}
            className="p-8 aspect-square flex items-center justify-center bg-white/5 border border-white/5 hover:border-accent/30 transition-all font-bold italic text-white/80"
          >
            <p className="text-center">{item.text}</p>
          </div>
        ))}
      </div>
    </Container>
  );
}
