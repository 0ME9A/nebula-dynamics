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
    <Container>
      <SectionHeader
        title={{
          content: "Orbital Reach & Ground Hubs",
        }}
        desc={{
          content: (
            <div>
              <p className="opacity-75">
                Our infrastructure spans from terrestrial command centers to
                lunar outposts, ensuring continuous coverage and control across
                the human frontier.
              </p>
            </div>
          ),
        }}
      />
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <figure className="relative overflow-hidden border-16 border-accent-dark bg-accent-dark backdrop-blur-3xl shadow-2xl shadow-accent/20 group">
          <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          <LazyImage
            src={"/images/nebula/hero.png"}
            alt={"Star Map of Nebula Dynamics Operational Sectors"}
            className="w-full h-auto opacity-50 contrast-125 group-  group-hover:opacity-100 transition-all duration-700 hover:scale-110"
          />
          <figcaption className="sr-only">
            Reach across key orbital sectors and planetary bases
          </figcaption>
        </figure>
        <div className="space-y-6">
          <h3 className="text-3xl lg:text-4xl font-black font-title uppercase italic text-white tracking-tighter">
            Strategic Deployments
          </h3>
          <ul className="space-y-2">
            {data.map((item) => (
              <li
                key={item.id}
                className="group italic text-lg lg:text-xl flex items-center justify-between bg-white/5 border border-white/10 p-5 hover:border-accent transition-all duration-300 backdrop-blur-xl"
              >
                <span className="text-light/80 group-hover:text-white transition-colors">
                  {item.text}
                </span>
                <span
                  aria-hidden="true"
                  className="text-accent group-hover:scale-125 transition-transform"
                >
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
