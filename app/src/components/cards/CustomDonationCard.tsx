import ButtonLink from "../Extended/ButtonLink";
import React from "react";

type TProps = {
  supportAmountCustom: number;
  setSupportAmountCustom: React.Dispatch<React.SetStateAction<number>>;
  className?: string;
};

export default function CustomDonationCard({
  supportAmountCustom,
  setSupportAmountCustom,
  className,
}: TProps) {
  return (
    <div
      className={`grid grid-cols-12 items-center p-5 border border-accent bg-accent-dark mt-6 hover:shadow-xl transition-all duration-300 ${className || ""}`}
    >
      <div className="col-span-12 md:col-span-3 mb-3 md:mb-0 pr-4">
        <input
          type="number"
          min={500}
          max={500000}
          placeholder="Enter Amount (₹)"
          // value={supportAmountCustom || ""}
          onChange={(e) => {
            let value = Number(e.target.value);
            if (!value) value = 0;
            setSupportAmountCustom(value);
          }}
          className="py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-accent w-full"
        />
      </div>

      <p className="col-span-12 md:col-span-6 text-sm sm:text-base">
        Helps us expand programs across new districts
      </p>

      <div className="col-span-12 md:col-span-3 flex sm:justify-end mt-4 sm:mt-0">
        <ButtonLink
          to={`./custom?donate=${supportAmountCustom}`}
          className="text-sm sm:text-base"
          disabled={supportAmountCustom < 500 || supportAmountCustom > 50000}
        >
          Donate Now
        </ButtonLink>
      </div>
    </div>
  );
}
