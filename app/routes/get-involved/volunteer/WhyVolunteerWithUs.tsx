import ListCard_v2 from "~/src/components/cards/ListCard_v2";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    text: "Work directly with orbital missions to secure the future of our species.",
  },
  {
    id: "a2",
    text: "Assist in coordinating quantum simulations, satellite launches, and deep space telemetry.",
  },
  {
    id: "a3",
    text: "Contribute your skills — whether it’s aerospace engineering, quantum physics, or cosmic ethics.",
  },
  {
    id: "a4",
    text: "Help spread our vision through interstellar broadcasts and stellar news updates.",
  },
];

export default function WhyVolunteerWithUs() {
  return (
    <Container className="py-24! lg:py-32!">
      <div className="grid lg:grid-cols-2 lg:gap-16 items-center">
        <div className="w-full aspect-square border-8 border-white/5 bg-white/5 backdrop-blur-3xl rounded-3xl overflow-hidden shadow-2xl shadow-cyan-500/10 max-w-[600px] lg:max-w-none">
          <LazyImage
            src={"/images/nebula/about.png"}
            alt="Nebula Mission Crew interacting during a mission briefing."
            className="size-full object-cover scale-110 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
          />
        </div>
        <div className="space-y-8">
          <SectionHeader
            label={{ 
              content: "Why Enlist?",
              className: "text-accent font-black tracking-[0.3em] uppercase text-xs"
            }}
            title={{
              content: "Unified for the High Frontier",
              className: "text-4xl md:text-6xl font-black uppercase tracking-tighter italic text-white"
            }}
            desc={{
              content: (
                <div className="text-light/70 text-lg">
                  <p>
                    By enlisting with Nebula Dynamics, you become part of a 
                    movement that defends the high frontier, promotes innovation, 
                    and secures the future of humanity through collective expansion.
                  </p>
                  <p className="italic font-black text-accent mt-6 uppercase tracking-tighter text-2xl border-l-4 border-accent pl-6">
                    Real discovery begins when people reach out — not for 
                    themselves, but for the stars.
                  </p>
                </div>
              ),
            }}
            align="l"
            className="mx-0!"
          />
          <div className="space-y-4">
            <h3 className="font-black text-white/40 uppercase text-xs tracking-widest italic">Mission Objectives:</h3>
            <ul className="space-y-2">
              {data.map((item) => (
                <ListCard_v2 key={item.id} data={item} className="bg-white/5 border border-white/5 rounded-2xl py-4! text-white/80" />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Container>
  );
}
