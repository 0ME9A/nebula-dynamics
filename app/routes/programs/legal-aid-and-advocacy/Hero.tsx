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
            content: "Justice for All, Not for a Few",
          }}
          desc={{
            content: (
              <>
                <p>
                  At Hands Of Faith Foundation, we believe that access to
                  justice is a fundamental right, not a privilege. Our Legal Aid
                  & Advocacy Program ensures that individuals — especially those
                  from marginalized and underrepresented communities — get the
                  legal support, awareness, and voice they deserve.
                </p>
                <p>
                  Through partnerships with lawyers, legal aid cells, and
                  community leaders, we bring justice closer to people who need
                  it the most.
                </p>
                <ButtonLink to={"/contact"} className="mt-4" variant="outline">
                  Get Legal Support
                </ButtonLink>
              </>
            ),
          }}
          as={"h1"}
          align="l"
          className="relative mx-0!"
        />
        <blockquote className="max-w-[350px] lg:max-w-[250px] lg:self-center lg:justify-self-end font-semibold font-title italic">
          "Law becomes meaningful only when it protects the powerless."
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
