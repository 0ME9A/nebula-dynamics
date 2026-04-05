import ImageCard_v2 from "~/src/components/cards/ImageCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "i1",
    title: "Orbital Mechanics & Research",
    desc: [
      "Assist in modeling satellite trajectories and debris mitigation.",
      "Draft mission reports and celestial research notes.",
    ],
    img: {
      src: "/images/nebula/gallery-1.png",
      alt: "Cadets participating in orbital research and telemetry analysis.",
    },
  },
  {
    id: "i2",
    title: "Quantum Systems Lab",
    desc: [
      "Support the physics team in logical qubit stabilization.",
      "Help develop simulations for interstellar data transfer.",
    ],
    img: {
      src: "/images/nebula/gallery-2.png",
      alt: "Quantum laboratory workshop with cadets and lead scientists.",
    },
  },
  {
    id: "i3",
    title: "Planetary Defense Unit",
    desc: [
      "Engage in sensor monitoring and NEO identification.",
      "Support global alert protocols and hazard assessments.",
    ],
    img: {
      src: "/images/nebula/gallery-3.png",
      alt: "Cadets monitors near-Earth objects in the defense command.",
    },
  },
  {
    id: "i4",
    title: "Lunar Mining Operations",
    desc: [
      "Participate in autonomous excavation and refining surveys.",
      "Help with logistics, telemetry, and on-ground deployment.",
    ],
    img: {
      src: "/images/nebula/missions.png",
      alt: "Cadets working with autonomous units during lunar missions.",
    },
  },
  {
    id: "i5",
    title: "Mission Comms & Vision",
    desc: [
      "Create content for interstellar broadcasts and news.",
      "Work on cinematic telemetry and digital vision initiatives.",
    ],
    img: {
      src: "/images/nebula/about.png",
      alt: "Mission crew working on media design and cinematic content.",
    },
  },
];

export default function AreasOfInternship() {
  return (
    <Container>
      <SectionHeader
        title={{
          content: "Mission Specializations",
        }}
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {data.map((item) => (
          <ImageCard_v2 key={item.id} data={{ ...item, desc: "" }}>
            <ul className="list-disc pl-4 space-y-3 mt-4 text-dark">
              {item.desc.map((descItem, i) => (
                <li
                  key={`a${i}`}
                  className="italic font-medium leading-relaxed"
                >
                  {descItem}
                </li>
              ))}
            </ul>
          </ImageCard_v2>
        ))}
      </div>
    </Container>
  );
}
