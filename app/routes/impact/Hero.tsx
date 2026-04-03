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
            content: "Deep Space Impact, Terrestrial Security",
            className: "text-5xl md:text-7xl font-black uppercase tracking-tighter italic text-white",
          }}
          desc={{
            content: (
              <div className="text-light/70 max-w-2xl">
                <p className="text-xl">
                  At Nebula Dynamics, we measure our success in the orbits we 
                  clear, the quantum breakthroughs we achieve, and the 
                  planetary defense protocols we establish. We ensure that the 
                  frontier of space remains a secure domain for all mankind.
                </p>
                <div className="flex items-center flex-wrap gap-4 mt-8">
                  <ButtonLink
                    to={"/get-involved/cadet-program"}
                    className="px-8! py-4! text-xs font-bold uppercase tracking-widest"
                  >
                    Enlist as Cadet
                  </ButtonLink>
                  <ButtonLink 
                    to={"/donate"} 
                    variant="outline"
                    className="px-8! py-4! text-xs font-bold uppercase tracking-widest border-white/10 hover:border-accent hover:text-accent"
                  >
                    Invest in Mission
                  </ButtonLink>
                </div>
              </div>
            ),
          }}
          as={"h1"}
          align="l"
          className="mx-0!"
        />
        <blockquote className="max-w-[400px] lg:max-w-[300px] lg:self-center lg:justify-self-end font-black font-title italic text-accent text-2xl border-l-4 border-accent pl-8">
          "Precision in engineering is the first step toward universal 
          security."
        </blockquote>
      </Container>
      <div className="relative h-[500px] w-full overflow-hidden border-t border-white/5 shadow-2xl shadow-cyan-500/10">
        <div className="absolute inset-0 bg-accent/10 mix-blend-overlay z-10"></div>
        <LazyImage
          src={"/images/nebula/hero.png"}
          alt={"Nebula Orbital Operations"}
          className="size-full object-cover grayscale opacity-50 contrast-125"
        />
      </div>
      <MovingKeywords className="bg-white/5! text-accent! border-y border-white/5 py-4!" />
    </div>
  );
}
