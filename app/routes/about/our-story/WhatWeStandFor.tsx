import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    text: "Promoting human rights education in urban and rural areas.",
  },
  {
    id: "a2",
    text: "Providing legal awareness and advocacy support to vulnerable communities.",
  },
  {
    id: "a3",
    text: "Encouraging youth and women leadership in social reform.",
  },
  {
    id: "a4",
    text: "Building inclusive networks of change-makers and volunteers.",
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
              <p>
                Hands Of Faith Foundation believes that faith in humanity is the
                strongest force for change. We aim to create an environment
                where justice is accessible, dignity is respected, and every
                individual feels empowered to live freely and fearlessly.
              </p>
            ),
          }}
          align="l"
          className="mx-0!"
        />
        <p className="mt-2 font-semibold">Our efforts are focused on:</p>
      </div>
      <div className="h-full grid grid-cols-2 gap-4 md:gap-8">
        {data.map((item) => (
          <div
            key={item.id}
            className="p-4 lg:p-8 aspect-square flex items-center justify-center bs bg-light"
          >
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </Container>
  );
}
