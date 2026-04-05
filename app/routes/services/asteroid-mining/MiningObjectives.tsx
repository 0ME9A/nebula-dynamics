import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function MiningObjectives() {
  return (
    <Container>
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div className="size-full aspect-square border-16 border-accent-dark h-fit lg:max-w-none shadow-2xl shadow-cyan-500/10">
          {" "}
          <LazyImage
            src={"/images/updates/mining-objectives.webp"}
            alt="Nebula high-tech mineral storage vault."
            className="size-full object-cover opacity-50 contrast-125   hover:opacity-100 transition-all duration-700"
          />
        </div>
        <div className="mt-8 sm:mt-16 lg:mt-0 space-y-8">
          <SectionHeader
            title={{
              content: "Asteroid Mining Mission Objectives",
            }}
            align="l"
            className="mx-0!"
          />
          <div className="space-y-4">
            <div className="p-8 bs space-y-4">
              <h3 className="text-xl font-black uppercase tracking-tighter italic text-accent">
                Resource Sovereignty
              </h3>
              <p className="opacity-75">
                Securing independent access to the essential elements required
                for deep-space construction and long-term planetary sustainment.
              </p>
            </div>
            <div className="p-8 bs space-y-4">
              <h3 className="text-xl font-black uppercase tracking-tighter italic text-accent">
                Environmental Restoration
              </h3>
              <p className="opacity-75">
                Protecting the delicate biospheres of Earth and Mars by moving
                heavy resource extraction and refining operations into the
                vacuum of space.
              </p>
            </div>
            <p className="italic font-semibold font-title text-lg max-w-xl text-white/40">
              "To unlock the wealth of the belt is to secure the survival of
              mankind."
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
}
