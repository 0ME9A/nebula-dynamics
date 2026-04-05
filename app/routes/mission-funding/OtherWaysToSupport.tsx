import type { JSX } from "react";
import { FaGraduationCap, FaLaptopCode, FaUserTie } from "react-icons/fa6";
import { FaHandsHelping } from "react-icons/fa";
import Container from "~/src/components/Container";
import SectionHeader from "~/src/components/SectionHeader";
import { companyInfo } from "~/src/data/siteData";

type TOtherWays = {
  id: string;
  icon: JSX.Element;
  title: string;
  desc: string;
};

const otherWays: TOtherWays[] = [
  {
    id: "ow1",
    icon: <FaLaptopCode />,
    title: "Technological Endowment",
    desc: "Contribute mission-critical hardware, software licenses, or specialized satellite equipment.",
  },
  {
    id: "ow2",
    icon: <FaUserTie />,
    title: "Expert Consultancy",
    desc: "Offer pro-bono consultancy in aerospace engineering, astrophysics, or quantum research.",
  },
  {
    id: "ow3",
    icon: <FaHandsHelping />,
    title: "Mission Advocacy",
    desc: "Use your platform to spread mission intelligence and advocate for planetary defense.",
  },
  {
    id: "ow4",
    icon: <FaGraduationCap />,
    title: "Cadet Sponsorship",
    desc: "Directly fund the training and deployment of the next generation of space leaders.",
  },
];

export default function OtherWaysToSupport() {
  return (
    <Container>
      <div className="grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-12">
          <SectionHeader
            title={{
              content: "Alternative Engagement Protocols",
              className:
                "text-4xl md:text-6xl font-black uppercase tracking-tighter italic text-white",
            }}
            desc={{
              content: (
                <p className="opacity-75">
                  Strategic funding is just one way to accelerate our mission.
                  Explore how you can contribute technical expertise, advocacy,
                  and resources to secure the high frontier.
                </p>
              ),
            }}
            align="l"
            className="mx-0!"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-4 self-stretch space-y-4 p-12 bg-white/5 border border-white/10 backdrop-blur-xl group">
          <div className="flex flex-col h-full justify-between gap-12">
            <h3 className="text-3xl font-black uppercase tracking-tighter italic text-white">
              Direct Interstellar <br />{" "}
              <span className="text-accent">Endowments</span>
            </h3>
            <div className="space-y-4">
              <p className="text-xs font-black uppercase tracking-widest text-light/50">
                // BANKING TELEMETRY
              </p>
              <div className="space-y-2 text-sm">
                <p>
                  <span className="text-white opacity-40">Account:</span>{" "}
                  {companyInfo.name}
                </p>
                <p>
                  <span className="text-white opacity-40">Frequency:</span> 24/7
                  UPLINK
                </p>
                <p>
                  <span className="text-white opacity-40">Network:</span>{" "}
                  HDFC-SPACE-NODE
                </p>
                <p>
                  <span className="text-white opacity-40">Protocol:</span>{" "}
                  ND-TRANSFER-01
                </p>
              </div>
            </div>
            <p className="text-xs text-accent/60 italic mt-auto">
              Scan for official mission receipt after 3 orbital cycles.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8 grid sm:grid-cols-2 gap-6 self-stretch">
          {otherWays.map((item) => (
            <div
              key={item.id}
              className="bg-white/5 border border-white/5 p-12 hover:border-accent hover:shadow-[0_0_30px_rgba(6,182,212,0.1)] transition-all group"
            >
              <div className="size-16 flex items-center justify-center bg-accent/20 text-accent text-3xl mb-6 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h4 className="text-xl font-black uppercase tracking-tighter italic text-white mb-4 group-hover:text-accent transition-colors">
                {item.title}
              </h4>
              <p className="text-sm text-light/60 group-hover:text-light transition-colors leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
}
