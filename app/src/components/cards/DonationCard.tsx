import type { TSupport } from "~/src/ts";
import ButtonLink from "../Extended/ButtonLink";

type TProps = {
  data: TSupport;
  isActive: boolean;
  supportAmount: number;
  className?: string;
};

export default function DonationCard({
  data,
  isActive,
  supportAmount,
  className,
}: TProps) {
  return (
    <div
      key={data.id}
      className={`grid grid-cols-12 items-center p-4 border transition-all duration-300 ${
        isActive
          ? "bg-accent/20 border-accent text-accent-dark"
          : "bg-white border-neutral-200 hover:border-accent/50"
      } ${className || ""}`}
    >
      <div className="col-span-8 md:col-span-3 font-semibold text-lg">
        ₹{data.support.min.toLocaleString()}–₹
        {data.support.max.toLocaleString()}
      </div>
      <p className="col-span-8 md:col-span-6 text-sm sm:text-base">
        {data.utilization}
      </p>
      <div className="col-span-12 sm:col-span-4 md:col-span-3 flex sm:justify-end mt-4 sm:mt-0">
        <ButtonLink
          to={`./${data.id}?donate=${isActive ? supportAmount : data.support.min}`}
          className="text-sm sm:text-base"
        >
          Donate Now
        </ButtonLink>
      </div>
    </div>
  );
}
