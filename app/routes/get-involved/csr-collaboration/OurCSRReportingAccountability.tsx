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
    <Container className="py-24! lg:py-32!">
      <div className="grid lg:grid-cols-2 lg:gap-24 items-center">
        <div className="w-full aspect-square border-8 border-white/5 bg-white/5 backdrop-blur-3xl rounded-3xl overflow-hidden shadow-2xl shadow-cyan-500/10 max-w-[600px] lg:max-w-none">
          <LazyImage
            src="/images/nebula/about.png"
            alt="Team reviewing mission reports and telemetry documentation in central command."
            className="size-full object-cover scale-110 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
          />
        </div>
        <div className="space-y-8">
          <SectionHeader
            label={{ 
              content: "Accountability",
              className: "text-accent font-black tracking-[0.3em] uppercase text-xs"
            }}
            title={{
              content: "Aegis Reporting",
              className: "text-4xl md:text-6xl font-black uppercase tracking-tighter italic text-white"
            }}
            desc={{
              content: (
                <div className="text-light/70 text-lg">
                  <p>
                    We follow a structured and transparent mission reporting 
                    system to ensure full accountability for every alliance. 
                    Our ESG reporting includes cycle-based progress updates, 
                    clear resource utilization summaries, orbital 
                    documentation, and measurable security indicators.
                  </p>
                  <p className="italic font-black text-accent mt-6 uppercase tracking-tighter text-2xl border-l-4 border-accent pl-6">
                    Accountability, precision, and mission clarity — the 
                    foundation of every Aegis Alliance.
                  </p>
                </div>
              ),
            }}
            align="l"
            className="mx-0!"
          />
          <div className="space-y-4 text-white/80">
            <ul className="space-y-2">
              {data.map((item) => (
                <ListCard_v2 
                  key={item.id} 
                  data={item} 
                  className="bg-white/5 border border-white/5 rounded-2xl py-4!" 
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Container>
  );
}
