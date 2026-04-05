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
            content: "Orbital Habitats",
          }}
          desc={{
            content: (
              <div>
                <p className="opacity-75">
                  Nebula Dynamics engineers modular orbital habitats, delivering
                  pressurized living quarters, radiation-shielded research
                  zones, and closed-loop life support systems tailored for
                  long-term habitation in low-earth and deep-space orbits.
                </p>
                <div className="flex items-center flex-wrap gap-4 mt-8">
                  {" "}
                  <ButtonLink to="/contact">Consult Habitats</ButtonLink>
                  <ButtonLink to="#protocol" variant="outline">
                    Review Protocol
                  </ButtonLink>
                </div>
              </div>
            ),
          }}
          as={"h1"}
          align="l"
          className="relative mx-0!"
        />
        <blockquote className="max-w-[350px] lg:max-w-[250px] lg:self-center lg:justify-self-end font-semibold font-title italic text-accent">
          "Precision in engineering is the first step toward universal
          security."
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
