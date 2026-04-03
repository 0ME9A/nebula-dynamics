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
            content: "Empowering Citizens Through Knowledge of Their Rights",
          }}
          desc={{
            content: (
              <>
                <p>
                  Legal awareness is one of the core missions of Hands Of Faith
                  Foundation. We believe that when people understand their
                  rights, they are empowered to protect themselves, speak up
                  against injustice, and contribute to a fairer society.
                </p>
                <p>
                  Our Legal Awareness Program aims to educate individuals —
                  especially from marginalized and rural communities — about
                  their constitutional rights, fundamental duties, and access to
                  justice.
                </p>
                <ButtonLink to={"/contact"} className="mt-4" variant="outline">
                  Get Legal Guidance
                </ButtonLink>
              </>
            ),
          }}
          as={"h1"}
          align="l"
          className="relative mx-0!"
        />
        <blockquote className="max-w-[350px] lg:max-w-[250px] lg:self-center lg:justify-self-end font-semibold font-title italic">
          "Awareness is the first step toward justice."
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
