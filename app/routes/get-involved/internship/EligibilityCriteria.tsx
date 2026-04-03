import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";
import ListCard_v2 from "~/src/components/cards/ListCard_v2";

const data = [
  {
    id: "a1",
    text: "Academic Track: Enrolled in or graduated from Aerospace, Physics, or CS programs.",
  },
  {
    id: "a2",
    text: "Technical Proficiency: Basic mastery of MATLAB, Python, or quantum tools.",
  },
  {
    id: "a3",
    text: "Collaborative Precision: Strong teamwork and decision-making under stress.",
  },
  {
    id: "a4",
    text: "Mission Alignment: Vision for human expansion and planetary protection.",
  },
];

export default function EligibilityCriteria() {
  return (
    <Container className="py-24! lg:py-32!">
      <div className="grid lg:grid-cols-2 lg:gap-24 items-center">
        <div className="space-y-8 order-1 lg:order-0">
          <SectionHeader
            label={{ 
              content: "Selection Protocols",
              className: "text-accent font-black tracking-[0.3em] uppercase text-xs"
            }}
            title={{
              content: "Cadet Eligibility",
              className: "text-4xl md:text-6xl font-black uppercase tracking-tighter italic text-white"
            }}
            desc={{
              content: (
                <div className="text-light/70 text-lg">
                  <p>
                    Our Cadet Program welcomes individuals who are driven by 
                    precision, innovation, and a desire to contribute 
                    meaningfully to human expansion. These criteria help ensure 
                    that cadets are prepared to grow, collaborate, and make a 
                    real impact through our orbital missions.
                  </p>
                </div>
              ),
            }}
            align="l"
            className="mx-0!"
          />
          <ul className="space-y-4">
            {data.map((item) => (
              <ListCard_v2
                key={item.id}
                data={item}
                className="bg-white/5 border border-white/10 rounded-2xl py-6! text-white/80"
                iconType="disk"
              />
            ))}
          </ul>
        </div>
        <div className="w-full aspect-square border-8 border-white/5 bg-white/5 backdrop-blur-3xl rounded-3xl overflow-hidden shadow-2xl shadow-cyan-500/10 max-w-[600px] lg:max-w-none order-0 lg:order-1">
          <LazyImage
            src="/images/nebula/gallery-2.png"
            alt="Cadets collaborating during a technical orientation session."
            className="size-full object-cover scale-110 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
          />
        </div>
      </div>
    </Container>
  );
}
