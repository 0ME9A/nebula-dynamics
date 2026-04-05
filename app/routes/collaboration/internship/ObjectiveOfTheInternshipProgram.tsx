import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function ObjectiveOfTheInternshipProgram() {
  return (
    <Container>
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <figure className="relative overflow-hidden border-16 border-accent-dark bg-accent-dark backdrop-blur-3xl shadow-2xl shadow-accent/20 group">
          <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          <LazyImage
            src="/images/nebula/gallery-2.png"
            alt="Cadets collaborating and learning together in the mission control simulator."
            className="w-full h-auto opacity-50 contrast-125 group-  group-hover:opacity-100 transition-all duration-700 hover:scale-110"
          />
          <figcaption className="sr-only">
            Cadets collaborating and learning together in the mission control
            simulator.{" "}
          </figcaption>
        </figure>

        <div>
          <SectionHeader
            label={{
              content: "Program Overview",
            }}
            title={{
              content: "Mission Objectives",
            }}
            desc={{
              content: (
                <div>
                  <p className="opacity-75">
                    Our Cadet Program bridges academic learning with
                    mission-critical action — giving cadets the chance to
                    experience SpaceTech at the frontier, understand orbital
                    issues, and develop technical leadership skills.
                  </p>
                  <p className="opacity-75">
                    To nurture the next generation of aerospace leaders through
                    hands-on learning, mission exposure, and planetary
                    engagement.
                  </p>
                </div>
              ),
            }}
            align="l"
            className="mx-0!"
          />
        </div>
      </div>
    </Container>
  );
}
