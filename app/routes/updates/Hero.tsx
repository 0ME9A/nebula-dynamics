import ButtonLink from "~/src/components/Extended/ButtonLink";
import MovingKeywords from "~/src/components/MovingKeywords";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function Hero() {
  return (
    <div>
      <Container className="relative grid lg:grid-cols-2 items-center space-y-4!">
        <SectionHeader
          title={{
            content: "Mission Intelligence. Tactical Logs.",
          }}
          desc={{
            content: (
              <>
                <p className="opacity-75">
                  Welcome to the Nebula Dynamics Command Center — your primary
                  uplink for mission logs, orbital deployments, and technical
                  advancements. Every data point and update reflects our
                  unwavering commitment to{" "}
                  <strong className="text-accent">
                    orbital safety, planetary security, and human expansion
                  </strong>{" "}
                  among the stars.
                </p>
                <p className="opacity-75">
                  Stay synchronized with our latest launch schedules, research
                  breakthroughs, and galactic infrastructure reports.
                </p>
                <div className="flex items-center flex-wrap gap-4 mt-8">
                  <ButtonLink to={"#recent-articles"}>
                    Access Mission Logs
                  </ButtonLink>
                  <ButtonLink to={"#upcoming-events"} variant="outline">
                    Launch Schedule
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
          "Every byte of intelligence is a calibrated step toward securing
          humanity's future in the orbital frontier."
        </blockquote>
      </Container>
      <LazyImage
        src={"/images/nebula/about.png"}
        alt={"Nebula Dynamics Command Center"}
        className="h-[500px] w-full object-cover border-t-8 border-accent shadow-2xl shadow-cyan-500/10"
      />
      <MovingKeywords className="bg-accent/10! text-accent!" />
    </div>
  );
}
