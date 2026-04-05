import ButtonLink from "~/src/components/Extended/ButtonLink";
import MovingKeywords from "~/src/components/MovingKeywords";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function Hero() {
  return (
    <div>
      <Container className="relative grid lg:grid-cols-2 gap-8 items-center">
        <SectionHeader
          title={{
            content: "Galactic Compliance & Regulatory Ethics",
          }}
          desc={{
            content: (
              <>
                <p>
                  At Nebula Dynamics, we believe that expansion must be guided
                  by responsibility. Our Galactic Compliance division ensures
                  that all orbital and interstellar operations adhere to the
                  highest standards of safety, ethics, and celestial law.
                </p>
                <p>
                  Through policy advocacy, strategic legal frameworks, and
                  sustainability audits, we protect the high frontier for all of
                  humanity — ensuring that progress never comes at the cost of
                  our shared future.
                </p>
                <div className="flex items-center flex-wrap gap-4 mt-8">
                  {" "}
                  <ButtonLink to={"/contact"}>Consult Ethics Board</ButtonLink>
                  <ButtonLink to={"#priorities"} variant="outline">
                    Regulatory Framework
                  </ButtonLink>
                </div>
              </>
            ),
          }}
          as={"h1"}
          align="l"
          className="relative mx-0!"
        />
        <blockquote className="max-w-[350px] lg:max-w-[250px] lg:self-center lg:justify-self-end font-semibold font-title italic text-accent">
          "Order in the stars begins with integrity at the core."
        </blockquote>
      </Container>
      <div className="relative h-[500px] w-full overflow-hidden border-t border-white/5 shadow-2xl shadow-cyan-500/10">
        <div className="absolute inset-0 bg-accent/10 mix-blend-overlay z-10"></div>
        <LazyImage
          src={"/images/updates/compliance-hero.webp"}
          alt={"Nebula Galactic Compliance Terminal"}
          className="size-full object-cover opacity-50 contrast-125"
        />
      </div>
      <MovingKeywords className="bg-accent/10! text-accent!" />
    </div>
  );
}
