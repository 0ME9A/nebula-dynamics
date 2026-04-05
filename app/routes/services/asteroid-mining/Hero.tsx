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
            content: "Asteroid Mining & Resource Extraction",
          }}
          desc={{
            content: (
              <>
                <p>
                  At Nebula Dynamics, we believe that the resources of the
                  beyond are the key to a sustainable home. Our Asteroid Mining
                  division is dedicated to identifying, capturing, and
                  extracting critical elements from Near-Earth Objects to fuel
                  human innovation.
                </p>
                <p>
                  Through robotic extraction, orbital refining, and autonomous
                  resource transport, we are securing the raw materials needed
                  for a thriving interstellar economy and a cleaner Earth.
                </p>
                <div className="flex items-center flex-wrap gap-4 mt-8">
                  {" "}
                  <ButtonLink to={"/mission-funding"}>
                    Contact Mining Fleet
                  </ButtonLink>
                  <ButtonLink to={"#protocol"} variant="outline">
                    Extraction Protocol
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
          "The treasures of the cosmos are for those bold enough to reach."
        </blockquote>
      </Container>
      <div className="relative h-[500px] w-full overflow-hidden border-t border-white/5 shadow-2xl shadow-cyan-500/10">
        <div className="absolute inset-0 bg-accent/10 mix-blend-overlay z-10"></div>
        <LazyImage
          src={"/images/updates/mining-hero.webp"}
          alt={"Nebula Asteroid Mining Operation"}
          className="size-full object-cover opacity-50 contrast-125"
        />
      </div>
      <MovingKeywords className="bg-accent/10! text-accent!" />
    </div>
  );
}
