import ButtonLink from "~/src/components/Extended/ButtonLink";
import ImpactStats from "~/src/components/ImpactStats";
import Container from "~/src/components/Container";

export default function Hero() {
  return (
    <div className="relative overflow-hidden pt-20 lg:pt-0">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 size-[500px] bg-accent/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-1/4 -right-20 size-[500px] bg-cyan-500/10 blur-[120px] rounded-full"></div>
      
      <Container>
        <div className="grid lg:grid-cols-2 lg:gap-16 items-center relative z-10 min-h-[80vh]">
          <div className="space-y-10 py-12 lg:py-24 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-light/70">
                Mission Status: Interstellar
              </span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black font-title text-white leading-[0.9] tracking-tighter uppercase italic">
              Engineering the <br />
              <span className="text-accent underline decoration-cyan-500/30 underline-offset-8">Future</span> of <br />
              Human Expansion.
            </h1>
            
            <div className="space-y-6 text-xl text-light/60 max-w-xl leading-relaxed">
              <p>
                Nebula Dynamics is a global leader in space technology, specializing
                in satellite innovation, planetary defense, and sustainable space
                habitats.
              </p>
              <p className="border-l-4 border-accent pl-6 italic">
                Destined to thrive across the stars — we build the infrastructure 
                for human prosperity.
              </p>
            </div>
            
            <div className="flex flex-wrap items-center gap-6 pt-4">
              <ButtonLink 
                to={"/programs"} 
                className="px-10! py-5! text-sm uppercase tracking-widest font-bold shadow-[0_0_30px_rgba(6,182,212,0.3)] transition-all hover:shadow-[0_0_50px_rgba(6,182,212,0.5)]"
              >
                Explore Missions
              </ButtonLink>
              <ButtonLink 
                to={"/donate"} 
                variant="outline"
                className="px-10! py-5! text-sm uppercase tracking-widest font-bold border-white/10 hover:border-accent hover:text-accent transition-all"
              >
                Invest in Mission
              </ButtonLink>
            </div>
          </div>
          
          <div className="relative order-1 lg:order-2">
            <div className="absolute inset-0 bg-accent/20 blur-[100px] rounded-full scale-75 animate-pulse"></div>
            <div className="relative z-10 size-full aspect-square max-w-[650px] mx-auto lg:max-w-none group">
              <img
                src={"/images/nebula/hero.png"}
                alt={"Nebula Dynamics Core Command"}
                className="size-full object-contain filter drop-shadow-[0_0_50px_rgba(6,182,212,0.2)] group-hover:drop-shadow-[0_0_80px_rgba(6,182,212,0.4)] transition-all duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
        
        <div className="pb-20">
          <ImpactStats className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-10 shadow-2xl" />
        </div>
      </Container>
    </div>
  );
}
