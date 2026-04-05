import ListCard_v2 from "~/src/components/cards/ListCard_v2";
import ButtonLink from "~/src/components/Extended/ButtonLink";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function QuantumInfrastructure() {
  return (
    <Container id="missions">
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div className="relative overflow-hidden border-16 border-accent-dark bg-accent-dark backdrop-blur-3xl shadow-2xl shadow-accent/20 group">
          <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          <LazyImage
            src={"/images/nebula/gallery-1.png"}
            alt="Advanced satellite tech and orbital cleanup visualization."
            className="w-full h-auto opacity-50 contrast-125 group-  group-hover:opacity-100 transition-all duration-700 hover:scale-110"
          />
        </div>
        <div className="space-y-8">
          <SectionHeader
            label={{
              content: "Quantum Infrastructure",
            }}
            title={{
              content: "Securing the High Frontier through Sub-Zero Processing",
            }}
            desc={{
              content: (
                <div>
                  <p className="opacity-75">
                    Our Quantum Infrastructure division utilizes autonomous
                    Magnetar arrays to process high-velocity data across Low
                    Earth Orbit, ensuring secure communication for commercial
                    and scientific missions.
                  </p>
                </div>
              ),
            }}
            align="l"
            className="mx-0!"
          />
          <div className="space-y-4">
            <h3 className="">Key Focus Areas:</h3>
            <ul className="space-y-2">
              <ListCard_v2 data={{ text: "Autonomous Data Capture" }} />
              <ListCard_v2 data={{ text: "Quantum Telemetry Mapping" }} />
              <ListCard_v2 data={{ text: "Orbital Neural Synapse" }} />
            </ul>
          </div>
          <ButtonLink to={"/services/quantum-infrastructure"} className="mt-8">
            Mission Intelligence
          </ButtonLink>
        </div>
      </div>
    </Container>
  );
}
