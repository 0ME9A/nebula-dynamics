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
            content: "Enlist in the Cadet Corps",
          }}
          desc={{
            content: (
              <div>
                <p className="opacity-75">
                  At Nebula Dynamics, we believe that every brilliant mind makes
                  a difference. Our crew members are the heart of our mission —
                  they bring innovation, precision, and vision to every orbital
                  sector we manage.
                </p>
                <div className="flex items-center flex-wrap gap-4 mt-8">
                  <ButtonLink to={"#join-crew"}>Initiate Enlistment</ButtonLink>
                </div>
              </div>
            ),
          }}
          as={"h1"}
          align="l"
          className="relative mx-0!"
        />
        <blockquote className="max-w-[350px] lg:max-w-[250px] lg:self-center lg:justify-self-end font-semibold font-title italic text-accent">
          "Space is not a void to be feared, but a canvas to be built upon."
        </blockquote>
      </Container>
      <LazyImage
        src={"/images/nebula/about.png"}
        alt={"Nebula Mission Control and Crew Operations"}
        className="h-[500px] w-full object-cover border-t-8 border-accent shadow-2xl shadow-cyan-500/10"
      />
      <MovingKeywords className="bg-accent/10! text-accent!" />
    </div>
  );
}
