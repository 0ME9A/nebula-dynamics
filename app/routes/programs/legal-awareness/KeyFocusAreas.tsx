import ImageCard_v2 from "~/src/components/cards/ImageCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    title: "Constitutional Rights Awareness",
    desc: "Educating citizens about their fundamental rights and the legal safeguards available to them.",
    img: {
      src: "/images/book.webp",
      alt: "Constitution and legal documents representing fundamental rights education.",
    },
  },
  {
    id: "a2",
    title: "Women and Child Rights",
    desc: "Conducting workshops on legal protection against domestic violence, harassment, and discrimination.",
    img: {
      src: "/images/child-a1.webp",
      alt: "Women support group representing empowerment and legal protection.",
    },
  },
  {
    id: "a3",
    title: "RTI & Legal Access",
    desc: "Helping people understand how to use RTI and legal aid services effectively.",
    img: {
      src: "/images/statue.webp",
      alt: "Scales of justice symbolizing transparency and access to legal information.",
    },
  },
  {
    id: "a4",
    title: "Awareness on Social Justice Laws",
    desc: "Informing communities about laws related to equality, social protection, and public welfare.",
    img: {
      src: "/images/community-a2.webp",
      alt: "Community meeting symbolizing social justice and equality awareness.",
    },
  },
  {
    id: "a5",
    title: "Legal Aid & Assistance",
    desc: "Providing free consultation and support in collaboration with local legal experts and advocates.",
    img: {
      src: "/images/office-a1.webp",
      alt: "Lawyer providing legal consultation to community members.",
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
