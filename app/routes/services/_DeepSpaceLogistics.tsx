import ButtonLink from "~/src/components/Extended/ButtonLink";
import ListCard_v2 from "~/src/components/cards/ListCard_v2";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function DeepSpaceLogistics() {
  return (
    <Container>
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div className="relative overflow-hidden border-16 border-accent-dark bg-accent-dark backdrop-blur-3xl shadow-2xl shadow-accent/20 group order-0 lg:order-2">
          <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          <LazyImage
            src={"/images/nebula/gallery-2.png"}
            alt="Futuristic logistics and orbital transport."
            className="w-full h-auto opacity-50 contrast-125 group-hover:opacity-100 transition-all duration-700 hover:scale-110"
          />
        </div>
        <div className="space-y-8 lg:order-1">
          <SectionHeader
            label={{
              content: "Deep Space Logistics",
            }}
            title={{
              content: "Advancing the Boundaries of Interstellar Transport",
            }}
            desc={{
              content: (
                <div>
                  <p className="opacity-75">
                    Our Deep Space Logistics division focuses on the development
                    of automated transport corridors and resource management
                    systems for long-range missions across the solar system.
                  </p>
                </div>
              ),
            }}
            align="l"
            className="mx-0!"
          />
          <div className="space-y-4">
            <h3>Key Focus Areas:</h3>
            <ul className="space-y-2">
              <ListCard_v2 data={{ text: "Automated Corridor Management" }} />
              <ListCard_v2 data={{ text: "Resource Distribution Nodes" }} />
              <ListCard_v2 data={{ text: "Interplanetary Freight Ethics" }} />
            </ul>
          </div>
          <ButtonLink to={"/services/deep-space-logistics"} className="mt-8">
            Project Telemetry
          </ButtonLink>
        </div>
      </div>
    </Container>
  );
}
