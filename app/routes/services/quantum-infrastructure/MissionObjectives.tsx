import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function MissionObjectives() {
  return (
    <Container>
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div className="relative overflow-hidden border-16 border-accent-dark bg-accent-dark backdrop-blur-3xl shadow-2xl shadow-accent/20 group">
          <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          <LazyImage
            src={"/images/updates/quantum-objective.webp"}
            alt={"Star Map of Nebula Dynamics Operational Sectors"}
            className="w-full h-auto opacity-50 contrast-125 group-  group-hover:opacity-100 transition-all duration-700 hover:scale-110"
          />
        </div>
        <div className="mt-8 sm:mt-16 lg:mt-0 space-y-8">
          <SectionHeader
            title={{
              content: "Mission Objectives",
            }}
            align="l"
            className="mx-0!"
          />
          <div className="space-y-2">
            <p>
              The primary objective of the Quantum Infrastructure initiative is
              to establish a resilient, unhackable communication backbone for
              interstellar civilization. We ensure that mission-critical data
              reaches its destination with zero latency and absolute integrity.
            </p>
            <p className="italic font-semibold font-title text-lg max-w-xl text-accent-dark">
              To build a galaxy where data is the most secure and reliable
              resource for human expansion.
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
}
