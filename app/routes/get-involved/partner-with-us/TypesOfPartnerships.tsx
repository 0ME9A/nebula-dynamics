import { PiGraduationCapBold, PiHandshakeBold } from "react-icons/pi";
import { BsFillBuildingsFill } from "react-icons/bs";
import ImageCard_v2 from "~/src/components/cards/ImageCard_v2";
import IconCard_v2 from "~/src/components/cards/IconCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    title: "Strategic Alliance Protocols",
    desc: "Foundational partnerships for long-term orbital infrastructure, deep space expansion, and planetary resource optimization in:",
    extra: [
      {
        id: "b1",
        title: "Orbital Clean-up",
        img: {
          src: "/images/nebula/gallery-1.png",
          alt: "Orbital Clean-up",
        },
      },
      {
        id: "b2",
        title: "Quantum Research",
        img: {
          src: "/images/nebula/gallery-2.png",
          alt: "Quantum Research",
        },
      },
      {
        id: "b3",
        title: "Planetary Defense",
        img: {
          src: "/images/nebula/gallery-3.png",
          alt: "Planetary Defense",
        },
      },
      {
        id: "b4",
        title: "Lunar Mining",
        img: {
          src: "/images/nebula/missions.png",
          alt: "Lunar Mining",
        },
      },
    ],
  },
  {
    id: "a2",
    title: "Research Institutions",
    desc: "Partner with us to organize symposia, laboratory internships, and planetary awareness sessions on quantum physics and orbital safety.",
    icon: <PiGraduationCapBold />,
  },
  {
    id: "a3",
    title: "Global Aerospace Agencies",
    desc: "Join forces for joint missions, research collaborations, and interstellar campaigns to amplify human reach and security.",
    icon: <PiHandshakeBold />,
  },
  {
    id: "a4",
    title: "Planetary Governments",
    desc: "Collaborate with colonial authorities, orbital councils, and public institutions to strengthen access to space and promote cosmic education.",
    icon: <BsFillBuildingsFill />,
  },
];

export default function TypesOfPartnerships() {
  const cp = data[0];
  return (
    <Container>
      <SectionHeader
        title={{
          content: "Alliance Sectors",
        }}
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
        <div className="space-y-4 bg-white/5 border border-white/5 p-8 flex flex-col justify-center relative overflow-hidden rounded-3xl backdrop-blur-xl group hover:border-cyan-500/20 transition-all">
          <span className="text-3xl sm:text-5xl absolute right-8 top-8 font-title opacity-5 text-light group-hover:opacity-10 transition-opacity">
            01
          </span>
          <h3 className="text-2xl font-semibold font-title text-accent italic">{cp.title}</h3>
          <p className="max-w-xl text-sm text-light/70">{cp.desc}</p>
        </div>
        {cp.extra?.map((item) => (
          <ImageCard_v2 key={item.id} data={item} className="rounded-3xl border border-white/5 overflow-hidden" />
        ))}
        <div className="bg-white/5 border border-white/5 rounded-3xl hidden lg:block opacity-20" />
        <IconCard_v2
          data={data[1]}
          className="bg-white/5 border border-white/5 rounded-3xl p-8! sm:col-span-2 relative group hover:border-cyan-500/20 transition-all"
        >
          <span className="text-3xl absolute right-8 top-8 font-title opacity-5 text-light group-hover:opacity-10 transition-opacity">
            02
          </span>
        </IconCard_v2>
        <IconCard_v2
          data={data[2]}
          className="bg-white/5 border border-white/5 rounded-3xl p-8! relative col-span-full lg:col-span-1 group hover:border-cyan-500/20 transition-all"
        >
          <span className="text-3xl absolute right-8 top-8 font-title opacity-5 text-light group-hover:opacity-10 transition-opacity">
            03
          </span>
        </IconCard_v2>
        <IconCard_v2
          data={data[3]}
          className="bg-white/5 border border-white/5 rounded-3xl p-8! col-span-full relative group hover:border-cyan-500/20 transition-all"
        >
          <span className="text-3xl absolute right-8 top-8 font-title opacity-5 text-light group-hover:opacity-10 transition-opacity">
            04
          </span>
        </IconCard_v2>
      </div>
    </Container>
  );
}
