import { FaLightbulb, FaUsers } from "react-icons/fa6";
import { FaHandsHelping } from "react-icons/fa";
import IconCard_v2 from "~/src/components/cards/IconCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export const data = [
  {
    id: "h1",
    title: "Awareness",
    desc: "Educate people about their rights, justice, and constitutional protections.",
    icon: <FaLightbulb />,
  },
  {
    id: "h2",
    title: "Empowerment",
    desc: "Encourage individuals to act with confidence, courage, and informed decision-making.",
    icon: <FaUsers />,
  },
  {
    id: "h3",
    title: "Action",
    desc: "Support community-led initiatives that promote equality, inclusion, and social justice.",
    icon: <FaHandsHelping />,
  },
];

export default function HowItWorks() {
  return (
    <Container>
      <SectionHeader
        title={{
          content: "How It Works",
        }}
        desc={{
          content: (
            <p>
              Our Human Rights Awareness model is built on a simple yet powerful
              cycle — inform, inspire, and enable. By spreading knowledge,
              building confidence, and supporting community-led action, we
              ensure that awareness translates into real change on the ground.
            </p>
          ),
        }}
      />
      <h3 className="text-center italic font-title text-accent text-2xl max-w-lg mx-auto">
        We follow a 3-step model for creating human rights awareness.
      </h3>
      <div className="grid md:grid-cols-3 scale-90">
        {data.map((item) => (
          <IconCard_v2
            key={item.id}
            data={item}
            className="bg-light rounded-full! flex items-center justify-center scale-110 md:scale-120 border-primary-dark/20! lg:aspect-square"
          />
        ))}
      </div>
    </Container>
  );
}
