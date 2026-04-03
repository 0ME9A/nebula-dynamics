import {
  PiScalesBold,
  PiUsersThreeBold,
  PiGraduationCapBold,
  PiBriefcaseBold,
} from "react-icons/pi";
import IconCard_v2 from "~/src/components/cards/IconCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export const data = [
  {
    id: "p1",
    title: "Orbital Research Councils",
    icon: <PiScalesBold />,
  },
  {
    id: "p2",
    title: "Deep Space Agencies",
    icon: <PiUsersThreeBold />,
  },
  {
    id: "p3",
    title: "Quantum Physics Institutions",
    icon: <PiGraduationCapBold />,
  },
  {
    id: "p4",
    title: "Aerospace Conglomerates",
    icon: <PiBriefcaseBold />,
  },
];

export default function CurrentPartners() {
  return (
    <Container>
      <SectionHeader
        title={{
          content: "Strategic Alliance Network",
        }}
        desc={{
          content: (
            <div className="text-light/70">
              <p>
                A growing network of institutions and organizations supporting
                our mission through mission-critical collaboration, global 
                telemetry, and community-driven expansion.
              </p>
            </div>
          ),
        }}
      />
      <div className="grid sm:grid-cols-2 gap-4 md:gap-8">
        {data.map((item) => (
          <IconCard_v2
            key={item.id}
            data={item}
            className="bg-white/5 border border-white/5 rounded-3xl p-8! hover:border-cyan-500/20 transition-all group"
          />
        ))}
      </div>
    </Container>
  );
}
