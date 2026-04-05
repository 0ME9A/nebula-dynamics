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
            content: "Learn. Lead. Advance.",
          }}
          desc={{
            content: (
              <div>
                <p className="opacity-75">
                  At Nebula Dynamics, the Cadet Program is more than just a
                  learning opportunity — it is a chance to{" "}
                  <strong className="text-accent uppercase italic font-black">
                    create real technological impact
                  </strong>
                  .
                </p>
                <p className="opacity-75">
                  We invite students, graduates, and young professionals who are
                  passionate about{" "}
                  <strong className="text-accent italic font-black">
                    aerospace engineering, quantum physics, and planetary
                    defense
                  </strong>{" "}
                  to work alongside our mission crew and contribute to human
                  expansion.
                </p>
                <div className="mt-8">
                  <ButtonLink to={"#cadet-form"}>
                    Apply for Cadet Program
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
          “Your time, your skills, and your vision can transform the future of
          our species.”
        </blockquote>
      </Container>
      <div className="relative h-[500px] w-full overflow-hidden border-t border-white/5 shadow-2xl shadow-cyan-500/10">
        <div className="absolute inset-0 bg-accent/10 mix-blend-overlay z-10"></div>
        <LazyImage
          src={"/images/nebula/about.png"}
          alt={"Nebula Cadet Orientation and Simulation Center"}
          className="size-full object-cover opacity-50 contrast-125"
        />
      </div>
      <MovingKeywords className="bg-accent/10! text-accent!" />
    </div>
  );
}
