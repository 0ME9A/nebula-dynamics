import ListCard_v2 from "~/src/components/cards/ListCard_v2";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    text: "Multi-spectral analysis of asteroid composition to identify high-yield veins before extraction.",
  },
  {
    id: "a2",
    text: "Deployment of kinetic impactors to fragment large ores into manageable size for refinery intake.",
  },
  {
    id: "a3",
    text: "Microwave-assisted thermal extraction for the recovery of water and volatile gases in situ.",
  },
  {
    id: "a4",
    text: "Automated sorting and purification using magnetic separation and centrifuges in zero-g.",
  },
  {
    id: "a5",
    text: "Strategic orbital transport to Earth-LEO or Lunar refineries for final processing and distribution.",
  },
];

export default function ExtractionProtocol() {
  return (
    <Container id="protocol">
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div className="mt-8 sm:mt-16 lg:mt-0 space-y-8 order-1 lg:order-0">
          <SectionHeader
            title={{
              content: "Asteroid Extraction Protocol",
            }}
            desc={{
              content: (
                <p className="opacity-75">
                  Our extraction protocol is a marvel of autonomous engineering,
                  combining kinetic force with precise orbital chemistry to
                  harvest the building blocks of the stars without terrestrial
                  intervention.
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
            src={"/images/updates/extraction-protocol.webp"}
            alt="Nebula robotic extraction arms working on an asteroid surface."
            className="size-full object-cover opacity-50 contrast-125   hover:opacity-100 transition-all duration-700"
          />
        </div>
      </div>
    </Container>
  );
}
