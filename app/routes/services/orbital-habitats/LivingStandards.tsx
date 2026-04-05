import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";
import ListCard_v2 from "~/src/components/cards/ListCard_v2";

const data = [
  {
    id: "a1",
    text: "Closed-Loop Life Support Systems",
  },
  {
    id: "a2",
    text: "Artificial Gravity & Centrifugal stability",
  },
  {
    id: "a3",
    text: "High-Efficiency Waste & Water Recycling",
  },
  {
    id: "a4",
    text: "Radiation-Resistant Hull Integrity",
  },
  {
    id: "a5",
    text: "Zero-G Ergonomic Living Quarters",
  },
  {
    id: "a6",
    text: "Automated Hydroponic Nutrient Cycles",
  },
  {
    id: "a7",
    text: "Interstellar Psychological Sustainment",
  },
];

export default function LivingStandards() {
  return (
    <Container>
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div className="mt-8 sm:mt-16 lg:mt-0 space-y-8 order-1 lg:order-0">
          <SectionHeader
            title={{
              content: "Habitation Frameworks",
            }}
            desc={{
              content: (
                <p className="opacity-75">
                  We focus on the primary pillars of human sustainment in space:
                  atmosphere control, gravitational health, and sustainable
                  resource cycles to ensure a thriving orbital community.
                </p>
              ),
            }}
            align="l"
            className="mx-0!"
          />
          <div className="space-y-4">
            <ul className="[&_li]:p-4 [&_li]:bg-accent-dark/20 space-y-1">
              {data.map((item) => (
                <ListCard_v2 key={item.id} data={item} />
              ))}
            </ul>
          </div>
        </div>
        <div className="size-full aspect-square border-16 border-accent-dark h-fit lg:max-w-none shadow-2xl shadow-accent/10">
          <LazyImage
            src={"/images/updates/architecture-summit.webp"}
            alt={
              "Futuristic orbital architecture and living standards visualizeation."
            }
            className="size-full object-cover opacity-50 contrast-125   hover:opacity-100 transition-all duration-700"
          />
        </div>
      </div>
    </Container>
  );
}
