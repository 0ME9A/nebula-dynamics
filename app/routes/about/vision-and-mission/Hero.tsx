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
            content: "Who We Are",
          }}
          desc={{
            content: (
              <>
                <p>
                  Hands Of Faith Foundation is a non-profit organization
                  dedicated to protecting human and civil rights, promoting
                  equality, and empowering communities through education,
                  advocacy, and active participation. We believe that every
                  person deserves to live with dignity, justice, and freedom —
                  regardless of their background, gender, or social status.
                </p>
                <div className="flex items-center flex-wrap gap-4">
                  <ButtonLink
                    to={"/programs"}
                    className="mt-4"
                    variant="outline"
                  >
                    Explore Our Work
                  </ButtonLink>
                </div>
              </>
            ),
          }}
          as={"h1"}
          align="l"
          className="relative mx-0!"
        />
        <blockquote className="max-w-[350px] lg:max-w-[250px] lg:self-center lg:justify-self-end font-semibold font-title italic">
          "A just society begins with awareness, compassion, and collective
          action."
        </blockquote>
      </Container>
      <LazyImage
        src={"/images/office.webp"}
        alt={""}
        className="h-[400px] w-full object-cover border-t-16 border-primary"
      />
      <MovingKeywords className="bg-primary/20!" />
    </div>
  );
}
