import ButtonLink from "~/src/components/Extended/ButtonLink";
import MovingKeywords from "~/src/components/MovingKeywords";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function Hero() {
  return (
    <div className="bg-[#050B15] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-accent/50 to-transparent"></div>
      <Container className="relative grid lg:grid-cols-2 gap-8 items-center py-32! lg:py-48! z-10">
        <SectionHeader
          title={{
             content: "Learn. Lead. Advance.",
             className: "text-5xl md:text-7xl font-black uppercase tracking-tighter italic text-white",
          }}
          desc={{
            content: (
              <div className="text-light/70 max-w-2xl mt-6">
                <p className="text-xl">
                  At Nebula Dynamics, the Cadet Program is more than just a 
                  learning opportunity — it is a chance to{" "}
                  <strong className="text-accent uppercase italic font-black">
                    create real technological impact
                  </strong>.
                </p>
                <p className="mt-4">
                  We invite students, graduates, and young professionals who are
                  passionate about{" "}
                  <strong className="text-accent italic font-black">
                    aerospace engineering, quantum physics, and planetary defense
                  </strong>{" "}
                  to work alongside our mission crew and contribute to human expansion.
                </p>
                <div className="mt-8">
                  <ButtonLink
                    to={"#cadet-form"}
                    className="px-8! py-4! text-xs font-black uppercase tracking-[0.2em] bg-accent text-white rounded-lg shadow-2xl shadow-cyan-500/20"
                  >
                    Apply for Cadet Program
                  </ButtonLink>
                </div>
              </div>
            ),
          }}
          as={"h1"}
          align="l"
          className="mx-0!"
        />
        <blockquote className="max-w-[400px] lg:max-w-[300px] lg:self-center lg:justify-self-end font-black font-title italic text-accent text-3xl border-r-4 border-accent pr-8 text-right underline decoration-accent/20 underline-offset-8">
          “Your time, your skills, and your vision can transform the future of 
          our species.”
        </blockquote>
      </Container>
      <div className="relative h-[500px] w-full overflow-hidden border-t border-white/5 shadow-2xl shadow-cyan-500/10">
        <div className="absolute inset-0 bg-accent/10 mix-blend-overlay z-10"></div>
        <LazyImage
          src={"/images/nebula/about.png"}
          alt={"Nebula Cadet Orientation and Simulation Center"}
          className="size-full object-cover grayscale opacity-50 contrast-125 hover:grayscale-0 hover:opacity-100 transition-all duration-1000"
        />
      </div>
      <MovingKeywords className="bg-white/5! text-accent! border-y border-white/5 py-4!" />
    </div>
  );
}
