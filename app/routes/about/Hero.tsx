import ButtonLink from "~/src/components/Extended/ButtonLink";
import MovingKeywords from "~/src/components/MovingKeywords";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function Hero() {
  return (
    <div>
      <Container className="relative grid lg:grid-cols-2 gap-4 items-center space-y-4!">
        <SectionHeader
          title={{
            content: "Engineering the Future of Space Civilization",
          }}
          desc={{
            content: (
              <div className="text-light/70">
                <p>
                  Nebula Dynamics is a global leader in space technology,
                  specializing in satellite innovation, planetary defense, and
                  sustainable space habitats. Founded with the vision to
                  establish a sustainable multi-planetary presence, the Agency
                  works to build a secure, inclusive, and technologically
                  advanced cosmic society where every individual lives with
                  opportunity and the freedom to explore.
                </p>
                <div className="flex items-center flex-wrap gap-4">
                  <ButtonLink
                    to={"./our-story"}
                    className="mt-4"
                  >
                    Orbital Origin
                  </ButtonLink>
                  <ButtonLink
                    to={"./vision-and-mission"}
                    className="mt-4"
                    variant="outline"
                  >
                    Galactic Vision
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
          "We believe that curiosity is the first step toward universal
          transformation."
        </blockquote>
      </Container>
      <LazyImage
        src={"/images/nebula/about.png"}
        alt={"Nebula Mission Control"}
        className="h-[500px] w-full object-cover border-t-8 border-accent shadow-2xl shadow-cyan-500/10"
      />
      <MovingKeywords className="bg-accent/10! text-accent!" />
    </div>
  );
}
