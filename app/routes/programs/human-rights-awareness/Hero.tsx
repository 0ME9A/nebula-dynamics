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
            content: "Awareness is the First Step Toward Justice",
          }}
          desc={{
            content: (
              <>
                <p>
                  At Hands Of Faith Foundation, we believe that true empowerment
                  begins with awareness. Our Human Rights Awareness Program is
                  dedicated to helping individuals understand their basic
                  rights, recognize injustice, and stand up for equality and
                  dignity.
                </p>
                <p>
                  We work to ensure that every citizen, regardless of their
                  background, knows their rights and feels confident to defend
                  them — because awareness is not just power, it is protection.
                </p>
                <ButtonLink
                  to={"/get-involved/volunteer#join-us"}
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
