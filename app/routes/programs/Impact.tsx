import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    program: "Orbital Clean-up",
    metrics: "50,000+ Debris Tracked",
    missions: "120+ Recovery Missions",
  },
  {
    id: "a2",
    program: "Quantum Research",
    metrics: "2,500+ Qubits Stabilized",
    missions: "60+ Physics Simulations",
  },
  {
    id: "a3",
    program: "Lunar Mining",
    metrics: "3,000+ Rovers Active",
    missions: "50+ Refineries Established",
  },
  {
    id: "a4",
    program: "Planetary Defense",
    metrics: "8,000+ NEOs Monitored",
    missions: "100+ Defense Protocols",
  },
];

export default function Impact() {
  return (
    <Container className="py-24! lg:py-32!">
      <SectionHeader
        title={{ 
          content: "Mission Telemetry",
          className: "text-5xl md:text-7xl font-black uppercase tracking-tighter italic text-white",
        }}
        desc={{
          content: (
            <div className="text-light/70 max-w-3xl mt-6">
              <p className="text-xl">
                Real-time data synchronization from our orbital and terrestrial 
                assets. Our impact is measured in secured pathways, 
                stabilized systems, and the relentless expansion of the 
                human footprint.
              </p>
            </div>
          ),
        }}
        align="l"
        className="mx-0!"
      />

      <div className="mt-16 overflow-hidden rounded-[2.5rem] border border-white/5 bg-white/5 backdrop-blur-3xl shadow-2xl shadow-cyan-500/5 relative group">
        <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
        <table className="w-full text-left text-sm md:text-lg border-collapse">
          <caption className="sr-only">
            Mission-wise impact summary including assets tracked and missions
            conducted
          </caption>

          <thead>
            <tr className="bg-white/10 text-accent border-b border-white/10">
              <th className="p-8 font-black uppercase italic tracking-widest text-xs">Mission Sector</th>
              <th className="p-8 font-black uppercase italic tracking-widest text-xs">Technical Metrics [Real-time]</th>
              <th className="p-8 font-black uppercase italic tracking-widest text-xs">Operational Status</th>
            </tr>
          </thead>

          <tbody className="text-light/60">
            {data.map((item) => (
              <tr key={item.id} className="border-t border-white/5 hover:bg-white/10 transition-all duration-300">
                <th scope="row" className="p-8 font-black text-white italic uppercase tracking-tighter text-2xl md:text-3xl">
                  {item.program}
                </th>
                <td className="p-8 font-mono text-accent/80 font-bold tracking-widest">{item.metrics}</td>
                <td className="p-8 font-bold text-light/80 italic">{item.missions}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 mt-16 px-8">
        <p className="max-w-lg text-light/30 italic font-medium">
          Note: Telemetry data is updated every 60 seconds via the Aegis 
          Quantum Link. Offline sync may cause minor discrepancies in real-time 
          viewing.
        </p>
        <div className="flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/20 rounded-full">
          <div className="size-2 bg-accent rounded-full animate-pulse"></div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">Systems Nominal // Link Active</span>
        </div>
      </div>
    </Container>
  );
}
