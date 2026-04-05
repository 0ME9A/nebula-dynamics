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
            content: "The Architects of the Next Frontier",
          }}
          desc={{
            content: (
              <div>
                <p>
                  At Nebula Dynamics, our strength lies in our crew — elite
                  engineers, visionary commanders, and dedicated mission
                  specialists. We are united by a single goal: making human
                  expansion a permanent and secure reality.
                </p>

                <div className="flex items-center flex-wrap gap-4 mt-8">
                  {" "}
                  <ButtonLink to={"#crew-manifest"}>View Manifest</ButtonLink>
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
        alt={"Nebula Command Center and Fleet Operations"}
        className="h-[400px] w-full object-cover border-t-8 border-accent shadow-2xl shadow-cyan-500/10"
      />
      <MovingKeywords className="bg-accent/10! text-accent!" />
    </div>
  );
}
