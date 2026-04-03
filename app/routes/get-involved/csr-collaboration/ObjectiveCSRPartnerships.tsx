import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function ObjectiveCSRPartnerships() {
  return (
    <Container className="py-24! lg:py-32!">
      <div className="grid lg:grid-cols-2 lg:gap-24 items-center">
        <div className="w-full aspect-square border-8 border-white/5 bg-white/5 backdrop-blur-3xl rounded-3xl overflow-hidden shadow-2xl shadow-cyan-500/10 max-w-[600px] lg:max-w-none">
          <LazyImage
            src="/images/nebula/gallery-3.png"
            alt="A collaborative briefing symbolizing Aegis Alliance mission planning and security impact."
            className="size-full object-cover scale-110 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
          />
        </div>
        <div className="space-y-8">
          <SectionHeader
            label={{ 
              content: "Strategic Alignment",
              className: "text-accent font-black tracking-[0.3em] uppercase text-xs"
            }}
            title={{
              content: "Aegis Alliance Objectives",
              className: "text-4xl md:text-6xl font-black uppercase tracking-tighter italic text-white"
            }}
            desc={{
              content: (
                <div className="text-light/70 text-lg">
                  <p>
                    Our ESG initiatives are designed to create{" "}
                    <strong className="text-accent uppercase italic font-black">
                      long-term orbital impact
                    </strong> 
                    through focused interventions in planetary defense, quantum 
                    security, and mission-critical hardware. Together, we turn 
                    strategic resources into mission results — and innovation 
                    into planetary action.
                  </p>
                  <p className="italic font-black text-accent mt-6 uppercase tracking-tighter text-2xl border-l-4 border-accent pl-6">
                    To align corporate strategic responsibility with real 
                    orbital development and global security empowerment.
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
