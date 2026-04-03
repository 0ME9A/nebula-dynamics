import ListCard_v2 from "~/src/components/cards/ListCard_v2";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    text: "Technical Literacy: Proficiency in aerospace, quantum, or data systems.",
  },
  {
    id: "a2",
    text: "Mission Commitment: Willingness to dedicate at least 10 stellar hours per week.",
  },
  {
    id: "a3",
    text: "Ethics Alignment: Respect for Astra Ethics and planetary protection protocols.",
  },
  {
    id: "a4",
    text: "Physical Fitness: Capacity to operate in varied atmospheric or orbital conditions.",
  },
];

export default function VolunteerRequirement() {
  return (
    <Container className="py-24! lg:py-32!">
      <div className="grid lg:grid-cols-2 lg:gap-24 items-center">
        <div className="space-y-8 order-1 lg:order-0">
          <SectionHeader
            label={{ 
              content: "Enlistment Criteria",
              className: "text-accent font-black tracking-[0.3em] uppercase text-xs"
            }}
            title={{
              content: "Mission Ready Protocols",
              className: "text-4xl md:text-6xl font-black uppercase tracking-tighter italic text-white"
            }}
            desc={{
              content: (
                <div className="text-light/70 text-lg">
                  <p>
                    Joining the Nebula Dynamics crew requires technical precision, 
                    dedication, and a commitment to human expansion. These basic 
                    guidelines help ensure that every crew member is prepared to 
                    contribute meaningfully and responsibly to our interstellar 
                    missions.
                  </p>
                </div>
              ),
            }}
            align="l"
            className="mx-0!"
          />
          <div className="space-y-4">
            <h3 className="font-black text-white/40 uppercase text-xs tracking-widest italic">Minimum Requirements:</h3>
            <ul className="space-y-2">
              {data.map((item) => (
                <ListCard_v2 key={item.id} data={item} className="bg-white/5 border border-white/5 rounded-2xl py-4! text-white/80" />
              ))}
            </ul>
          </div>
        </div>
        <div className="w-full aspect-square border-8 border-white/5 bg-white/5 backdrop-blur-3xl rounded-3xl overflow-hidden shadow-2xl shadow-cyan-500/10 max-w-[600px] lg:max-w-none order-0 lg:order-1">
          <LazyImage
            src={"/images/nebula/gallery-2.png"}
            alt="Technical requirement briefing in the quantum lab."
            className="size-full object-cover scale-110 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
          />
        </div>
      </div>
    </Container>
  );
}
