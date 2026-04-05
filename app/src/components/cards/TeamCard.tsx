import type { TImg, TLink } from "~/src/ts";
import { getSMI } from "~/src/utils/getIcon";
import LazyImage from "../Extended/LazyImage";

type TProps = {
  data: {
    img: TImg;
    name: string;
    role: string;
    about: string;
    follow: TLink[];
  };
  className?: string;
};

export default function TeamCard({ data, className }: TProps) {
  return (
    <figure
      className={`relative group overflow-hidden border border-transparent duration-300 hover:border-surface/40 bs aspect-[2/2.5] ${className || ""}`}
    >
      <LazyImage
        src={data.img.src}
        alt={data.img.alt}
        className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      <figcaption className="absolute space-y-4 left-0 w-full group-hover:bg-linear-to-b from-black/60 via-black/90 to-black p-4 transition-all duration-500 ease-in-out flex flex-col top-0 h-full">
        <div className="h-full duration-300 group-hover:h-[0%]" />
        <div className="flex justify-between bg-black/90 p-4 group-hover:bg-transparent group-hover:p-0 duration-300">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-accent font-title">
              {data.name}
            </h3>
            <p className="text-sm text-accent-dark">{data.role}</p>
          </div>
        </div>
        <div className="transition-all h-0 overflow-hidden group-hover:h-full group-hover:overflow-auto opacity-0 group-hover:opacity-100">
          <p>{data.about}</p>
          <ul className="flex items-center   mt-4">
            {data.follow.map((item, i) => (
              <li key={i}>
                <a
                  href={item.href}
                  className="inline-block text-lg text-black hover:text-light"
                >
                  {getSMI(item.label)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </figcaption>
    </figure>
  );
}
