import InternshipApplicationForm from "./InternshipApplicationForm";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export default function HowToApply() {
  return (
    <Container id="cadet-form" className="py-24! lg:py-32! scroll-mt-32">
      <SectionHeader
        label={{ 
          content: "Final Protocol",
          className: "text-accent font-black tracking-[0.3em] uppercase text-xs"
        }}
        title={{
          content: "Application Interface",
          className: "text-4xl md:text-6xl font-black uppercase tracking-tighter italic text-white"
        }}
        desc={{
          content: (
            <div className="text-light/70 text-lg max-w-3xl">
              <p>
                Interested candidates can apply by filling out the Cadet 
                Application Form through our neural interface. You may also 
                submit your technical dossier directly to our cadet team via 
                encrypted uplink. Our team reviews every application with 
                precision and will respond within a few cycles.
              </p>
            </div>
          ),
        }}
        align="l"
        className="mx-0! mb-16"
      />
      <div className="grid lg:grid-cols-12 gap-0 bg-white/5 rounded-[3rem] overflow-hidden border border-white/10 backdrop-blur-3xl shadow-2xl shadow-cyan-500/10">
        <div className="lg:col-span-5 relative min-h-[400px] border-r border-white/10">
          <div className="absolute inset-0 bg-accent/20 mix-blend-overlay z-10"></div>
          <LazyImage
            src={"/images/nebula/about.png"}
            alt={"Nebula Mission Control and Application Center."}
            className="absolute size-full object-cover scale-110 grayscale opacity-50"
          />
          <div className="absolute bottom-12 left-12 right-12 z-20">
            <h4 className="text-white font-black uppercase italic text-2xl tracking-tighter">Command Intake</h4>
            <p className="text-white/60 text-sm mt-2 font-medium tracking-wide">SECURE UPLINK ACTIVE // READY FOR DATA TRANSFER</p>
          </div>
        </div>
        <div className="lg:col-span-7 bg-white/[0.02] p-8 md:p-16">
          <InternshipApplicationForm />
        </div>
      </div>
    </Container>
  );
}
