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
            content: "Empowering Women, Strengthening Society",
          }}
          desc={{
            content: (
              <>
                <p>
                  At Hands Of Faith Foundation, we believe that empowering women
                  means empowering entire communities. Our Women Empowerment
                  Program is dedicated to creating equal opportunities,
                  promoting safety, and strengthening the voices of women —
                  especially from underprivileged and rural backgrounds.
                </p>
                <p>
                  Through awareness, skill-building, and advocacy, we help women
                  become independent, confident, and informed citizens capable
                  of leading change in their communities.
                </p>
                <div className="flex items-center flex-wrap gap-4">
                  <ButtonLink
                    to={"/donate#donate-section"}
                    className="mt-4"
                    variant="outline"
                  >
                    Support Women Empowerment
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
          "Empowered women empower communities."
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
