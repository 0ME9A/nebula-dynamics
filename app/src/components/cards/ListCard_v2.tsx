import { PiStarFourFill } from "react-icons/pi";
import { LuCheckCheck } from "react-icons/lu";

type TProps = {
  data: {
    id?: string;
    text: string;
  };
  iconType?: "check" | "disk";
  className?: string;
};

export default function ListCard_v2({
  data,
  iconType = "disk",
  className,
}: TProps) {
  return (
    <li className={`bs p-4 flex gap-2 ${className || ""}`}>
      <span className="size-8 flex items-center justify-center shrink-0">
        {iconType === "check" ? (
          <LuCheckCheck className="opacity-50" />
        ) : (
          <PiStarFourFill className="opacity-50" />
        )}
      </span>
      <span className="mt-1">{data.text}</span>
    </li>
  );
}
