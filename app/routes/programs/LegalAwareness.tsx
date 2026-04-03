import ListCard_v2 from "~/src/components/cards/ListCard_v2";
import ButtonLink from "~/src/components/Extended/ButtonLink";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function LegalAwareness() {
  return (
    <Container id="missions" className="scroll-mt-28 md:scroll-mt-40 py-24! lg:py-32!">
      <div className="grid lg:grid-cols-2 lg:gap-16 items-center">
        <div className="w-full aspect-square border-8 border-white/5 bg-white/5 backdrop-blur-3xl rounded-3xl overflow-hidden shadow-2xl shadow-cyan-500/10 max-w-[600px] lg:max-w-none">
          <LazyImage
            src={"/images/nebula/gallery-1.png"}
            alt="Advanced satellite tech and orbital cleanup visualization."
            className="size-full object-cover grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
          />
        </div>
        <div className="space-y-8">
          <SectionHeader
            label={{
              content: "Orbital Clean-up",
              className: "text-accent font-black tracking-[0.3em] uppercase text-xs"
            }}
            title={{
              content: "Securing the High Frontier through Debris Mitigation",
              className: "text-4xl md:text-6xl font-black uppercase tracking-tighter italic text-white"
            }}
            desc={{
              content: (
                <div className="text-light/70 text-lg">
                  <p>
                    Our Orbital Clean-up program utilizes autonomous Magnetar
                    drones to retrieve high-velocity debris from Low Earth
                    Orbit, ensuring safe passage for commercial and scientific
                    missions.
                  </p>
                </div>
              ),
            }}
            align="l"
            className="mx-0!"
          />
          <div className="space-y-4">
            <h3 className="font-black text-white/40 uppercase text-xs tracking-widest italic">Key Focus Areas:</h3>
            <ul className="space-y-2">
              <ListCard_v2
                data={{ text: "Autonomous Debris Capture" }}
                className="bg-white/5 border border-white/5 py-4! text-white/80"
              />
              <ListCard_v2
                data={{ text: "Real-time Telemetry Mapping" }}
                className="bg-white/5 border border-white/5 py-4! text-white/80"
              />
              <ListCard_v2
                data={{ text: "In-situ Resource Recycling" }}
                className="bg-white/5 border border-white/5 py-4! text-white/80"
              />
            </ul>
          </div>
          <ButtonLink to={"/programs/orbital-cleanup"} className="mt-8">Mission Intelligence</ButtonLink>
        </div>
      </div>
    </Container>
  );
}
