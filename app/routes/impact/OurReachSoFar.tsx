import { FaMapLocationDot } from "react-icons/fa6";
import LazyImage from "~/src/components/Extended/LazyImage";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  { id: "a1", text: "Low Earth Orbit (LEO) - Sector 1-4" },
  { id: "a2", text: "Geostationary Belt - Station Zeta" },
  { id: "a3", text: "Lunar Surface - Base Alpha" },
  { id: "a4", text: "Cislunar Gateway Hub" },
  { id: "a5", text: "Mars Research Outpost (Target 2026)" },
  { id: "a6", text: "Deep Space Relay Network" },
  { id: "a7", text: "Terrestrial Command - Earth HQ" },
  { id: "a8", text: "Expanding across the Star-link Frontier." },
];

export default function OurReachSoFar() {
  return (
    <Container className="space-y-12!">
      <SectionHeader
        title={{
          content: "Orbital Reach & Ground Hubs",
          className: "text-accent! uppercase italic font-black",
        }}
        desc={{
          content: (
            <div className="text-light/70">
              <p>
                Our infrastructure spans from terrestrial command centers to 
                lunar outposts, ensuring continuous coverage and control 
                across the human frontier.
              </p>
            </div>
          ),
        }}
      />
      <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
        <figure className="relative rounded-3xl overflow-hidden border-8 border-white/5 bg-white/5 backdrop-blur-3xl shadow-2xl shadow-cyan-500/10 group">
          <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          <LazyImage
            src={"/images/nebula/hero.png"}
            alt={"Star Map of Nebula Dynamics Operational Sectors"}
            className="w-full h-auto grayscale opacity-50 contrast-125 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 hover:scale-110"
          />
          <figcaption className="sr-only">
            Reach across key orbital sectors and planetary bases
          </figcaption>
        </figure>
        <div className="space-y-6">
          <h3 className="text-3xl lg:text-4xl font-black font-title uppercase italic text-white tracking-tighter">
            Strategic Deployments
          </h3>
          <ul className="space-y-3">
            {data.map((item) => (
              <li
                key={item.id}
                className="group font-bold italic text-lg lg:text-xl flex items-center justify-between bg-white/5 border border-white/10 p-5 rounded-2xl hover:border-accent transition-all duration-300 backdrop-blur-xl"
              >
                <span className="text-light/80 group-hover:text-white transition-colors">
                  {item.text}
                </span>
                <span aria-hidden="true" className="text-accent group-hover:scale-125 transition-transform">
                  <FaMapLocationDot />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Container>
  );
}
