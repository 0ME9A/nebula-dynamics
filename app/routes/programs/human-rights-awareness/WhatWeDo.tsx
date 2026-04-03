import ImageCard_v2 from "~/src/components/cards/ImageCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

const data = [
  {
    id: "a1",
    title: "Community Awareness Drives",
    desc: "Conducting ground-level awareness sessions on fundamental rights and the Indian Constitution for citizens across rural and semi-urban areas.",
    img: {
      src: "/images/awareness-a2.webp",
      alt: "Community members attending an outdoor rights awareness session.",
    },
  },
  {
    id: "a2",
    title: "Workshops & Legal Literacy Camps",
    desc: "Organizing educational workshops for students, women, and workers to help them understand human rights laws and available protection mechanisms.",
    img: {
      src: "/images/workshop.webp",
      alt: "Legal literacy workshop being conducted for students and women.",
    },
  },
  {
    id: "a3",
    title: "Public Discussions & Dialogues",
    desc: "Hosting interactive discussions to address local issues such as discrimination, equality, civic participation, and social justice.",
    img: {
      src: "/images/local-community.webp",
      alt: "Community dialogue session focused on equality and civic responsibility.",
    },
  },
  {
    id: "a4",
    title: "Resource Materials Distribution",
    desc: "Creating and distributing easy-to-understand guides, posters, and infographics on human rights, civil laws, and government support systems.",
    img: {
      src: "/images/resource-distribution.webp",
      alt: "Printed awareness materials being distributed in a local community.",
    },
  },
  {
    id: "a5",
    title: "Training Volunteers & Local Leaders",
    desc: "Building a strong network of trained 'Rights Ambassadors' who continue spreading human rights awareness within their communities.",
    img: {
      src: "/images/youth-a2.webp",
      alt: "Youth volunteers being trained as Rights Ambassadors.",
    },
  },
];

export default function WhatWeDo() {
  return (
    <Container className="">
      <SectionHeader
        title={{
          content: "What We Do",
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
