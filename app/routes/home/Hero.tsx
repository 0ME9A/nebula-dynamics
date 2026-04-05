import ButtonLink from "~/src/components/Extended/ButtonLink";
import ImpactStats from "~/src/components/ImpactStats";
import Container from "~/src/components/Container";

export default function Hero() {
  return (
    <div className="relative overflow-hidden pt-20 lg:pt-0 bg-[#050B15]">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 size-[500px] bg-accent/5 blur-[120px]"></div>
      <div className="absolute bottom-1/4 -right-20 size-[500px] bg-cyan-500/5 blur-[120px]"></div>

      <Container>
        <div className="grid lg:grid-cols-2 lg:gap-16 items-center relative z-10 lg:py-32">
          <div className="space-y-10 py-12 lg:py-24 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full bg-accent opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 bg-accent"></span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-light/70">
                Mission Status: Interstellar
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black font-title text-white uppercase italic">
              Engineering the <br />
              <span className="text-accent underline decoration-cyan-500/30 underline-offset-8">
                Future
              </span>{" "}
              of <br />
              Human Expansion.
            </h1>

            <div className="space-y-6 max-w-xl">
              <p className="opacity-75">
                Nebula Dynamics is a global leader in space technology,
                specializing in satellite innovation, planetary defense, and
                sustainable space habitats.
              </p>
              <p className="border-l-4 border-accent pl-6 italic text-sm">
                Destined to thrive across the stars — we build the
                infrastructure for human prosperity.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-4">
              <ButtonLink to={"/services"} variant="fill" color="accent">
                Explore Missions
              </ButtonLink>
              <ButtonLink to={"/contact"} variant="outline" color="accent">
                Contact Command
              </ButtonLink>
            </div>
          </div>

          <div className="relative order-1 lg:order-2">
            <div className="absolute inset-0 bg-accent/10 blur-[100px] scale-75 animate-pulse"></div>
            <div className="relative z-10 size-full aspect-square max-w-[650px] mx-auto lg:max-w-none group p-4 bg-accent">
              <img
                src={"/images/nebula/hero.png"}
                alt={"Nebula Dynamics Core Command"}
                className="size-full object-contain filter drop-shadow-[0_0_50px_rgba(6,182,212,0.2)] group-hover:drop-shadow-[0_0_80px_rgba(6,182,212,0.4)] transition-all duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </div>

        <div>
          <ImpactStats className="bg-white/5 backdrop-blur-2xl border border-white/10 p-10 shadow-2xl" />
        </div>
      </Container>
    </div>
  );
}
