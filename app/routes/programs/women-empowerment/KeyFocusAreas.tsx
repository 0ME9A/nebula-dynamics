import ImageCard_v2 from "~/src/components/cards/ImageCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    title: "Rights Awareness",
    desc: "Conducting awareness sessions about women’s legal and constitutional rights, including protection from domestic violence, workplace harassment, and discrimination.",
    img: {
      src: "/images/women-awareness-a1.webp",
      alt: "Women participating in a legal rights awareness session.",
    },
  },
  {
    id: "a2",
    title: "Skill Development & Education",
    desc: "Organizing vocational training programs and educational workshops to enhance employability and financial independence.",
    img: {
      src: "/images/skill-a1.webp",
      alt: "Women learning skills and participating in vocational training workshops.",
    },
  },
  {
    id: "a3",
    title: "Health & Well-being",
    desc: "Running awareness campaigns on menstrual hygiene, mental health, and access to healthcare services.",
    img: {
      src: "/images/health-awareness.webp",
      alt: "Women attending a health awareness session promoting well-being and hygiene.",
    },
  },
  {
    id: "a4",
    title: "Leadership & Participation",
    desc: "Encouraging women to take part in community leadership, governance, and local development initiatives.",
    img: {
      src: "/images/women-leadership.webp",
      alt: "Women taking part in leadership and governance activities.",
    },
  },
  {
    id: "a5",
    title: "Safety & Support Networks",
    desc: "Creating safe spaces and support systems for women facing abuse or inequality, in collaboration with social and legal partners.",
    img: {
      src: "/images/community-a1.webp",
      alt: "Women forming a supportive community for safety and empowerment.",
    },
  },
];

export default function KeyFocusAreas() {
  return (
    <Container className="">
      <SectionHeader
        title={{
          content: "Key Focus Areas",
          className: undefined,
        }}
        desc={{
          content: (
            <p>
              Our program focuses on strengthening legal awareness by educating
              communities about their rights, promoting social justice, and
              ensuring that every individual has access to essential legal
              knowledge and support.
            </p>
          ),
        }}
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
        {data.map((item) => (
          <ImageCard_v2 key={item.id} data={item} />
        ))}
      </div>
    </Container>
  );
}
