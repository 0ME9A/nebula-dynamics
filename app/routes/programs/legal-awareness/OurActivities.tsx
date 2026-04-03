import ListCard_v2 from "~/src/components/cards/ListCard_v2";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    text: "Organizing legal literacy camps in rural and urban areas.",
  },
  {
    id: "a2",
    text: "Conducting school and college awareness sessions</strong> on rights and duties.",
  },
  {
    id: "a3",
    text: "Distributing educational materials and digital handbooks on common legal issues.",
  },
  {
    id: "a4",
    text: "Hosting community discussions and public talks on justice and equality.",
  },
  {
    id: "a5",
    text: "Partnering with lawyers, legal aid cells, and social organizations for outreach.",
  },
];

export default function OurActivities() {
  return (
    <Container>
      <div className="grid lg:grid-cols-2 lg:gap-8 items-center">
        <div className="mt-8 sm:mt-16 lg:mt-0 space-y-8 order-1 lg:order-0">
          <SectionHeader
            title={{
              content: "Our Activities",
            }}
            desc={{
              content: (
                <p>
                  Through our activities, we work to spread legal awareness,
                  empower communities, and ensure that every individual
                  understands their rights and can access justice confidently
                  and independently.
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
            src={"/images/hands.webp"}
            alt={
              "Group of diverse hands united together, representing teamwork and empowerment"
            }
            className="size-full object-cover rotate-y-180"
          />
        </div>
      </div>
    </Container>
  );
}
