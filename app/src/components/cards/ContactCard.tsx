import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

type TProps = {
  data: {
    title: string;
    desc?: string;
    contactVia: string;
  };
  type: "mail" | "tel" | "address";
  className?: string;
};

export default function ContactCard({ data, type, className }: TProps) {
  return (
    <div className={`flex gap-4 ${className}`}>
      <span
        aria-hidden="true"
        className="size-8 border border-accent-dark flex items-center justify-center shrink-0"
      >
        {type === "mail" && <SiGmail />}
        {type === "tel" && <FaPhoneAlt />}
        {type === "address" && <FaLocationDot />}
      </span>
      <div className="space-y-2 mt-1">
        <h3 className="text-lg font-semibold font-title">{data.title}</h3>
        {data.desc && <p className="text-sm">{data.desc}</p>}
        {type === "mail" && (
          <a
            href={`mailto:${data.contactVia}`}
            rel="noopener noreferrer"
            className="font-semibold hover:underline"
          >
            {data.contactVia}
          </a>
        )}
        {type === "tel" && (
          <a
            href={`tel:+91${data.contactVia}`}
            className="font-semibold hover:underline"
          >
            (+91) {data.contactVia}
          </a>
        )}
        {type === "address" && (
          <address className="not-italic">{data.contactVia}</address>
        )}
      </div>
    </div>
  );
}
