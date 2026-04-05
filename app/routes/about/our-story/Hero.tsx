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
            content: "Engineering the Future of Space Civilization",
          }}
          desc={{
            content: (
              <>
                <p>
                  Every leap for mankind begins with a vision — a vision that
                  innovation, exploration, and sustainable presence can
                  transform our future. Nebula Dynamics was born from that very
                  vision — to stand at the frontier of human expansion and
                  secure the pathways between the stars.
                </p>
                <div className="flex items-center flex-wrap gap-4 mt-8">
                  {" "}
                  <ButtonLink to={"/collaboration/ventures"} variant="outline">
                    Join the Mission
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
          "We believe that curiosity is the first step toward universal
          transformation."
        </blockquote>
      </Container>
      <LazyImage
        src={"/images/nebula/about.png"}
        alt={"Nebula Command Hub"}
        className="h-[400px] w-full object-cover border-t-8 border-accent shadow-2xl shadow-cyan-500/10"
      />
      <MovingKeywords className="bg-accent/10! text-accent!" />
    </div>
  );
}
