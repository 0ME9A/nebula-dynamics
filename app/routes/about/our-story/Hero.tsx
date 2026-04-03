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
            content: "Empowering Humanity, Defending Rights",
          }}
          desc={{
            content: (
              <>
                <p>
                  Every movement begins with a belief — a belief that
                  compassion, justice, and equality can change the world. Hands
                  Of Faith Foundation was born from that very belief — to stand
                  beside those whose voices are unheard, and to defend the
                  rights that make us human.
                </p>
                <ButtonLink
                  to={"/get-involved/volunteer"}
                  className="mt-4"
                  variant="outline"
                >
                  Become a Volunteer
                </ButtonLink>
              </>
            ),
          }}
          as={"h1"}
          align="l"
          className="relative mx-0!"
        />
        <blockquote className="max-w-[350px] lg:max-w-[250px] lg:self-center lg:justify-self-end font-semibold font-title italic">
          "We believe that faith in humanity is the first step toward social
          transformation."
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
