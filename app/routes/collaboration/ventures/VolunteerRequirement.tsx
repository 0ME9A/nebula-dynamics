import ListCard_v2 from "~/src/components/cards/ListCard_v2";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    text: "Technical Literacy: Proficiency in aerospace, quantum, or data systems.",
  },
  {
    id: "a2",
    text: "Mission Commitment: Willingness to dedicate at least 10 stellar hours per week.",
  },
  {
    id: "a3",
    text: "Ethics Alignment: Respect for Astra Ethics and planetary protection protocols.",
  },
  {
    id: "a4",
    text: "Physical Fitness: Capacity to operate in varied atmospheric or orbital conditions.",
  },
];

export default function VolunteerRequirement() {
  return (
    <Container>
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-8 order-1 lg:order-0">
          <SectionHeader
            label={{
              content: "Enlistment Criteria",
            }}
            title={{
              content: "Mission Ready Protocols",
            }}
            desc={{
              content: (
                <div>
                  <p className="opacity-75">
                    Joining the Nebula Dynamics crew requires technical
                    precision, dedication, and a commitment to human expansion.
                    These basic guidelines help ensure that every crew member is
                    prepared to contribute meaningfully and responsibly to our
                    interstellar missions.
                  </p>
                </div>
              ),
            }}
            align="l"
          />
          <div className="space-y-4">
            <h3>Minimum Requirements:</h3>
            <ul className="space-y-2">
              {data.map((item) => (
                <ListCard_v2 key={item.id} data={item} />
              ))}
            </ul>
          </div>
        </div>
        <figure className="relative overflow-hidden border-16 border-accent-dark bg-accent-dark backdrop-blur-3xl shadow-2xl shadow-accent/20 group order-0 lg:order-1">
          <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          <LazyImage
            src={"/images/nebula/gallery-2.png"}
            alt="Technical requirement briefing in the quantum lab."
            className="w-full h-auto opacity-50 contrast-125 group-  group-hover:opacity-100 transition-all duration-700 hover:scale-110"
          />
          <figcaption className="sr-only">
            Technical requirement briefing in the quantum lab.
          </figcaption>
        </figure>
      </div>
    </Container>
  );
}
