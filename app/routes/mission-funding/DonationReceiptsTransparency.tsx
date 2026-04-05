import Container from "~/src/components/Container";
import SectionHeader from "~/src/components/SectionHeader";
import {
  FaShieldHalved,
  FaFileArrowDown,
  FaMagnifyingGlassChart,
} from "react-icons/fa6";

export default function DonationReceiptsTransparency() {
  const data = [
    {
      id: "dr1",
      icon: <FaShieldHalved />,
      title: "Tactical Receipt Generation",
      desc: "Every capital transit triggers an automated, encrypted mission receipt for your records, sent instantly to your neural comm-link.",
    },
    {
      id: "dr2",
      icon: <FaFileArrowDown />,
      title: "Real-Time Log Tracking",
      desc: "Monitor your investment's deployment status through our transparent mission log interface, updated with setiap telemetry packet.",
    },
    {
      id: "dr3",
      icon: <FaMagnifyingGlassChart />,
      title: "Annual Mission Audits",
      desc: "Nebula Dynamics undergoes rigorous third-party audits by interstellar financial regulators to ensure absolute resource integrity.",
    },
  ];

  return (
    <Container>
      <SectionHeader
        title={{
          content: "Telemetry Transparency & Documentation",
        }}
        desc={{
          content: (
            <p className="opacity-75">
              Strategic investments are handled with absolute precision. We
              provide full telemetry for every credit allocated, ensuring your
              contribution is documented and deployed exactly as protocol
              dictates.
            </p>
          ),
        }}
      />
      <div className="grid md:grid-cols-3 gap-8">
        {data.map((item) => (
          <div
            key={item.id}
            className="bg-white/5 border border-white/5 p-10! xl:p-12! hover:border-accent hover:shadow-[0_0_20px_rgba(6,182,212,0.1)] transition-all group"
          >
            <div className="size-16 flex items-center justify-center bg-accent/20 text-accent text-3xl mb-8 group-hover:scale-110 transition-transform">
              {item.icon}
            </div>
            <h4 className="text-xl font-black uppercase tracking-tighter italic text-white mb-4 group-hover:text-accent transition-colors">
              {item.title}
            </h4>
            <p className="text-sm text-light/50 group-hover:text-light transition-colors leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="p-12 bg-white/5 border border-white/10 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-5 font-black text-9xl italic group-hover:opacity-10 transition-opacity">
          SECURE
        </div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-10 relative z-10">
          <div className="space-y-4">
            <h3 className="text-3xl font-black uppercase tracking-tighter italic text-white">
              Encrypted Documentation
            </h3>
            <p className="text-light/50 max-w-2xl font-bold uppercase tracking-widest text-xs italic">
              All financial telemetry is stored on decentralized,
              quantum-resistant ledgers, guaranteeing that your contribution is
              immutable and traceable across all galactic sectors.
            </p>
          </div>
          <div className="px-10 py-5 bg-accent text-white font-black uppercase tracking-[0.2em] text-xs shadow-2xl shadow-cyan-500/30">
            MISSION STATUS: VERIFIED
          </div>
        </div>
      </div>
    </Container>
  );
}
