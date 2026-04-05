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
            content: "Stellar Energy & Orbital Power Grids",
          }}
          desc={{
            content: (
              <>
                <p className="opacity-75">
                  At Nebula Dynamics, we believe that clean, limitless power is
                  the catalyst for all progress. Our Stellar Energy division
                  focuses on capturing solar and fusion-grade energy directly
                  from our parent star — providing the sustainable backbone for
                  orbital stations and Earth-bound grids alike.
                </p>
                <p className="opacity-75">
                  We operate where the light is purest, deploying vast
                  Dyson-lite arrays and high-efficiency microwave relays to
                  ensure no corner of our civilization remains in the dark.
                </p>
                <div className="flex items-center flex-wrap gap-4 mt-8">
                  {" "}
                  <ButtonLink to={"/collaboration/ventures"}>
                    Contact Energy Hub
                  </ButtonLink>
                  <ButtonLink to={"#protocol"} variant="outline">
                    Grid Operations
                  </ButtonLink>
                </div>
              </>
            ),
          }}
          as={"h1"}
          align="l"
          className="relative mx-0!"
        />
        <blockquote className="max-w-[350px] lg:max-w-[250px] lg:self-center lg:justify-self-end font-semibold font-title italic text-accent">
          "The sun never sets on a civilization powered by the stars."
        </blockquote>
      </Container>
      <div className="relative h-[500px] w-full overflow-hidden border-t border-white/5 shadow-2xl shadow-cyan-500/10">
        <div className="absolute inset-0 bg-accent/10 mix-blend-overlay z-10"></div>
        <LazyImage
          src={"/images/updates/stellar-hero.webp"}
          alt={"Nebula Stellar Energy Array"}
          className="size-full object-cover opacity-50 contrast-125"
        />
      </div>
      <MovingKeywords className="bg-accent/10! text-accent!" />
    </div>
  );
}
