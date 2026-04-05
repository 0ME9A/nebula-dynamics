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
            content: "Precision in Deep Space Logistics",
          }}
          desc={{
            content: (
              <>
                <p className="opacity-75">
                  At Nebula Dynamics, we believe that secure and efficient
                  transport is the backbone of interstellar civilization. Our
                  Deep Space Logistics division is dedicated to maintaining
                  orbital supply chains, ensuring resource delivery, and
                  strengthening the reach of human expansion — even in the most
                  challenging cosmic sectors.
                </p>
                <p className="opacity-75">
                  Through advanced navigational telemetry, autonomous hauling,
                  and tactical planning, we ensure mission-critical payloads
                  reach their target destinations on time and intact.
                </p>
                <div className="flex items-center flex-wrap gap-4 mt-8">
                  {" "}
                  <ButtonLink to={"/mission-funding"}>
                    Support Logistics Expansion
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
          "The stars are closer when the supply lines are secure."
        </blockquote>
      </Container>
      <div className="relative h-[500px] w-full overflow-hidden border-t border-white/5 shadow-2xl shadow-cyan-500/10">
        <div className="absolute inset-0 bg-accent/10 mix-blend-overlay z-10"></div>
        <LazyImage
          src={"/images/updates/logistics-hero.webp"}
          alt={"Nebula Deep Space Logistics Freighter"}
          className="size-full object-cover opacity-50 contrast-125"
        />
      </div>
      <MovingKeywords className="bg-accent/10! text-accent!" />
    </div>
  );
}
