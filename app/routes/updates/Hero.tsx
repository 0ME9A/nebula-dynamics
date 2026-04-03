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
            content: "Voices of Change. Stories of Hope.",
          }}
          desc={{
            content: (
              <>
                <p>
                  Welcome to the Updates section of Hands Of Faith Foundation —
                  where we share our journey of empowerment, awareness, and
                  action. Every program, every event, and every story reflects
                  our commitment to{" "}
                  <strong>human rights, equality, and justice</strong> for all.
                </p>
                <p>
                  Stay informed about our latest initiatives, campaigns, and
                  community impact.
                </p>
                <div className="flex items-center flex-wrap gap-4">
                  <ButtonLink
                    to={"#recent-articles"}
                    className="mt-4"
                    variant="outline"
                  >
                    Read Latest Updates
                  </ButtonLink>
                  <ButtonLink
                    to={"#upcoming-events"}
                    className="mt-4"
                    variant="outline"
                  >
                    Upcoming Events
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
          "Every update reflects a step toward justice, awareness, and
          empowerment."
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
