import ImageCard_v2 from "~/src/components/cards/ImageCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export const data = [
  {
    id: "adv1",
    title: "Public Consultations & Awareness Rallies",
    desc: "We conduct public consultations and organize awareness rallies to promote justice, equality, and informed civic participation.",
    img: {
      src: "/images/rally.webp",
      alt: "Community members participating in a public awareness rally.",
    },
  },
  {
    id: "adv2",
    title: "Collaboration with Local Authorities",
    desc: "We work closely with local officials to encourage transparency, fair governance, and timely resolution of citizen issues.",
    img: {
      src: "/images/meeting.webp",
      alt: "Meeting held between community representatives and local authorities discussing governance issues.",
    },
  },
  {
    id: "adv3",
    title: "Documentation of Rights Violations",
    desc: "Our team documents cases of injustice and refers them to legal agencies, ensuring timely support for affected individuals.",
    img: {
      src: "/images/doc.webp",
      alt: "Human rights officer documenting details of a rights violation case.",
    },
  },
  {
    id: "adv4",
    title: "Campaigns for Equality & Anti-Discrimination",
    desc: "We run campaigns that promote equality, challenge discrimination, and encourage communities to uphold dignity and respect for all.",
    img: {
      src: "/images/protest.webp",
      alt: "People holding banners during an equality and anti-discrimination awareness campaign.",
    },
  },
];

export default function OurAdvocacyEfforts() {
  return (
    <Container>
      <SectionHeader
        title={{
          content: "Our Advocacy Efforts",
        }}
        desc={{
          content: (
            <p>
              Beyond individual assistance, we focus on community-level advocacy
              to promote fairness and accountability.
            </p>
          ),
        }}
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
        {data.map((item) => (
          <ImageCard_v2 key={item.id} data={item} className="bg-white" />
        ))}
      </div>
    </Container>
  );
}
