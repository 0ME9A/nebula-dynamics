import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";
import ListCard_v2 from "~/src/components/cards/ListCard_v2";

const data = [
  {
    id: "a1",
    text: "Fundamental Rights & Duties",
  },
  {
    id: "a2",
    text: "Equality and Non-Discrimination",
  },
  {
    id: "a3",
    text: "Gender Justice and Women’s Rights",
  },
  {
    id: "a4",
    text: "Child Protection and Education Rights",
  },
  {
    id: "a5",
    text: "Freedom of Speech and Expression",
  },
  {
    id: "a6",
    text: "Access to Justice and Legal Aid",
  },
  {
    id: "a7",
    text: "Civic Responsibility and Participation",
  },
];

export default function KeyFocusAreas() {
  return (
    <Container>
      <div className="grid lg:grid-cols-2 lg:gap-8 items-center">
        <div className="mt-8 sm:mt-16 lg:mt-0 space-y-8 order-1 lg:order-0">
          <SectionHeader
            title={{
              content: "Key Focus Areas",
            }}
            desc={{
              content: (
                <p>
                  We focus on educating people about their rights,
                  responsibilities, and the principles of equality and justice,
                  helping communities become aware, confident, and empowered.
                </p>
              ),
            }}
            align="l"
            className="mx-0!"
          />
          <div className="space-y-4">
            <ul className="[&_li]:p-4 [&_li]:bg-light space-y-1">
              {data.map((item) => (
                <ListCard_v2 key={item.id} data={item} />
              ))}
            </ul>
          </div>
        </div>
        <div className="size-full aspect-square border-16 border-light max-w-[600px] lg:max-w-none">
          <LazyImage
            src={"/images/session-a2.webp"}
            alt={
              "Community members attending a rights awareness session, highlighting education and empowerment."
            }
            className="size-full object-cover"
          />
        </div>
      </div>
    </Container>
  );
}
