import type { JSX } from "react";
import { FaShieldHalved, FaMicrochip } from "react-icons/fa6";
import { FaGlobeAmericas } from "react-icons/fa";
import Container from "~/src/components/Container";
import SectionHeader from "~/src/components/SectionHeader";
import IconCard_v2 from "~/src/components/cards/IconCard_v2";

type TMatters = {
  id: string;
  icon: JSX.Element;
  title: string;
  desc: string;
};

const matters: TMatters[] = [
  {
    id: "m1",
    icon: <FaShieldHalved />,
    title: "Planetary Defense",
    desc: "Every strategic investment helps identify and mitigate potential Near-Earth Object (NEO) threats to our civilization.",
  },
  {
    id: "m2",
    icon: <FaMicrochip />,
    title: "Quantum Breakthroughs",
    desc: "Accelerate the R&D of quantum communication protocols and orbital processing power for a faster, more secure future.",
  },
  {
    id: "m3",
    icon: <FaGlobeAmericas />,
    title: "Lunar Sustainability",
    desc: "Pioneer the technologies needed to sustainably source Helium-3 and rare Earth elements from our celestial neighbors.",
  },
];

export default function WhyYourSupportMatters() {
  return (
    <Container>
      <SectionHeader
        title={{
          content: "Why Strategic Investment Matters",
        }}
        desc={{
          content: (
            <p className="opacity-75">
              Your support is the rocket fuel for our most critical missions.
              From planetary defense to quantum infrastructure, we are working
              to ensure humanity's future among the stars.
            </p>
          ),
        }}
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {matters.map((item) => (
          <IconCard_v2 key={item.id} data={item} />
        ))}

        <div className="bg-white/5 border border-white/5 flex items-center p-12 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-5 font-black text-9xl italic group-hover:opacity-10 transition-opacity">
            FUTURE
          </div>
          <div className="space-y-6 relative z-10">
            <h3 className="text-2xl font-black uppercase tracking-tighter italic text-white leading-none">
              Securing The High <br />{" "}
              <span className="text-accent underline decoration-accent/20 underline-offset-8">
                Frontier
              </span>
            </h3>
            <p className="text-sm max-w-md uppercase tracking-widest italic opacity-75">
              // MISSION LOG: "The best way to predict the future is to build it
              ourselves in orbit."
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
}
