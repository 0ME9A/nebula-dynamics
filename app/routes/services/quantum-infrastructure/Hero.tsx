import ButtonLink from "~/src/components/Extended/ButtonLink";
import MovingKeywords from "~/src/components/MovingKeywords";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function Hero() {
  return (
    <div>
      <Container className="relative grid lg:grid-cols-2 gap-8 items-center">
        <SectionHeader
          title={{
            content: "The Foundation of Quantum Infrastructure",
          }}
          desc={{
            content: (
              <>
                <p>
                  At Nebula Dynamics, we believe that robust digital
                  architecture is the key to a stable cosmic society. Our
                  Quantum Infrastructure division is dedicated to designing,
                  deploying, and maintaining the secure communication links and
                  processing hubs that power the modern frontier.
                </p>
                <p>
                  Through quantum encryption, sub-space data relay, and
                  high-availability cloud constellations, we provide the
                  backbone for secure interstellar data exchange and
                  mission-critical command cycles.
                </p>
                <ButtonLink to={"/contact"} className="mt-4" variant="outline">
                  Consult Infrastructure
                </ButtonLink>
              </>
            ),
          }}
          as={"h1"}
          align="l"
          className="relative mx-0!"
        />
        <blockquote className="max-w-[350px] lg:max-w-[250px] lg:self-center lg:justify-self-end font-semibold font-title italic text-accent">
          "Connectivity is the first step toward cosmic expansion."
        </blockquote>
      </Container>
      <div className="relative h-[500px] w-full overflow-hidden border-t border-white/5 shadow-2xl shadow-cyan-500/10">
        <div className="absolute inset-0 bg-accent/10 mix-blend-overlay z-10"></div>
        <LazyImage
          src={"/images/nebula/hero.png"}
          alt={"Nebula Orbital Operations"}
          className="size-full object-cover opacity-50 contrast-125"
        />
      </div>
      <MovingKeywords className="bg-accent/10! text-accent!" />
    </div>
  );
}
