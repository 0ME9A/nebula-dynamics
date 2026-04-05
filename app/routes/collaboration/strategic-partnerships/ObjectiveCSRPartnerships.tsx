import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function ObjectiveCSRPartnerships() {
  return (
    <Container>
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div className="relative overflow-hidden border-16 border-accent-dark bg-accent-dark backdrop-blur-3xl shadow-2xl shadow-accent/20 group">
          <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          <LazyImage
            src="/images/nebula/gallery-3.png"
            alt="A collaborative briefing symbolizing Aegis Alliance mission planning and security impact."
            className="w-full h-auto opacity-50 contrast-125 group-  group-hover:opacity-100 transition-all duration-700 hover:scale-110"
          />
        </div>
        <div className="space-y-8">
          <SectionHeader
            label={{
              content: "Strategic Alignment",
            }}
            title={{
              content: "Aegis Alliance Objectives",
            }}
            desc={{
              content: (
                <div>
                  <p className="opacity-75">
                    Our ESG initiatives are designed to create{" "}
                    <strong className="text-accent">
                      long-term orbital impact
                    </strong>{" "}
                    through focused interventions in planetary defense, quantum
                    security, and mission-critical hardware. Together, we turn
                    strategic resources into mission results — and innovation
                    into planetary action.
                  </p>
                  <p className="opacity-75">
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
