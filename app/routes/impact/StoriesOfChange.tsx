import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    title: "Aegis Protocol Deployment - Sector 7",
    desc: "Successfully deployed the Aegis planetary defense array in high-Earth orbit, reducing Near-Earth Object collision risk by 45% in the targeted window.",
    img: {
      src: "/images/nebula/hero.png",
      alt: "Aegis Protocol Array in orbit",
    },
  },
  {
    id: "a2",
    title: "Cadet High-Altitude Simulation",
    desc: "A group of elite cadets completed the first zero-G engineering simulation, establishing new benchmarks for modular habitat assembly under pressure.",
    img: {
      src: "/images/nebula/missions.png",
      alt: "Cadets in zero-G simulation",
    },
  },
  {
    id: "a3",
    title: "Quantum Link Node Alpha",
    desc: "In collaboration with the Aegis Alliance, we established the first unhackable quantum communication link between Earth and Lunar Base Alpha.",
    img: {
      src: "/images/nebula/about.png",
      alt: "Quantum Link Node hardware",
    },
  },
];

export default function StoriesOfChange() {
  return (
    <Container className="space-y-12!">
      <SectionHeader
        title={{
          content: "Mission Success Logs",
          className: "text-accent! uppercase italic font-black",
        }}
        desc={{
          content: (
            <div className="text-light/70">
              <p>
                Documenting the critical milestones achieved through our 
                integrated orbital and terrestrial operations.
              </p>
            </div>
          ),
        }}
      />

      <div className="space-y-6 md:space-y-10">
        {data.map((item) => (
          <article
            key={item.id}
            className="grid gap-8 grid-cols-1 md:grid-cols-3 items-center p-6 md:p-10 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-xl group hover:border-accent transition-all duration-500 overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
            <div className="relative overflow-hidden rounded-2xl aspect-square md:aspect-4/5 h-full border border-white/5 shadow-2xl">
              <LazyImage
                src={item.img.src}
                alt={item.img.alt}
                className="size-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
              />
            </div>
            <div className="md:col-span-2 space-y-4 relative z-10">
              <div className="inline-flex px-3 py-1 bg-accent/20 border border-accent/30 rounded-full text-[10px] font-black tracking-widest text-accent uppercase">
                Log #[{item.id}] // Confirmed
              </div>
              <h3 className="text-2xl md:text-4xl font-black font-title text-white uppercase italic tracking-tighter">
                {item.title}
              </h3>
              <p className="max-w-xl text-light/60 text-lg leading-relaxed">
                {item.desc}
              </p>
              <div className="pt-4 flex items-center gap-2 text-accent font-bold uppercase tracking-widest text-xs opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0">
                View Full Telemetry <span className="text-lg">→</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Container>
  );
}
