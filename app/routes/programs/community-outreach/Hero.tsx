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
            content: "Reaching the Unheard, Uplifting the Unseen",
          }}
          desc={{
            content: (
              <>
                <p>
                  At Hands Of Faith Foundation, we believe that lasting change
                  begins at the grassroots. Our Community Outreach Program
                  focuses on connecting directly with people in rural and
                  underprivileged areas — to educate them about their rights,
                  provide support, and build strong, self-reliant communities.
                </p>
                <p>
                  We reach where awareness is low, opportunities are limited,
                  and the need for empowerment is greatest.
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
