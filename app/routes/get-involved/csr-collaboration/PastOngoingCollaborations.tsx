import {
  PiShieldBold,
  PiTruckBold,
  PiCheckCircleBold,
} from "react-icons/pi";
import IconCard_v2 from "~/src/components/cards/IconCard_v2";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export const data = [
  {
    id: "p1",
    title: "Global Security Council: Joint planetary defense grid development.",
    icon: <PiShieldBold />,
  },
  {
    id: "p2",
    title: "Interstellar Logistics: Sub-atomic encryption for deep-space trade.",
    icon: <PiTruckBold />,
  },
  {
    id: "p3",
    title: "Space Safety Council: Mission transparency and global compliance.",
    icon: <PiCheckCircleBold />,
  },
];

export default function PastOngoingCollaborations() {
  return (
    <Container className="py-24! lg:py-32!">
      <SectionHeader
        title={{
          content: "Sector Alliances",
          className: "text-4xl md:text-6xl font-black uppercase tracking-tighter italic text-white",
        }}
        desc={{
          content: (
            <div className="text-light/70 text-lg max-w-2xl mt-6">
              <p>
                We continue to collaborate with global institutions, aerospace 
                leaders, and strategic networks that share our commitment to 
                orbital safety, innovation, and human expansion. Together, we 
                strengthen planetary resilience and create secure mission outcomes.
              </p>
            </div>
          ),
        }}
        align="l"
        className="mx-0! mb-16"
      />
      <div className="grid sm:grid-cols-2 gap-8">
        {data.map((item) => (
          <IconCard_v2
            key={item.id}
            data={item}
            className="bg-white/5 border border-white/10 rounded-[2.5rem] p-12! hover:border-accent hover:shadow-[0_0_30px_rgba(6,182,212,0.1)] transition-all group"
          />
        ))}
        <div className="min-h-[300px] border border-white/10 relative rounded-[2.5rem] overflow-hidden bg-white/5 backdrop-blur-3xl group shadow-2xl shadow-cyan-500/10">
          <LazyImage
            src={"/images/nebula/gallery-4.png"}
            alt={"Nebula Strategic Alliance Network."}
            className="absolute size-full object-cover grayscale opacity-20! group-hover:scale-110 transition-all duration-1000"
          />
          <div className="absolute inset-0 bg-accent/5 mix-blend-overlay"></div>
          <div className="relative p-12 flex items-center justify-center h-full">
            <p className="text-3xl md:text-5xl font-black text-accent text-center italic uppercase tracking-tighter decoration-accent/20 underline underline-offset-8">
              "Unified Sector Defense."
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
}
