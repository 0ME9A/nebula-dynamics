import { FaSatelliteDish, FaShieldAlt, FaSatellite } from "react-icons/fa";
import { GiOrbit } from "react-icons/gi";
import IconCard_v2 from "~/src/components/cards/IconCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import ImageCard from "~/src/components/cards/ImageCard";
import Container from "~/src/components/Container";
import Divider from "~/src/components/Divider";

export const data = [
  {
    id: "a1",
    title: "Accelerate Orbital Connectivity",
    desc: "Building the high-speed quantum backbone for the solar system.",
    icon: <FaSatelliteDish />,
  },
  {
    id: "a2",
    title: "Protect Planetary Interests",
    desc: "Identifying and deflecting near-Earth threats with the Aegis protocol.",
    icon: <FaShieldAlt />,
  },
  {
    id: "a3",
    title: "Architect Space Habitation",
    desc: "Designing sustainable modular living environments for zero-G.",
    icon: <GiOrbit />,
  },
  {
    id: "a4",
    title: "Lead Interstellar Discovery",
    desc: "Pushing the boundaries of light-speed travel and communication.",
    icon: <FaSatellite />,
  },
];

export default function OurPurpose() {
  return (
    <Container>
      <div className="grid md:grid-cols-2 gap-4 md:gap-8 items-center">
        <SectionHeader
          title={{
            content: "Mission Objectives",
          }}
          desc={{
            content: (
              <div className="text-light/70">
                <p>
                  Our mission is not limited to innovation — it is about
                  preservation and expansion. We work closely with planetary
                  agencies and research institutions to ensure that every
                  launch serves the security and future of all mankind.
                </p>
              </div>
            ),
          }}
          align="l"
          className="mx-0!"
        />

        <blockquote className="font-title md:text-2xl xl:text-3xl italic md:p-8 lg:p-16 xl:px-32 text-accent">
          "To expand the horizons of humanity and secure our place among the stars."
        </blockquote>
      </div>

      <div className="grid grid-cols-2 gap-4 md:gap-8">
        {data.map((item) => (
          <IconCard_v2 key={item.id} data={item} className="bg-white/5 border border-white/5 group" />
        ))}
      </div>

      <Divider className="px-0! border-white/5" />
      <div className="grid md:grid-cols-2 gap-4 md:gap-8">
        <ImageCard
          data={{
            title: "Galactic Vision",
            desc: "A multi-planetary civilization rooted in innovation, guided by ethics, and united by cosmic curiosity.",
            img: {
              src: "/images/nebula/gallery-1.png",
              alt: "Galactic Vision",
            },
          }}
          className="bg-white/5 border border-white/5"
        />
        <ImageCard
          data={{
            title: "Orbital Mission",
            desc: "To engineer the technological foundation for human expansion, protect our planetary home, and inspire the next generation of explorers.",
            img: {
              src: "/images/nebula/hero.png",
              alt: "Orbital Mission",
            },
          }}
          className="bg-white/5 border border-white/5"
        />
      </div>
    </Container>
  );
}
