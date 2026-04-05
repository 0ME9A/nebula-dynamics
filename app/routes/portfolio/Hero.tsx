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
            content: "Deep Space Impact, Terrestrial Security",
          }}
          desc={{
            content: (
              <div>
                <p className="opacity-75">
                  At Nebula Dynamics, we measure our success in the orbits we
                  clear, the quantum breakthroughs we achieve, and the planetary
                  defense protocols we establish. We ensure that the frontier of
                  space remains a secure domain for all mankind.
                </p>
                <div className="flex items-center flex-wrap gap-4 mt-8">
                  <ButtonLink to={"/collaboration/internship"}>
                    Enlist as Cadet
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
      <LazyImage
        src={"/images/nebula/hero.png"}
        alt={"Nebula Orbital Operations"}
        className="h-[500px] w-full object-cover border-t-8 border-accent shadow-2xl shadow-cyan-500/10"
      />
      <MovingKeywords className="bg-accent/10! text-accent!" />
    </div>
  );
}
