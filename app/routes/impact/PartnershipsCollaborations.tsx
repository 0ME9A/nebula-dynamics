import { FaSatellite, FaRobot, FaUserAstronaut, FaNetworkWired } from "react-icons/fa";
import IconCard_v2 from "~/src/components/cards/IconCard_v2";
import ListCard_v2 from "~/src/components/cards/ListCard_v2";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export const data = [
  {
    id: "g1",
    title: "Expand Orbital Network",
    desc: "Deploy 500+ micro-satellites for global quantum-secure coverage by 2027.",
    icon: <FaSatellite />,
  },
  {
    id: "g2",
    title: "Mission Commanders",
    desc: "Train 1,000+ specialized pilots and engineers for deep space initiatives.",
    icon: <FaUserAstronaut />,
  },
  {
    id: "g3",
    title: "A.I. Research Lab",
    desc: "Initialize the 'Nebula-Mind' AI for autonomous planetary defense.",
    icon: <FaRobot />,
  },
  {
    id: "g4",
    title: "Global Reach 2.0",
    desc: "Establish ground nodes in every continent to ensure 100% mission uptime.",
    icon: <FaNetworkWired />,
  },
];

export default function PartnershipsCollaborations() {
  return (
    <div className="bg-[#050B15] py-24!">
      <Container className="space-y-32!">
        <div className="grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="size-full aspect-square border-8 border-white/5 bg-white/5 backdrop-blur-3xl rounded-3xl overflow-hidden shadow-2xl shadow-cyan-500/10 order-2 lg:order-1">
            <LazyImage
              src={"/images/nebula/about.png"}
              alt={
                "A futuristic starship control room symbolizing strong partnerships and collaborative efforts."
              }
              className="size-full object-cover grayscale opacity-50 contrast-125 hover:grayscale-0 hover:opacity-100 transition-all duration-700 hover:scale-105"
            />
          </div>
          <div className="space-y-8 order-1 lg:order-2">
            <SectionHeader
              title={{
                content: "Strategic Alliances",
                className: "text-accent! uppercase italic font-black",
              }}
              desc={{
                content: (
                  <div className="text-light/70 space-y-4">
                    <p>
                      We collaborate with global agencies, private 
                      corporations, and academic institutions to amplify our 
                      mission reach. Through strategic alliances, we combine 
                      computational power, aerospace expertise, and shared 
                      vision to strengthen the cosmic frontier.
                    </p>
                    <p>
                      Whether through orbital ESG initiatives, joint hardware 
                      R&D, or cadet recruitment, our collaborations help 
                      create the infrastructure for humanity's future.
                    </p>
                  </div>
                ),
              }}
              align="l"
              className="mx-0!"
            />
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-xl font-black font-title uppercase italic text-white">
                  Mission Partners:
                </h3>
                <ul className="space-y-2">
                  <ListCard_v2
                    data={{
                      text: "Global Aerospace Administration (GAA)",
                    }}
                    className="bg-white/5! border! border-white/10 rounded-xl text-white/70"
                  />
                  <ListCard_v2
                    data={{
                      text: "Vertex Quantum Computing Systems",
                    }}
                    className="bg-white/5! border! border-white/10 rounded-xl text-white/70"
                  />
                  <ListCard_v2
                    data={{
                      text: "International Space Sustainability Council",
                    }}
                    className="bg-white/5! border! border-white/10 rounded-xl text-white/70"
                  />
                </ul>
              </div>

              <p className="italic font-bold font-title text-xl text-accent">
                "United through technology, unbound by atmosphere."
              </p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-8">
            <SectionHeader
              title={{
                content: "Mission Objectives 2026-30",
                className: "text-accent! uppercase italic font-black",
              }}
              desc={{
                content: (
                  <p className="text-light/70">
                    Focused initiatives that will strengthen orbital security, 
                    expand our reach, and build the first sustainable human 
                    settlements in the years ahead.
                  </p>
                ),
              }}
              align="l"
              className="mx-0!"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              {data.map((item) => (
                <IconCard_v2
                  key={item.id}
                  data={item}
                  className="p-6! items-start! bg-white/5 border border-white/10 rounded-2xl text-left! hover:border-accent hover:shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-all group"
                />
              ))}
            </div>
          </div>
          <div className="size-full aspect-square border-8 border-white/5 bg-white/5 backdrop-blur-3xl rounded-3xl overflow-hidden shadow-2xl shadow-cyan-500/10 hidden lg:block">
            <LazyImage
              src={"/images/nebula/hero.png"}
              alt={
                "A futuristic orbital station rising into a clear cosmic sky, symbolizing future goals and forward vision."
              }
              className="size-full object-cover grayscale opacity-50 contrast-125 hover:grayscale-0 hover:opacity-100 transition-all duration-700 hover:scale-105"
            />
          </div>
        </div>
      </Container>
    </div>
  );
}
