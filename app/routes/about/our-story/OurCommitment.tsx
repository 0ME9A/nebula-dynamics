import { companyInfo } from "~/src/data/siteData";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";
import Divider from "~/src/components/Divider";

export default function OurCommitment() {
  return (
    <Container>
      <SectionHeader
        title={{
          content: "Our Commitment",
        }}
        desc={{
          content: (
            <>
              <p>
                We are committed to expanding our efforts across India — to
                educate, empower, and inspire communities to stand for justice.
                Hands Of Faith Foundation continues to work with partners,
                volunteers, and citizens who share our vision of a fair and
                inclusive society.
              </p>
              <p className="italic font-semibold font-title text-lg max-w-xl">
                Together, we are not just raising awareness — we are building a
                movement of faith, humanity, and change.
              </p>
            </>
          ),
        }}
        align="l"
        className="relative z-1 mx-0!"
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
  );
}
