import ListCard_v2 from "~/src/components/cards/ListCard_v2";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    text: "Orbital drayage and short-range cargo transfers between LEO hubs.",
  },
  {
    id: "a2",
    text: "Maintenance and refueling operations at Lagrange Point fuel depots.",
  },
  {
    id: "a3",
    text: "Deep-space escort coordination for high-value research payloads.",
  },
  {
    id: "a4",
    text: "Real-time telemetry and routing optimization for autonomous haulers.",
  },
  {
    id: "a5",
    text: "Strategic collaboration with asteroid mining units for resource ferry.",
  },
];

export default function LogisticsOperations() {
  return (
    <Container>
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div className="mt-8 sm:mt-16 lg:mt-0 space-y-8 order-1 lg:order-0">
          <SectionHeader
            title={{
              content: "Logistics Operations",
            }}
            desc={{
              content: (
                <p className="opacity-75">
                  Our operations are the pulse of interstellar commerce,
                  ensuring that every mission, outpost, and station remains
                  fully supplied and operational through precise execution and
                  autonomous mastery.
                </p>
              ),
            }}
            align="l"
            className="mx-0!"
          />
          <ul className="space-y-2">
            {data.map((item) => (
              <ListCard_v2 key={item.id} data={item} />
            ))}
          </ul>
        </div>
        <div className="size-full aspect-square border-16 border-accent-dark h-fit lg:max-w-none shadow-2xl shadow-accent/10">
          <LazyImage
            src={"/images/updates/logistics-operations.webp"}
            alt={"Nebula Logistics Hub coordinating massive cargo transfers."}
            className="size-full object-cover opacity-50 contrast-125   hover:opacity-100 transition-all duration-700"
          />
        </div>
      </div>
    </Container>
  );
}
