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
            content: "Nebula Funding: Launch The Future",
          }}
          desc={{
            content: (
              <div>
                <p className="opacity-75">
                  Your capital powers Nebula Dynamics to build the
                  infrastructure of the stars. From orbital clean-up to lunar
                  mining, every contribution accelerates humanity's transition
                  to a multi-planetary species.
                </p>
                <div className="flex items-center flex-wrap gap-4 mt-8">
                  {" "}
                  <ButtonLink to={"./#funding-protocols"}>
                    Initiate Funding
                  </ButtonLink>
                </div>
              </div>
            ),
          }}
          as={"h1"}
          align="l"
          className="mx-0!"
        />
        <blockquote className="max-w-[350px] lg:max-w-[250px] lg:self-center lg:justify-self-end font-semibold font-title italic text-accent">
          "When we invest in the unknown, we ensure our survival."
        </blockquote>
      </Container>

      <LazyImage
        src={"/images/nebula/hero.png"}
        alt={"Nebula Launch Pad and Funding Visualization"}
        className="h-[500px] w-full object-cover border-t-8 border-accent shadow-2xl shadow-cyan-500/10"
      />
      <MovingKeywords className="bg-accent/10! text-accent!" />
    </div>
  );
}
