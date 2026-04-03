import ListCard_v2 from "~/src/components/cards/ListCard_v2";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    text: "Workshops in schools and colleges on social justice, equality, and civic duties.",
  },
  {
    id: "a2",
    text: "Youth awareness marches and campaigns on issues like human rights, environment, and gender equality.",
  },
  {
    id: "a3",
    text: "Internship and leadership training for students and volunteers.",
  },
  {
    id: "a4",
    text: "Dialogue forums and debates encouraging youth to express and lead community solutions.",
  },
  {
    id: "a5",
    text: "Collaboration with universities and youth clubs for awareness and volunteer engagement.",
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
                  Our activities are designed to empower women through
                  awareness, education, leadership training, and community
                  support—helping them build confidence, access opportunities,
                  and lead meaningful change in their families and communities.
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
            src={"/images/volunteer-a5.webp"}
            alt="Group of young volunteers participating in a community awareness activity, symbolizing leadership and youth-driven social action."
            className="size-full object-cover"
          />
        </div>
      </div>
    </Container>
  );
}
