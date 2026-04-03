import { FaLightbulb, FaRocket } from "react-icons/fa6";
import { FaShieldAlt } from "react-icons/fa";
import IconCard_v2 from "~/src/components/cards/IconCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export const data = [
  {
    id: "h1",
    title: "Innovation",
    desc: "Architecting the next generation of space technology and quantum satellite grids.",
    icon: <FaLightbulb />,
  },
  {
    id: "h2",
    title: "Expansion",
    desc: "Establishing sustainable bases and resource networks across the solar system.",
    icon: <FaRocket />,
  },
  {
    id: "h3",
    title: "Security",
    desc: "Protecting orbital pathways and planetary interests with advanced defense protocols.",
    icon: <FaShieldAlt />,
  },
];

export default function OurApproach() {
  return (
    <Container className="py-24! lg:py-32!">
      <SectionHeader
        title={{
          content: "The Nebula Protocol",
          className: "text-5xl md:text-7xl font-black uppercase tracking-tighter italic text-white text-center",
        }}
        desc={{
          content: (
            <div className="text-light/70 text-center mx-auto max-w-3xl mt-6">
              <p className="text-xl">
                We believe that sustainable human expansion begins with 
                innovation, grows through strategic expansion, and succeeds 
                through total mission security.
              </p>
            </div>
          ),
        }}
      />
      <h3 className="text-center italic font-black uppercase tracking-widest text-accent text-sm mt-12 mb-16 underline decoration-accent/20 underline-offset-8">
        Celestial Advancement Framework []
      </h3>
      <div className="grid md:grid-cols-3 gap-8 pb-16">
        {data.map((item) => (
          <IconCard_v2
            key={item.id}
            data={item}
            className="bg-white/5 border border-white/5 rounded-4xl flex flex-col items-center justify-center p-12! hover:border-accent hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] transition-all group relative overflow-hidden"
          />
        ))}
      </div>
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <p className="text-light/50 font-medium italic text-lg leading-relaxed">
          Our global crew of commanders and engineers work hand-in-hand with 
          terrestrial governments to build the backbone of the next century. 
          We are not just charting maps — we are building the destinations.
        </p>
        <div className="w-24 h-px bg-accent/30 mx-auto"></div>
      </div>
    </Container>
  );
}
