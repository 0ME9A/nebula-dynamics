import ImageCard_v2 from "~/src/components/cards/ImageCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "y1",
    title: "Human Rights Education",
    desc: "Educating students and young citizens about the Constitution, equality, and the importance of justice in everyday life.",
    img: {
      src: "/images/meeting-a1.webp",
      alt: "Students engaged in a human rights education session.",
    },
  },
  {
    id: "y2",
    title: "Youth Leadership Development",
    desc: "Training young volunteers in communication, leadership, and community mobilization.",
    img: {
      src: "/images/youth-a1.webp",
      alt: "Young leaders participating in a leadership development workshop.",
    },
  },
  {
    id: "y3",
    title: "Social Action Campaigns",
    desc: "Organizing awareness drives, street plays, and public campaigns led by youth on rights-related issues.",
    img: {
      src: "/images/awareness.webp",
      alt: "Youth performing a street play during a social awareness campaign.",
    },
  },
  {
    id: "y4",
    title: "Civic Responsibility & Participation",
    desc: "Encouraging active participation in local governance, community service, and social responsibility initiatives.",
    img: {
      src: "/images/volunteer-a4.webp",
      alt: "Young citizens participating in community and civic engagement activities.",
    },
  },
  {
    id: "y5",
    title: "Mentorship & Collaboration",
    desc: "Providing mentorship opportunities with advocates, educators, and activists for practical exposure and guidance.",
    img: {
      src: "/images/session.webp",
      alt: "Youth receiving mentorship from experienced professionals.",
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
