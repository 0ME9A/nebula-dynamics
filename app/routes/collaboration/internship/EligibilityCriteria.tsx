import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";
import ListCard_v2 from "~/src/components/cards/ListCard_v2";

const data = [
  {
    id: "a1",
    text: "Academic Track: Enrolled in or graduated from Aerospace, Physics, or CS programs.",
  },
  {
    id: "a2",
    text: "Technical Proficiency: Basic mastery of MATLAB, Python, or quantum tools.",
  },
  {
    id: "a3",
    text: "Collaborative Precision: Strong teamwork and decision-making under stress.",
  },
  {
    id: "a4",
    text: "Mission Alignment: Vision for human expansion and planetary protection.",
  },
];

export default function EligibilityCriteria() {
  return (
    <Container>
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <figure className="relative overflow-hidden border-16 border-accent-dark bg-accent-dark backdrop-blur-3xl shadow-2xl shadow-accent/20 group order-0 lg:order-1">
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
              content: "Selection Protocols",
            }}
            title={{
              content: "Cadet Eligibility",
            }}
            desc={{
              content: (
                <div>
                  <p className="opacity-75">
                    Our Cadet Program welcomes individuals who are driven by
                    precision, innovation, and a desire to contribute
                    meaningfully to human expansion. These criteria help ensure
                    that cadets are prepared to grow, collaborate, and make a
                    real impact through our orbital missions.
                  </p>
                </div>
              ),
            }}
            align="l"
            className="mx-0!"
          />
          <ul className="space-y-2 mt-8">
            {data.map((item) => (
              <ListCard_v2 key={item.id} data={item} />
            ))}
          </ul>
        </div>
      </div>
    </Container>
  );
}
