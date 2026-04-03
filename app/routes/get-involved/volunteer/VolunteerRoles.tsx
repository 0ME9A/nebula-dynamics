import { FaMicrochip, FaRegNewspaper, FaToolbox, FaMapMarkedAlt, FaShieldAlt } from "react-icons/fa";
import IconCard_v2 from "~/src/components/cards/IconCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export const data = [
  {
    id: "v1",
    title: "Orbital Technician",
    desc: "Support on-ground and in-orbit maintenance of satellite constellations and hardware.",
    icon: <FaToolbox />,
  },
  {
    id: "v2",
    title: "Quantum Research Assistant",
    desc: "Assist the physics team in stabilizing qubits and running complex interstellar simulations.",
    icon: <FaMicrochip />,
  },
  {
    id: "v3",
    title: "Mission Coordinator",
    desc: "Lead team logistics, mission briefing, and celestial navigation for deep space probes.",
    icon: <FaMapMarkedAlt />,
  },
  {
    id: "v4",
    title: "Media & Comms Officer",
    desc: "Document deep space missions through high-res orbital telemetry and cinematic storytelling.",
    icon: <FaRegNewspaper />,
  },
  {
    id: "v5",
    title: "Planetary Defense Analyst",
    desc: "Monitor Aegis sensor data for near-Earth object identification and threat assessment.",
    icon: <FaShieldAlt />,
  },
];

export default function VolunteerRoles() {
  return (
    <Container id="join-crew" className="py-24! lg:py-32!">
      <SectionHeader
        title={{
          content: "Active Duty Roles",
          className: "text-4xl md:text-6xl font-black uppercase tracking-tighter italic text-white",
        }}
        align="l"
        className="mx-0! mb-16"
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {data.map((item) => (
          <IconCard_v2
            key={item.id}
            data={item}
            className="bg-white/5 border border-white/10 hover:border-accent hover:shadow-[0_0_30px_rgba(6,182,212,0.1)] transition-all p-12! rounded-[2.5rem] group relative overflow-hidden"
          />
        ))}
        <div className="sm:col-span-2 bg-accent/5 border border-accent/20 rounded-[2.5rem] flex items-center p-12 group relative overflow-hidden">
          <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <p className="font-black italic text-2xl md:text-4xl text-white uppercase tracking-tighter leading-tight relative z-10">
            Don't see your specialty? Submit a custom mission profile.
          </p>
        </div>
      </div>
    </Container>
  );
}
