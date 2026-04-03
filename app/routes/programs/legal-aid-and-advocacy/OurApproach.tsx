import {
  FaBookOpen,
  FaHandsHelping,
  FaBalanceScale,
  FaUserCheck,
} from "react-icons/fa";
import IconCard_v2 from "~/src/components/cards/IconCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export const data = [
  {
    id: "ap1",
    title: "Educate",
    desc: "Spread awareness about legal rights, constitutional protections, and available remedies.",
    icon: <FaBookOpen />,
  },
  {
    id: "ap2",
    title: "Support",
    desc: "Offer legal guidance, counseling, and connect citizens with legal aid services.",
    icon: <FaHandsHelping />,
  },
  {
    id: "ap3",
    title: "Advocate",
    desc: "Promote fair policy, strengthen institutional accountability, and raise public awareness.",
    icon: <FaBalanceScale />,
  },
  {
    id: "ap4",
    title: "Empower",
    desc: "Build community capacity so individuals can handle legal challenges independently.",
    icon: <FaUserCheck />,
  },
];

export default function OurApproach() {
  return (
    <Container>
      <SectionHeader
        title={{
          content: "Our Approach",
        }}
        desc={{
          content: (
            <p>
              Our approach is built on a simple but powerful cycle—educate
              communities, support individuals, advocate for justice, and
              empower people to stand up for their rights with confidence.
            </p>
          ),
        }}
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 bg-light">
        {data.map((item) => (
          <IconCard_v2 key={item.id} data={item} className="p-8!"/>
        ))}
      </div>
    </Container>
  );
}
