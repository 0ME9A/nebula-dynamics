import { focusAreas } from "~/src/data/values";
import IconCard_v2 from "~/src/components/cards/IconCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function FocusArea() {
  return (
    <Container>
      <SectionHeader
        title={{
          content: "Mission Sectors",
        }}
        desc={{
          content: (
            <div className="text-light/70">
              <p>
                Our Mission Sectors highlight the core frontiers where Nebula
                Dynamics drives innovation — empowering connectivity, securing
                orbits, and architecting the future through advanced
                engineering, AI, and lunar logistics.
              </p>
            </div>
          ),
        }}
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8">
        {focusAreas.map((item) => (
          <IconCard_v2
            key={item.id}
            data={item}
            className="bg-white/5 border border-white/5 hover:border-cyan-500/20 transition-all aspect-square justify-center h-full group"
          />
        ))}
      </div>
    </Container>
  );
}
