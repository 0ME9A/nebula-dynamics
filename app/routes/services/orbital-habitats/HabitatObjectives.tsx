import Container from "~/src/components/Container";
import SectionHeader from "~/src/components/SectionHeader";

export default function HabitatObjectives() {
  return (
    <Container>
      <SectionHeader
        title={{
          content: "Objectives of the Sustainment Mission",
        }}
        desc={{
          content: (
            <p className="opacity-75">
              Nebula Dynamics is committed to establishing a sustainable,
              long-term human presence in orbit. Our primary mission involves
              the design and deployment of shielded modular habitats capable of
              supporting diverse mission profiles and commercial expansion.
            </p>
          ),
        }}
        align="l"
        className="mx-0!"
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="p-12 space-y-6 transition-all group bs">
          <span className="text-sm text-accent uppercase block">
            // OBJECTIVE 01
          </span>
          <h3 className="text-3xl font-black uppercase tracking-tighter italic text-white leading-none">
            Biosphere Stability
          </h3>
          <p className="opacity-75">
            Establishing 100% closed-loop ecological systems, providing
            self-sustaining oxygen and nutrient cycles for all inhabitants.
          </p>
        </div>

        <div className="p-12 space-y-6 transition-all group bs">
          <span className="text-sm text-accent uppercase block">
            // OBJECTIVE 02
          </span>
          <h3 className="text-3xl font-black uppercase tracking-tighter italic text-white leading-none">
            Radiation Shielding
          </h3>
          <p className="opacity-75">
            Implementing multi-layer electromagnetic and physical shielding to
            protect crew from solar flares and cosmic ray exposure.
          </p>
        </div>

        <div className="p-12 space-y-6 transition-all group bs">
          <span className="text-sm text-accent uppercase block">
            // OBJECTIVE 03
          </span>
          <h3 className="text-3xl font-black uppercase tracking-tighter italic text-white leading-none">
            Modular Growth
          </h3>
          <p className="opacity-75">
            Achieving exponential expansion capacity through standardized
            docking protocols and autonomous assembly modules.
          </p>
        </div>
      </div>
    </Container>
  );
}
