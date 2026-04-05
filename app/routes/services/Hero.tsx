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
            content: "Mission Deck: Designing The Stars",
          }}
          desc={{
            content: (
              <div>
                <p className="opacity-75">
                  At Nebula Dynamics, our missions are engineered to create
                  monumental technological shifts. Through orbital security,
                  quantum communication, and planetary defense, we are
                  architecting the infrastructure for the next century of
                  progress.
                </p>
                <div className="flex items-center flex-wrap gap-4 mt-8">
                  {" "}
                  <ButtonLink to={"#missions"}>Explore Missions</ButtonLink>
                </div>
              </div>
            ),
          }}
          as={"h1"}
          align="l"
          className="mx-0!"
        />
        <blockquote className="max-w-[350px] lg:max-w-[250px] lg:self-center lg:justify-self-end font-semibold font-title italic text-accent">
          "We don’t just dream about the future — we orbit it."
        </blockquote>
      </Container>
      <LazyImage
        src={"/images/nebula/missions.png"}
        alt={"Nebula Missions Command Center"}
        className="h-[500px] w-full object-cover border-t-8 border-accent shadow-2xl shadow-cyan-500/10"
      />
      <MovingKeywords className="bg-accent/10! text-accent!" />
    </div>
  );
}
