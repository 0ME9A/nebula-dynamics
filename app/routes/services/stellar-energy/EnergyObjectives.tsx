import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function EnergyObjectives() {
  return (
    <Container>
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div className="size-full aspect-square border-16 border-accent-dark h-fit lg:max-w-none shadow-2xl shadow-cyan-500/10">
          {" "}
          <LazyImage
            src={"/images/updates/stellar-objectives.webp"}
            alt="Nebula high-tech energy capacitor pulsing with power."
            className="size-full object-cover opacity-50 contrast-125   hover:opacity-100 transition-all duration-700"
          />
        </div>
        <div className="mt-8 sm:mt-16 lg:mt-0 space-y-8">
          <SectionHeader
            title={{
              content: "Stellar Energy Mission Objectives",
            }}
            align="l"
            className="mx-0!"
          />
          <div className="space-y-4">
            <div className="p-8 bs space-y-4">
              <h3 className="text-xl font-black uppercase tracking-tighter italic text-accent">
                Dyson-Lite Infrastructure
              </h3>
              <p className="opacity-75">
                Establishing the first generation of semi-autonomous orbital
                collectors to harvest solar flux at maximum efficiency.
              </p>
            </div>
            <div className="p-8 bs space-y-4">
              <h3 className="text-xl font-black uppercase tracking-tighter italic text-accent">
                Interstellar Transmission
              </h3>
              <p className="opacity-75">
                Perfecting high-bandwidth microwave and laser power relays to
                deliver energy across the expanding human frontier.
              </p>
            </div>
            <p className="italic font-semibold font-title text-lg max-w-xl text-white/40">
              "To light the void is to empower the expansion of consciousness."
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
}
