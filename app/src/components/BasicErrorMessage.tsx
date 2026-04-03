import { BiSolidError } from "react-icons/bi";

type TProps = {
  message?: string;
  className?: string;
};

export default function BasicErrorMessage({ message, className }: TProps) {
  return (
    <p
      className={`text-white p-4 border border-surface/40 flex items-center gap-4 ${className}`}
    >
      <BiSolidError className="text-red-500" />
      {message || "No matching query found."}
    </p>
  );
}
