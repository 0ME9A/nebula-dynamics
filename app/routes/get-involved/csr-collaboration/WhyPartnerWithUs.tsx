import ListCard_v2 from "~/src/components/cards/ListCard_v2";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    text: "Proven Strategic Expertise: Global leader in SpaceTech with transparent orbital operations.",
  },
  {
    id: "a2",
    text: "Planetary Safety Focus: Deep experience in defense, quantum security, and orbital cleanup.",
  },
  {
    id: "a3",
    text: "Technical Telemetry & Reporting: Real-time mission data and comprehensive impact assessments.",
  },
  {
    id: "a4",
    text: "Interstellar Visibility: Global brand recognition through mission-critical broadcasts.",
  },
  {
    id: "a5",
    text: "Dedicated ESG Interface: Specialized coordination team for technical roadmaps.",
  },
];

export default function WhyPartnerWithUs() {
  return (
    <Container className="py-24! lg:py-32!">
      <div className="grid lg:grid-cols-2 lg:gap-24 items-center">
        <div className="space-y-8 order-1 lg:order-0">
          <SectionHeader
            label={{ 
              content: "Alliance Strategy",
              className: "text-accent font-black tracking-[0.3em] uppercase text-xs"
            }}
            title={{
              content: "Why Align with Nebula",
              className: "text-4xl md:text-6xl font-black uppercase tracking-tighter italic text-white"
            }}
            desc={{
              content: (
                <div className="text-light/70 text-lg">
                  <p>
                    Partnering with Nebula Dynamics means joining a mission 
                    dedicated to planetary defense, quantum security, and human 
                    expansion. We ensure technical precision, secure 
                    telemetry, and measurable orbital impact through every 
                    collaboration.
                  </p>
                </div>
              ),
            }}
            align="l"
            className="mx-0!"
          />
          <div className="space-y-4 text-white/80">
            <ul className="space-y-2">
              {data.map((item) => (
                <ListCard_v2 
                  key={item.id} 
                  data={item} 
                  className="bg-white/5 border border-white/5 rounded-2xl py-4!" 
                />
              ))}
            </ul>
          </div>
          <p className="italic font-black text-accent text-2xl uppercase tracking-tighter border-l-4 border-accent pl-6">
            We ensure that every resource you contribute creates secure, 
            traceable, and lasting planetary resilience.
          </p>
        </div>
        <div className="w-full aspect-square border-8 border-white/5 bg-white/5 backdrop-blur-3xl rounded-3xl overflow-hidden shadow-2xl shadow-cyan-500/10 max-w-[600px] lg:max-w-none order-0 lg:order-1">
          <LazyImage
            src="/images/nebula/gallery-3.png"
            alt="Aegis Alliance strategic briefing and mission security."
            className="size-full object-cover scale-110 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
          />
        </div>
      </div>
    </Container>
  );
}
