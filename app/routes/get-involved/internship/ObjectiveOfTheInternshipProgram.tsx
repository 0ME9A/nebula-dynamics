import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function ObjectiveOfTheInternshipProgram() {
  return (
    <Container className="py-24! lg:py-32!">
      <div className="grid lg:grid-cols-2 lg:gap-24 items-center">
        <div className="w-full aspect-square border-8 border-white/5 bg-white/5 backdrop-blur-3xl rounded-3xl overflow-hidden shadow-2xl shadow-cyan-500/10 max-w-[600px] lg:max-w-none">
          <LazyImage
            src="/images/nebula/gallery-2.png"
            alt="Cadets collaborating and learning together in the mission control simulator."
            className="size-full object-cover scale-110 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
          />
        </div>
        <div className="space-y-8">
          <SectionHeader
            label={{ 
              content: "Program Overview",
              className: "text-accent font-black tracking-[0.3em] uppercase text-xs"
            }}
            title={{
              content: "Mission Objectives",
              className: "text-4xl md:text-6xl font-black uppercase tracking-tighter italic text-white"
            }}
            desc={{
              content: (
                <div className="text-light/70 text-lg">
                  <p>
                    Our Cadet Program bridges academic learning with
                    mission-critical action — giving cadets the chance to 
                    experience SpaceTech at the frontier, understand orbital 
                    issues, and develop technical leadership skills.
                  </p>
                  <p className="italic font-black text-accent mt-6 uppercase tracking-tighter text-2xl border-l-4 border-accent pl-6">
                    To nurture the next generation of aerospace leaders through 
                    hands-on learning, mission exposure, and planetary 
                    engagement.
                  </p>
                </div>
              ),
            }}
            align="l"
            className="mx-0!"
          />
        </div>
      </div>
    </Container>
  );
}
