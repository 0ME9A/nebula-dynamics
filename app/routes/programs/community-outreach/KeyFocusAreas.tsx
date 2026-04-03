import ImageCard_v2 from "~/src/components/cards/ImageCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export const data = [
  {
    id: "c1",
    title: "Rights Awareness Drives",
    desc: "Conducting door-to-door and village-level campaigns to inform people about their legal and civil rights.",
    img: {
      src: "/images/volunteer-a3.webp",
      alt: "Volunteer speaking to villagers during a rights awareness campaign.",
    },
  },
  {
    id: "c2",
    title: "Health & Sanitation Awareness",
    desc: "Promoting cleanliness, hygiene, and access to basic healthcare through community partnerships.",
    img: {
      src: "/images/hand-wash.webp",
      alt: "Health worker educating community members about hygiene and sanitation.",
    },
  },
  {
    id: "c3",
    title: "Education & Youth Engagement",
    desc: "Encouraging school attendance, literacy, and youth participation in social programs.",
    img: {
      src: "/images/volunteer-a2.webp",
      alt: "Students participating in an outdoor learning session.",
    },
  },
  {
    id: "c4",
    title: "Women & Child Protection",
    desc: "Organizing sessions on women’s safety, child rights, and access to welfare schemes.",
    img: {
      src: "/images/child.webp",
      alt: "Women and children attending a safety and rights awareness workshop.",
    },
  },
  {
    id: "c5",
    title: "Environmental & Social Responsibility",
    desc: "Leading local drives for clean surroundings, tree plantations, and waste management.",
    img: {
      src: "/images/volunteer-a1.webp",
      alt: "Volunteers planting trees and promoting environmental responsibility.",
    },
  },
];

export default function KeyFocusAreas() {
  return (
    <Container className="">
      <SectionHeader
        title={{
          content: "Key Focus Areas",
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
