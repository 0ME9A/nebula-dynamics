import ListCard_v2 from "~/src/components/cards/ListCard_v2";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    text: "Awareness camps in rural and semi-urban regions on rights, health, and education.",
  },
  {
    id: "a2",
    text: "Community discussions on local issues, justice, and governance.",
  },
  {
    id: "a3",
    text: "Health and hygiene drives in collaboration with local health workers.",
  },
  {
    id: "a4",
    text: "Distribution of educational materials and sanitary kits in schools.",
  },
  {
    id: "a5",
    text: "Partnerships with local leaders and volunteers to strengthen community participation.",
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
            src={"/images/volunteer-a3.webp"}
            alt="Volunteers engaging with local community members during an outreach activity, promoting awareness, support, and collective participation."
            className="size-full object-cover"
          />
        </div>
      </div>
    </Container>
  );
}
