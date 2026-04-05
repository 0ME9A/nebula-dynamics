import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    program: "Quantum Infra",
    metrics: "50,000+ Terabytes Synced",
    missions: "120+ Uplink Nodes",
  },
  {
    id: "a2",
    program: "Deep Space Logistics",
    metrics: "2,500+ Automated Freighters",
    missions: "60+ Solar Corridors",
  },
  {
    id: "a3",
    program: "Asteroid Mining",
    metrics: "3,000+ Extraction Drones",
    missions: "50+ Belt Refineries",
  },
  {
    id: "a4",
    program: "Stellar Energy",
    metrics: "8,000+ Dyson Collectors",
    missions: "100+ Transmission Arrays",
  },
];

export default function GalacticCompliance() {
  return (
    <Container>
      <SectionHeader
        title={{
          content: "Mission Telemetry",
        }}
        desc={{
          content: (
            <div>
              <p className="opacity-75">
                Real-time data synchronization from our orbital and terrestrial
                assets. Our GalacticCompliance is measured in secured pathways,
                stabilized systems, and the relentless expansion of the human
                footprint.
              </p>
            </div>
          ),
        }}
        align="l"
        className="mx-0!"
      />

      <div className="overflow-x-auto border border-white/5 bg-white/5 backdrop-blur-3xl shadow-2xl relative group">
        <table className="w-full text-left text-sm md:text-lg border-collapse">
          <caption className="sr-only">
            Mission-wise GalacticCompliance summary including assets tracked and
            missions conducted
          </caption>

          <thead>
            <tr className="bg-white/10 text-accent border-b border-white/10">
              <th className="p-8 font-black uppercase italic tracking-widest text-xs">
                Mission Sector
              </th>
              <th className="p-8 font-black uppercase italic tracking-widest text-xs">
                Technical Metrics [Real-time]
              </th>
              <th className="p-8 font-black uppercase italic tracking-widest text-xs">
                Operational Status
              </th>
            </tr>
          </thead>

          <tbody className="text-light/60">
            {data.map((item) => (
              <tr
                key={item.id}
                className="border-t border-white/5 hover:bg-white/10 transition-all duration-300"
              >
                <th
                  scope="row"
                  className="p-8 text-white italic uppercase tracking-tighter text-2xl md:text-3xl"
                >
                  {item.program}
                </th>
                <td className="p-8 font-mono text-accent-dark text-italic">
                  {item.metrics}
                </td>
                <td className="p-8 text-light italic">{item.missions}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
        <p className="max-w-lg italic font-medium opacity-75">
          Note: Telemetry data is updated every 60 seconds via the Aegis Quantum
          Link. Offline sync may cause minor discrepancies in real-time viewing.
        </p>
        <div className="flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/20">
          <div className="size-2 bg-accent animate-pulse"></div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">
            Systems Nominal // Link Active
          </span>
        </div>
      </div>
    </Container>
  );
}
