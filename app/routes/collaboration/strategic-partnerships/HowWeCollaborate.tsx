import {
  PiRocketBold,
  PiUsersThreeBold,
  PiCubeBold,
  PiGlobeBold,
} from "react-icons/pi";
import IconCard_v2 from "~/src/components/cards/IconCard_v2";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "c1",
    title: "Mission Sponsorship",
    desc: "Support a specific program such as Planetary Defense, Quantum Security, or Orbital Safety — fully or partially under your ESG budget.",
    icon: <PiRocketBold />,
  },
  {
    id: "c2",
    title: "Technical Advisory",
    desc: "Encourage your engineers to participate in mission simulations, research advisory, and technical innovation cycles.",
    icon: <PiUsersThreeBold />,
  },
  {
    id: "c3",
    title: "Joint R&D Ventures",
    desc: "Co-create branded SpaceTech innovation on topics like propulsion, sub-atomic encryption, and orbital sustainability.",
    icon: <PiCubeBold />,
  },
  {
    id: "c4",
    title: "Long-Term Strategic Alliance",
    desc: "Build a multi-mission partnership for sustainable planetary impact, including telemetry reporting and global visibility.",
    icon: <PiGlobeBold />,
  },
];

export default function HowWeCollaborate() {
  return (
    <Container>
      <SectionHeader
        title={{
          content: "Alliance Protocols",
        }}
        desc={{
          content: (
            <div>
              <p className="opacity-75">
                We offer flexible alliance models to suit your organization’s
                strategic ESG goals and technological vision.
              </p>
            </div>
          ),
        }}
        align="l"
        className="mx-0!"
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {data.map((item) => (
          <IconCard_v2 key={item.id} data={item} />
        ))}
        <div className="sm:col-span-2 min-h-[300px] border border-white/10 relative overflow-hidden bg-white/5 backdrop-blur-3xl group shadow-2xl shadow-cyan-500/10">
          <LazyImage
            src={"/images/nebula/gallery-4.png"}
            alt={"Nebula Mission Planning and Strategy."}
            className="absolute size-full object-cover opacity-20! scale-110 group-hover:scale-100 transition-all duration-1000"
          />
          <div className="absolute inset-0 bg-accent/5 mix-blend-overlay"></div>
          <div className="relative p-12 flex items-center justify-center h-full">
            <p className="text-3xl md:text-3xl font-black text-accent text-center italic uppercase tracking-tighter leading-tight decoration-accent/20 underline underline-offset-8">
              "Precision in Partnership, <br /> Excellence in Exploration."
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
}
