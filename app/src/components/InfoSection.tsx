import type { ReactNode } from "react";
import { companyInfo } from "../data/siteData";
import OverlayCard from "./cards/OverlayCard";
import SectionHeader from "./SectionHeader";
import Container from "./Container";
import Divider from "./Divider";

interface InfoSectionProps {
  title: string;
  desc?: React.ReactNode;
  className?: string;
  card: {
    title: string;
    desc: string;
    extra?: ReactNode;
    img?: {
      src: string;
      alt: string;
    };
  };
}

export default function InfoSection({
  title,
  desc,
  card,
  className,
}: InfoSectionProps) {
  return (
    <div className="bg-light mt-32">
      <div className="border-y border-transparent">
        <OverlayCard
          data={{
            title: card.title,
            desc: card.desc,
            img: card.img,
          }}
          className="-mt-16"
        >
          {card.extra && card.extra}
        </OverlayCard>
      </div>
      <Container className={className || ""}>
        <SectionHeader
          title={{ content: title }}
          desc={{ content: desc }}
          align="l"
          className="mx-0!"
        />

        <Divider className="p-0!" />

        <ul className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 flex-wrap text-sm">
          <li>
            <strong>CIN:</strong> {companyInfo.cin}
          </li>
          <li>
            <strong>FCRA:</strong> {companyInfo.fcra}
          </li>
          <li>
            <strong>Email:</strong> {companyInfo.email.primary}
          </li>
          <li>
            <strong>Phone:</strong> +91 {companyInfo.phone.primary.number}
          </li>
        </ul>
      </Container>
    </div>
  );
}
