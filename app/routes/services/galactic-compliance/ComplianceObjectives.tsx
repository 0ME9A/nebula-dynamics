import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function ComplianceObjectives() {
  return (
    <Container>
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div className="size-full aspect-square border-16 border-accent-dark h-fit lg:max-w-none shadow-2xl shadow-cyan-500/10">
          {" "}
          <LazyImage
            src={"/images/updates/compliance-objectives.webp"}
            alt="Nebula holographic scales of justice."
            className="size-full object-cover opacity-50 contrast-125   hover:opacity-100 transition-all duration-700"
          />
        </div>
        <div className="mt-8 sm:mt-16 lg:mt-0 space-y-8">
          <SectionHeader
            title={{
              content: "Compliance Mission Objectives",
            }}
            align="l"
            className="mx-0!"
          />
          <div className="space-y-4">
            <div className="p-8 bs space-y-4">
              <h3 className="text-xl font-black uppercase tracking-tighter italic text-accent">
                Celestial Law Harmonization
              </h3>
              <p className="opacity-75">
                Ensuring all interstellar mission charters align with the
                Foundational Accords of the Sol System for shared prosperity.
              </p>
            </div>
            <div className="p-8 bs space-y-4">
              <h3 className="text-xl font-black uppercase tracking-tighter italic text-accent">
                Interstellar Trade Ethics
              </h3>
              <p className="opacity-75">
                Protecting the integrity of deep-space trade routes through
                unbiased regulatory audits and ethical resource management.
              </p>
            </div>
            <p className="italic font-semibold font-title text-lg max-w-xl text-white/40">
              "To expand is a right; to comply is a duty to all who follow."
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
}
