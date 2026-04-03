import { companyInfo } from "../data/siteData";

type TProps = {
  mVariants?: keyof typeof companyInfo.email;
  pVariants?: keyof typeof companyInfo.phone;
};

export default function LegalContactInfo({
  mVariants = "primary",
  pVariants = "primary",
}: TProps) {
  const phone = companyInfo.phone[pVariants];
  <a href={`tel:${phone?.code}-${phone?.number}`}>
    {`${phone?.code}-${phone?.number}`}
  </a>;

  return (
    <address>
      <ul className="list-disc list-outside pl-8 space-y-2 opacity-80 [&_strong]:font-semibold">
        {/* <li>
        <strong>Website:</strong>{" "}
        <a
        href={`https://${companyInfo.website}`}
        className="underline text-blue-600 hover:text-blue-800 transition-colors"
        target="_blank"
        rel="noopener noreferrer"
        >
        {companyInfo.website}
        </a>
        </li> */}
        <li>
          <strong>Email:</strong>{" "}
          <a
            href={`mailto:${companyInfo.email[mVariants]}`}
            className="underline text-royal-gold hover:text-royal-gold-lite transition-colors"
          >
            {companyInfo.email[mVariants]}
          </a>
        </li>
        <li>
          <strong>Phone:</strong>{" "}
          <a
            href={`tel:${companyInfo.phone[pVariants].code}${companyInfo.phone["primary"].number}`}
            className="underline text-royal-gold hover:text-royal-gold-lite transition-colors"
          >
            {`${companyInfo.phone["primary"].code}-${companyInfo.phone["primary"].number}`}
          </a>
        </li>
        <li>
          <strong>Office Address:</strong>{" "}
          {companyInfo.address.headOffice.fullAddress}
        </li>
      </ul>
    </address>
  );
}
