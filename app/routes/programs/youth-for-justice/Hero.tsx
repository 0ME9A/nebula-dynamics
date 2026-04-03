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
            content: "Inspiring the Next Generation of Change-Makers",
          }}
          desc={{
            content: (
              <>
                <p>
                  The youth are not just the future — they are the present force
                  of social change. Through our Youth for Justice Program, Hands
                  Of Faith Foundation empowers young individuals to become
                  leaders, advocates, and protectors of human rights.
                </p>
                <p>
                  We believe that when young people understand justice,
                  equality, and compassion — they can transform entire
                  communities and shape a fairer, stronger India.
                </p>
                <div className="flex items-center flex-wrap gap-4">
                  <ButtonLink
                    to={"/get-involved/volunteer#join-us"}
                    className="mt-4"
                    variant="outline"
                  >
                    Join the Movement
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
          "Youth are not just the future — they are the force for justice
          today."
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
