import { focusAreas } from "~/src/data/values";
import IconCard_v2 from "~/src/components/cards/IconCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

// export const focusAreas = [
//   {
//     id: "a1",
//     title: "Human Dignity",
//     desc: "Every individual deserves respect and equal opportunity.",
//     icon: <FaHandBackFist />,
//   },
//   {
//     id: "a2",
//     title: "Justice",
//     desc: "Fairness and equality are the foundation of peace.",
//     icon: <FaUsers />,
//   },
//   {
//     id: "a3",
//     title: "Empowerment",
//     desc: "Empowering people creates long-lasting change.",
//     icon: <FaFemale />,
//   },
//   {
//     id: "a4",
//     title: "Integrity",
//     desc: "We act with honesty, transparency, and accountability.",
//     icon: <FaPeopleCarry />,
//   },
//   {
//     id: "a5",
//     title: "Faith in Humanity",
//     desc: "Compassion and collective action can transform society.",
//     icon: <FaBalanceScale />,
//   },
//   {
//     id: "a6",
//     title: "Education",
//     desc: "Providing learning opportunities and vocational training to empower youth and underprivileged communities.",
//     icon: <FaBookOpenReader />,
//   },
// ];

export default function OurCoreValues() {
  return (
    <Container>
      <SectionHeader
        title={{
          content: "Our Core Values",
        }}
        desc={{
          content: (
            <p>
              Our Focus Areas highlight the core fields where Hands of Faith
              Foundation drives change — empowering people, spreading awareness,
              and ensuring equality through education, advocacy, and community
              engagement.
            </p>
          ),
        }}
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8">
        {focusAreas.map((item) => (
          <IconCard_v2
            key={item.id}
            data={item}
            className="bg-light aspect-square justify-center h-full"
          />
        ))}
      </div>
    </Container>
  );
}
