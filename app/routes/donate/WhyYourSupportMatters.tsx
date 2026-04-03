import {
  PiRocketBold,
  PiWavesBold,
  PiPlanetBold,
  PiShieldBold,
} from "react-icons/pi";
import IconCard_v2 from "~/src/components/cards/IconCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "s1",
    title: "Orbital Security",
    desc: "Powering the autonomous fleet for debris mitigation.",
    icon: <PiRocketBold />,
  },
  {
    id: "s2",
    title: "Quantum Infrastructure",
    desc: "Building the unhackable galactic communication grid.",
    icon: <PiWavesBold />,
  },
  {
    id: "s3",
    title: "Lunar Resource R&D",
    desc: "Extracting Helium-3 for terrestrial fusion energy.",
    icon: <PiPlanetBold />,
  },
  {
    id: "s4",
    title: "Planetary Defense",
    desc: "Securing Earth from Near-Earth Object threats.",
    icon: <PiShieldBold />,
  },
];

export default function FocusArea() {
  return (
    <Container className="py-24! lg:py-32!">
      <SectionHeader
        title={{
          content: "Why Your Investment Matters",
          className: "text-4xl md:text-6xl font-black uppercase tracking-tighter italic text-white",
        }}
        desc={{
          content: (
            <div className="text-light/70 text-lg max-w-3xl mt-6">
              <p>
                Your capital helps us focus on the critical frontiers that 
                ensure human continuity. By funding advanced aerospace R&D, 
                quantum computing, and orbital defense, you are building the 
                safety net for Earth while expanding the reach of our species.
              </p>
            </div>
          ),
        }}
        align="l"
        className="mx-0!"
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10 mt-16">
        {data.map((item) => (
          <IconCard_v2
            key={item.id}
            data={item}
            className="bg-white/5 border border-white/5 rounded-[2.5rem] p-12! aspect-square justify-center h-full hover:border-accent hover:shadow-[0_0_30px_rgba(6,182,212,0.1)] transition-all group"
          />
        ))}
        <div className="sm:col-span-2 bg-white/5 border border-white/5 rounded-[2.5rem] flex items-center p-12 relative overflow-hidden group">
          <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <p className="font-black italic text-3xl md:text-5xl max-w-md text-white uppercase tracking-tighter leading-[0.9] relative z-10">
            Every unit of capital creates a ripple in the fabric of the future.
          </p>
        </div>
      </div>
    </Container>
  );
}
