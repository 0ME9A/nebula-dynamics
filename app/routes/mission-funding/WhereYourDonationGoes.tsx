import { useState } from "react";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "w1",
    title: "Orbital R&D",
    percentage: 45,
    desc: "Direct funding for satellite engineering, quantum hardware prototypes, and orbital deployment logistics.",
    color: "#06b6d4", // Cyan-500
  },
  {
    id: "w2",
    title: "Mission Ops",
    percentage: 30,
    desc: "Sustaining command center operations, neural uplink integrity, and real-time telemetry monitoring.",
    color: "#0891b2", // Cyan-600
  },
  {
    id: "w3",
    title: "Cadet Academy",
    percentage: 15,
    desc: "Recruiting and training mission commanders and interstellar specialists for upcoming sector expansions.",
    color: "#0e7490", // Cyan-700
  },
  {
    id: "w4",
    title: "Administration",
    percentage: 10,
    desc: "Handling agency overhead, legal compliance (Galactic Accords), and strategic alliance management.",
    color: "#155e75", // Cyan-800
  },
];

export default function WhereYourInvestmentGoes() {
  const [active, setActive] = useState(data[0]);

  return (
    <Container>
      <SectionHeader
        title={{
          content: "Capital Stewardship & Allocation",
        }}
        desc={{
          content: (
            <p className="opacity-75">
              Nebula Dynamics ensures 90% of all strategic investment goes
              directly into high-impact orbital missions and technological R&D.
              Review our mission-critical allocation telemetry below.
            </p>
          ),
        }}
      />

      <div className="mt-16 mb-12 p-10 bg-white/5 border border-white/10 backdrop-blur-xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h3 className="text-4xl font-black uppercase tracking-tighter italic text-white underline decoration-accent/20 underline-offset-8">
              Mission Sector:{" "}
              <span className="text-accent">{active.title}</span>
            </h3>
            <p className="text-light/70 leading-relaxed font-bold uppercase tracking-widest text-[10px] italic">
              // SECTOR INTEL: {active.desc}
            </p>
          </div>
          <div className="space-y-6">
            <div className="flex justify-between items-end mb-2">
              <span className="text-xs font-black uppercase tracking-[0.4em] text-white/40">
                RESOURCE ALLOCATION
              </span>
              <span className="text-5xl font-black text-accent italic">
                {active.percentage}%
              </span>
            </div>
            <div className="relative h-4 w-full bg-white/10 cursor-pointer overflow-hidden border border-white/10">
              {data.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setActive(item)}
                  className={`absolute top-0 left-0 h-full transition-all duration-500 cursor-crosshair hover:brightness-125`}
                  style={{
                    width: `${item.percentage}%`,
                    backgroundColor: item.color,
                    left: `${data.slice(0, data.indexOf(item)).reduce((acc, curr) => acc + curr.percentage, 0)}%`,
                    opacity: active.id === item.id ? 1 : 0.3,
                  }}
                />
              ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4   mt-8">
              {data.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActive(item)}
                  className={`p-4 border text-[10px] uppercase font-black tracking-widest transition-all ${
                    active.id === item.id
                      ? "bg-accent border-accent text-white"
                      : "bg-white/5 border-white/10 text-white/40 hover:border-accent/50"
                  }`}
                >
                  {item.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="p-8 bg-accent/5 border border-accent/20 relative overflow-hidden group col-span-full">
          <div className="absolute top-0 right-0 p-8 opacity-5 font-black text-9xl italic group-hover:opacity-10 transition-opacity">
            TRUST
          </div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10">
            <div className="space-y-4">
              <h4 className="text-2xl font-black uppercase tracking-tighter italic text-white">
                Direct Mission Impact
              </h4>
              <p className="text-light/50 font-bold uppercase tracking-widest text-[10px] italic max-w-2xl">
                90% of mission funding is deployed into technical assets,
                bypassing legacy administrative friction. Every credit spent is
                a credit for human progress.
              </p>
            </div>
            <div className="px-8 py-4 bg-white/5 border border-white/10 shadow-[0_0_20px_rgba(6,182,212,0.2)] text-center">
              <span className="text-4xl font-black text-white italic">90%</span>
              <span className="block text-[10px] font-black uppercase tracking-widest text-accent mt-1">
                DIRECT DEPLOYMENT RATE
              </span>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}
