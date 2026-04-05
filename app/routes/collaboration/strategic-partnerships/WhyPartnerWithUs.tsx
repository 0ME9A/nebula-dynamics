import ListCard_v2 from "~/src/components/cards/ListCard_v2";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    text: "Proven Strategic Expertise: Global leader in SpaceTech with transparent orbital operations.",
  },
  {
    id: "a2",
    text: "Planetary Safety Focus: Deep experience in defense, quantum security, and orbital cleanup.",
  },
  {
    id: "a3",
    text: "Technical Telemetry & Reporting: Real-time mission data and comprehensive impact assessments.",
  },
  {
    id: "a4",
    text: "Interstellar Visibility: Global brand recognition through mission-critical broadcasts.",
  },
  {
    id: "a5",
    text: "Dedicated ESG Interface: Specialized coordination team for technical roadmaps.",
  },
];

export default function WhyPartnerWithUs() {
  return (
    <Container>
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-8 order-1 lg:order-0">
          <SectionHeader
            label={{
              content: "Alliance Strategy",
            }}
            title={{
              content: "Why Align with Nebula",
            }}
            desc={{
              content: (
                <div>
                  <p className="opacity-75">
                    Partnering with Nebula Dynamics means joining a mission
                    dedicated to planetary defense, quantum security, and human
                    expansion. We ensure technical precision, secure telemetry,
                    and measurable orbital impact through every collaboration.
                  </p>
                </div>
              ),
            }}
            align="l"
            className="mx-0!"
          />
          <div className="space-y-4">
            <ul className="space-y-2">
              {data.map((item) => (
                <ListCard_v2 key={item.id} data={item} />
              ))}
            </ul>
          </div>
          <p className="italic text-accent-dark border-l-4 border-accent-dark pl-6">
            We ensure that every resource you contribute creates secure,
            traceable, and lasting planetary resilience.
          </p>
        </div>
        <div className="relative overflow-hidden border-16 border-accent-dark bg-accent-dark backdrop-blur-3xl shadow-2xl shadow-accent/20 group order-0 lg:order-1">
          <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          <LazyImage
            src="/images/nebula/gallery-3.png"
            alt="Aegis Alliance strategic briefing and mission security."
            className="w-full h-auto opacity-50 contrast-125 group-  group-hover:opacity-100 transition-all duration-700 hover:scale-110"
          />
        </div>
      </div>
    </Container>
  );
}
