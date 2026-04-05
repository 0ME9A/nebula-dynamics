import { focusAreas } from "~/src/data/values";
import IconCard_v2 from "~/src/components/cards/IconCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function OurCoreValues() {
  return (
    <Container>
      <SectionHeader
        title={{
          content: "Mission Parameters",
        }}
        desc={{
          content: (
            <p>
              Our Mission Parameters define the critical vectors where Nebula
              Dynamics engineers transformation — pioneering orbital technology,
              securing planetary defense, and architecting the future of space
              civilization through precision and innovation.
            </p>
          ),
        }}
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3   gap-8 min-h-240">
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
