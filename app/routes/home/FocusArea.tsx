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
            <div>
              <p className="opacity-75">
                Our Mission Sectors highlight the core frontiers where Nebula
                Dynamics drives innovation — empowering connectivity, securing
                orbits, and architecting the future through advanced
                engineering, AI, and lunar logistics.
              </p>
            </div>
          ),
        }}
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {focusAreas.map((item) => (
          <IconCard_v2 key={item.id} data={item} className="aspect-square flex items-center justify-center"/>
        ))}
      </div>
    </Container>
  );
}
