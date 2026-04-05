import ListCard_v2 from "~/src/components/cards/ListCard_v2";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    text: "Deployment of high-gain satellite relays in Geostationary Orbit.",
  },
  {
    id: "a2",
    text: "Stabilization of quantum nodes for unhackable interstellar data transfer.",
  },
  {
    id: "a3",
    text: "Real-time telemetry analysis and mission-critical command cycle optimization.",
  },
  {
    id: "a4",
    text: "Maintenance and inspection of orbital processing clusters via autonomous drones.",
  },
  {
    id: "a5",
    text: "Collaboration with global aerospace agencies to define interstellar data standards.",
  },
];

export default function MissionActivities() {
  return (
    <Container>
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-8 order-1 lg:order-0">
          <SectionHeader
            title={{
              content: "Mission Activities",
            }}
            desc={{
              content: (
                <p>
                  Through our activities, we ensure that Nebula Dynamics
                  maintains the most resilient and secure infrastructure in the
                  solar system, empowering humanity to expand with confidence.
                </p>
              ),
            }}
            align="l"
          >
            <ul className="space-y-2">
              {data.map((item) => (
                <ListCard_v2 key={item.id} data={item} />
              ))}
            </ul>
          </SectionHeader>
        </div>
        <div className="size-full aspect-square h-fit border-16 border-accent-dark bg-accent-dark lg:max-w-none order-0 lg:order-1 overflow-hidden">
          <LazyImage
            src={"/images/updates/cadet-fellowship.webp"}
            alt={"Nebula Mission Control coordinating satellite deployment."}
            className="size-full object-cover opacity-50 contrast-150   hover:opacity-100 transition-all duration-700"
          />
        </div>
      </div>
    </Container>
  );
}
