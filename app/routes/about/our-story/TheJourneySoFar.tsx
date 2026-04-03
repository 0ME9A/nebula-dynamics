import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    text: "Awareness programs on fundamental rights and legal literacy.",
  },
  {
    id: "a2",
    text: "Women empowerment workshops promoting equality and safety.",
  },
  {
    id: "a3",
    text: "Youth for Justice drives encouraging civic participation.",
  },
  {
    id: "a4",
    text: "Community outreach initiatives bringing resources to the marginalized.",
  },
];

export default function TheJourneySoFar() {
  return (
    <Container className="grid lg:grid-cols-2 gap-8 items-center">
      <div className="h-full grid grid-cols-2 gap-4 md:gap-8 order-2 lg:order-0">
        {data.map((item) => (
          <div
            key={item.id}
            className="p-4 lg:p-8 aspect-square flex items-center justify-center bs bg-light size-full"
          >
            <p>{item.text}</p>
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
              <p>
                From organizing small community workshops to leading
                district-level awareness campaigns, our journey has been one of
                learning, perseverance, and faith.
              </p>
            ),
          }}
          align="l"
          className="mx-0!"
        />
        <p className="mt-2 font-semibold">
          Today, Hands Of Faith Foundation continues to reach thousands of
          people through:
        </p>
      </div>
    </Container>
  );
}
