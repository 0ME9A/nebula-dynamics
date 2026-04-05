import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function LogisticsObjectives() {
  return (
    <Container>
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div className="size-full aspect-square border-16 border-accent-dark h-fit lg:max-w-none shadow-2xl shadow-cyan-500/10">
          {" "}
          <LazyImage
            src={"/images/updates/logistics-objectives.webp"}
            alt="Nebula Mission Control coordinating deep space supply routes."
            className="size-full object-cover opacity-50 contrast-125 hover:opacity-100 transition-all duration-700"
          />
        </div>
        <div className="mt-8 sm:mt-16 lg:mt-0 space-y-8">
          <SectionHeader
            title={{
              content: "Objectives of the Logistics Mission",
            }}
            align="l"
            className="mx-0!"
          />
          <div className="space-y-4">
            <div className="p-8 bs space-y-4">
              <h3 className="text-xl text-accent">Interstellar Reach</h3>
              <p className="opacity-75">
                Establishing reliable transport corridors between Earth, Lunar,
                and Martian outposts, ensuring no station is left beyond reach.
              </p>
            </div>
            <div className="p-8 bs space-y-4">
              <h3 className="text-xl text-accent">Supply Chain Integrity</h3>
              <p className="opacity-75">
                Maintaining absolute transparency and security for every
                kilogram of cargo, from point of origin to its deep space
                destination.
              </p>
            </div>
            <p className="italic max-w-xl text-accent-dark">
              "To ensure the flow of resources sustains the flame of expansion."
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
}
