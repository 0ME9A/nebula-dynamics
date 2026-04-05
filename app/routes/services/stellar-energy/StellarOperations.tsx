import ListCard_v2 from "~/src/components/cards/ListCard_v2";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    text: "Quarterly maintenance cycles for Dyson-lite arrays involving automated cleaning and panel replacement.",
  },
  {
    id: "a2",
    text: "Real-time grid balancing and load-shedding protocols to optimize power distribution across time-zones.",
  },
  {
    id: "a3",
    text: "Deployment of auxiliary microwave relays to deep-space research outposts and mining colonies.",
  },
  {
    id: "a4",
    text: "Integration of high-capacity fusion capacitors into the terrestrial and lunar energy backbones.",
  },
  {
    id: "a5",
    text: "Development of orbital fueling stations powered by direct-stellar extraction for long-range transit.",
  },
];

export default function StellarOperations() {
  return (
    <Container id="protocol">
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div className="mt-8 sm:mt-16 lg:mt-0 space-y-8 order-1 lg:order-0">
          <SectionHeader
            title={{
              content: "Stellar Energy Operations",
            }}
            desc={{
              content: (
                <p className="opacity-75">
                  Our operations are the heartbeat of the stellar grid,
                  maintaining the flow of power that sustains our species across
                  the solar system through autonomous excellence and unwavering
                  reliability.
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
        <div className="size-full aspect-square border-16 border-accent-dark h-fit lg:max-w-none shadow-2xl shadow-cyan-500/10">
          {" "}
          <LazyImage
            src={"/images/updates/stellar-operations.webp"}
            alt="Nebula maintenance drones working on a solar array."
            className="size-full object-cover opacity-50 contrast-125   hover:opacity-100 transition-all duration-700"
          />
        </div>
      </div>
    </Container>
  );
}
