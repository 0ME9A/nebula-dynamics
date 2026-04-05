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
            content: "Who We Are",
          }}
          desc={{
            content: (
              <>
                <p className="opacity-75">
                  Nebula Dynamics is a global leader in space technology,
                  specializing in satellite innovation, planetary defense, and
                  sustainable space habitats. Founded with the vision to
                  establish a sustainable multi-planetary presence, the Agency
                  works to build a secure, inclusive, and technologically
                  advanced cosmic society where every individual lives with
                  opportunity and the freedom to explore.
                </p>
                <div className="flex items-center flex-wrap gap-4 mt-8">
                  {" "}
                  <ButtonLink to={"/services"}>Explore Missions</ButtonLink>
                </div>
              </>
            ),
          }}
          as={"h1"}
          align="l"
          className="relative mx-0!"
        />
        <blockquote className="max-w-[350px] lg:max-w-[250px] lg:self-center lg:justify-self-end font-semibold font-title italic text-accent">
          "A just society begins with curiosity, innovation, and collective
          expansion."
        </blockquote>
      </Container>
      <LazyImage
        src={"/images/nebula/about.png"}
        alt={"Nebula Missions Hub"}
        className="h-[400px] w-full object-cover border-t-8 border-accent shadow-2xl shadow-cyan-500/10"
      />
      <MovingKeywords className="bg-accent/10! text-accent!" />
    </div>
  );
}
