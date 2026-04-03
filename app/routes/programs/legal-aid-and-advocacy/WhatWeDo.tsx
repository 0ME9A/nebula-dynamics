import ImageCard_v2 from "~/src/components/cards/ImageCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    title: "Free Legal Aid Clinics",
    desc: "We organize legal guidance sessions in rural and semi-urban areas with volunteer advocates, helping citizens understand their rights and available remedies.",
    img: {
      src: "/images/clinic.webp",
      alt: "Legal aid clinic where citizens consult advocates for guidance.",
    },
  },
  {
    id: "a2",
    title: "Legal Counseling & Case Support",
    desc: "We help individuals prepare applications, access government legal aid, and navigate legal processes with confidence.",
    img: {
      src: "/images/advocate.webp",
      alt: "Advocate providing legal counseling to individuals.",
    },
  },
  {
    id: "a3",
    title: "Rights-Based Advocacy",
    desc: "We raise awareness about human rights issues and advocate for fair, inclusive policy changes at the local level.",
    img: {
      src: "/images/group-of-people.webp",
      alt: "Group speaking on rights-based issues during a community meeting.",
    },
  },
  {
    id: "a4",
    title: "Training & Awareness for Local Leaders",
    desc: "We train teachers, youth leaders, and volunteers to spread legal awareness effectively in their communities.",
    img: {
      src: "/images/training.webp",
      alt: "Training session for community volunteers and youth leaders.",
    },
  },
  {
    id: "a5",
    title: "Partnerships with Legal Experts",
    desc: "We collaborate with lawyers, legal aid authorities, and institutions to expand legal outreach and research.",
    img: {
      src: "/images/professionals.webp",
      alt: "Legal professionals collaborating for community legal support.",
    },
  },
];

export default function WhatWeDo() {
  return (
    <Container className="">
      <SectionHeader
        title={{ content: "What We Do" }}
        desc={{
          content: (
            <p>
              Through our Legal Aid & Advocacy program, we bridge the gap
              between citizens and the justice system—making legal knowledge
              accessible, understandable, and actionable.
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
