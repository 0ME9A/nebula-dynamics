import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";
import ListCard_v2 from "~/src/components/cards/ListCard_v2";

const data = [
  {
    id: "a1",
    text: "Right to Legal Aid and Access to Justice.",
  },
  {
    id: "a2",
    text: "Women and Child Protection Laws.",
  },
  {
    id: "a3",
    text: "Labour Rights and Workplace Equality.",
  },
  {
    id: "a4",
    text: "Domestic Violence and Harassment Prevention.",
  },
  {
    id: "a5",
    text: "Legal Awareness for Rural and Marginalized Groups.",
  },
  {
    id: "a6",
    text: "Promotion of Constitutional Values and Civic Responsibility.",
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
                  Our focus is to make legal knowledge accessible to every
                  individual by simplifying complex laws, promoting rights
                  awareness, and ensuring that communities receive the guidance
                  they need to seek justice and protect themselves effectively.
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
            src={"/images/advocate-a1.webp"}
            alt="Advocate providing legal guidance to community members, symbolizing legal awareness, support, and access to justice."
            className="size-full object-cover rotate-y-180"
          />
        </div>
      </div>
    </Container>
  );
}
