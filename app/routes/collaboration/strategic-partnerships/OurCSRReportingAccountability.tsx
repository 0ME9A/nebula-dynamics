import ListCard_v2 from "~/src/components/cards/ListCard_v2";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    text: "Mission Fidelity Reports: Detailed technical progress and resource utilization shared per cycle.",
  },
  {
    id: "a2",
    text: "Telemetry & Data Logs: Technical dossiers and impact telemetry from active mission modules.",
  },
  {
    id: "a3",
    text: "Compliance Verification: ESG-compliant documentation and mission alignment certificates.",
  },
  {
    id: "a4",
    text: "Strategic Recognition: Global acknowledgment in mission broadcasts and interstellar media.",
  },
];

export default function OurCSRReportingAccountability() {
  return (
    <Container>
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div className="relative overflow-hidden border-16 border-accent-dark bg-accent-dark backdrop-blur-3xl shadow-2xl shadow-accent/20 group">
          <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          <LazyImage
            src="/images/nebula/gallery-3.png"
            alt="Aegis Alliance strategic briefing and mission security."
            className="w-full h-auto opacity-50 contrast-125 group-  group-hover:opacity-100 transition-all duration-700 hover:scale-110"
          />
        </div>
        <div className="space-y-8">
          <SectionHeader
            label={{
              content: "Accountability",
            }}
            title={{
              content: "Aegis Reporting",
            }}
            desc={{
              content: (
                <div>
                  <p className="opacity-75">
                    We follow a structured and transparent mission reporting
                    system to ensure full accountability for every alliance. Our
                    ESG reporting includes cycle-based progress updates, clear
                    resource utilization summaries, orbital documentation, and
                    measurable security indicators.
                  </p>
                  <p className="italic text-accent-dark mt-6 border-l-4 border-accent-dark pl-6">
                    Accountability, precision, and mission clarity — the
                    foundation of every Aegis Alliance.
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
        </div>
      </div>
    </Container>
  );
}
