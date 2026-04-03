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
            content: "Together, We Can Forge a Multi-Planetary Future",
          }}
          desc={{
            content: (
              <div className="text-light/70">
                <p>
                  At Nebula Dynamics, we believe that strategic alliances are
                  the pillars of orbital progress. When aerospace leaders,
                  research institutions, and global agencies come together for
                  a shared vision, human expansion becomes unstoppable.
                </p>
                <p>
                  We invite{" "}
                  <strong className="text-accent">
                    aerospace corporations, research labs, governmental agencies,
                    and commercial pioneers
                  </strong>{" "}
                  to collaborate with us in securing the high frontier and 
                  advancing deep space technology for the benefit of all.
                </p>
                <div className="flex items-center flex-wrap gap-4">
                  <ButtonLink
                    to={"/contact"}
                    className="mt-4"
                  >
                    Start an Alliance
                  </ButtonLink>
                </div>
              </div>
            ),
          }}
          as={"h1"}
          align="l"
          className="relative mx-0!"
        />
        <blockquote className="max-w-[350px] lg:max-w-[250px] lg:self-center lg:justify-self-end font-semibold font-title italic text-accent">
          "Together, we can build stronger, more resilient orbital 
          infrastructures."
        </blockquote>
      </Container>
      <LazyImage
        src={"/images/nebula/about.png"}
        alt={"Nebula Strategic Alliance Command"}
        className="h-[500px] w-full object-cover border-t-8 border-accent shadow-2xl shadow-cyan-500/10"
      />
      <MovingKeywords className="bg-accent/10! text-accent!" />
    </div>
  );
}
